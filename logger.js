// ---------------------------------------------------------
// CSV Helpers
// ---------------------------------------------------------

function csvEscape(value) {
    const text = String(value ?? "");

    if (/[",\n\r]/.test(text)) {
        return '"' + text.replace(/"/g, '""') + '"';
    }

    return text;
}

function parseCsv(text) {
    const rows = [];

    let row = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];

        if (inQuotes) {
            if (char === '"') {
                if (text[i + 1] === '"') {
                    field += '"';
                    i++;
                } else {
                    inQuotes = false;
                }
            } else {
                field += char;
            }
        } else {
            if (char === '"') {
                inQuotes = true;
            } else if (char === ",") {
                row.push(field);
                field = "";
            } else if (char === "\n" || char === "\r") {
                if (char === "\r" && text[i + 1] === "\n") {
                    i++;
                }

                row.push(field);
                field = "";

                if (row.length > 1 || row[0] !== "") {
                    rows.push(row);
                }

                row = [];
            } else {
                field += char;
            }
        }
    }

    if (field !== "" || row.length > 0) {
        row.push(field);

        if (row.length > 1 || row[0] !== "") {
            rows.push(row);
        }
    }

    return rows;
}

// ---------------------------------------------------------
// Actual CSV save function
// ---------------------------------------------------------

async function appendRecordToCsv(handle, record) {
    let existingText = "";

    try {
        const file = await handle.getFile();
        existingText = await file.text();
    } catch (error) {
        existingText = "";
    }

    const rows = parseCsv(existingText);

    if (rows.length === 0) {
        rows.push(["RITM", "Dataset", "Description", "DateOpened"]);
    }

    const alreadyExists = rows.slice(1).some(function (r) {
        return r[0] === record.ritm;
    });

    if (!alreadyExists) {
        rows.push([
            record.ritm,
            record.dataset,
            record.description,
            record.dateOpened
        ]);
    }

    const csvContent =
        rows.map(function (r) {
            return r.map(csvEscape).join(",");
        }).join("\r\n") + "\r\n";

    const writable = await handle.createWritable();

    await writable.write(csvContent);

    await writable.close();

    return alreadyExists;
}

// ---------------------------------------------------------
// Main
// ---------------------------------------------------------

async function main() {
    const statusEl = document.getElementById("status");
    const saveButton = document.getElementById("saveButton");

    const params = new URLSearchParams(window.location.search);
    const recordJson = params.get("record");

    if (!recordJson) {
        statusEl.textContent = "No record to save.";
        setTimeout(() => window.close(), 3000);
        return;
    }

    const record = JSON.parse(recordJson);

    const handle = await idbGet("logFileHandle");

    if (!handle) {
        statusEl.textContent =
            "No log file has been set up yet. Open the extension popup and click " +
            "\"Set Up Log File\" first. RITM " + record.ritm + " was NOT saved.";

        return;
    }

    let permission = await handle.queryPermission({
        mode: "readwrite"
    });

    async function saveNow() {
        try {
            statusEl.textContent = "Saving RITM " + record.ritm + "...";

            let currentPermission = await handle.queryPermission({
                mode: "readwrite"
            });

            if (currentPermission !== "granted") {
                currentPermission = await handle.requestPermission({
                    mode: "readwrite"
                });
            }

            if (currentPermission !== "granted") {
                statusEl.textContent =
                    "Permission was not granted. RITM " +
                    record.ritm +
                    " was NOT saved.";
                return;
            }

            const alreadyExists = await appendRecordToCsv(handle, record);

            statusEl.textContent = alreadyExists
                ? "RITM " + record.ritm + " was already in the log."
                : "Saved RITM " + record.ritm + " to " + handle.name + ".";

            saveButton.style.display = "none";

            setTimeout(() => window.close(), 1500);

        } catch (error) {
            console.error("Save failed:", error);

            statusEl.textContent =
                "Save failed: " +
                (error && error.message ? error.message : error);
        }
    }

    if (permission === "granted") {
        await saveNow();
    } else {
        statusEl.textContent =
            "RITM " + record.ritm +
            " is ready to save. Click the button below to allow writing to CSV.";

        saveButton.style.display = "block";
        saveButton.addEventListener("click", saveNow);
    }
}

main().catch(function (err) {
    console.error("Logger failed:", err);

    const statusEl = document.getElementById("status");

    if (statusEl) {
        statusEl.textContent =
            "Logger failed: " +
            (err && err.message ? err.message : err);
    }
});