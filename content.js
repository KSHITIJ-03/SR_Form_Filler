// =========================================================
// SR AUTO CREATOR — CONTENT SCRIPT
// =========================================================

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function logStep(step) {
    console.log("");
    console.log("-------------------------------------");
    console.log(step);
    console.log("-------------------------------------");
}

function finished(step) {
    console.log("✓ " + step);
}

// ---------------------------------------------------------
// Get The Real, Currently-Visible Active Dropdown
// ---------------------------------------------------------
// The class "select2-drop-active" can linger on a popup even
// after it's functionally closed and hidden (display:none),
// with stale leftover content from the PREVIOUS field. There
// can be more than one such element in the DOM at once.
// Checking the class alone is not enough — always confirm the
// element is actually visible on screen before trusting it.
// ---------------------------------------------------------

function getRealActiveDropdown() {

    const candidates = document.querySelectorAll(".select2-drop-active");

    for (const el of candidates) {

        if (el.style.display === "none") continue;

        const rect = el.getBoundingClientRect();

        if (rect.width === 0 || rect.height === 0) continue;

        return el;
    }

    return null;
}

// ---------------------------------------------------------
// Wait For An Element To Exist
// ---------------------------------------------------------

async function waitForElement(selector, timeout = 15000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const element = document.querySelector(selector);

        if (element) return element;

        await sleep(300);
    }

    throw new Error('Element not found: "' + selector + '"');
}

// ---------------------------------------------------------
// Native Value Setter
// ---------------------------------------------------------
// Bypasses any framework-overridden "value" property so the
// underlying DOM value actually changes.
// ---------------------------------------------------------

function nativeSetValue(element, value) {

    const prototype =
        element.tagName === "TEXTAREA"
            ? window.HTMLTextAreaElement.prototype
            : window.HTMLInputElement.prototype;

    const setter =
        Object.getOwnPropertyDescriptor(prototype, "value")?.set;

    if (setter) {
        setter.call(element, value);
    } else {
        element.value = value;
    }
}

function fireEvents(element) {

    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
    element.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true }));
    element.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
    element.dispatchEvent(new FocusEvent("blur", { bubbles: true }));
}

// ---------------------------------------------------------
// Type Into The Search Box, One Real Character At A Time
// ---------------------------------------------------------

async function typeIntoSearch(element, text) {

    element.focus();

    nativeSetValue(element, "");

    element.dispatchEvent(new Event("input", { bubbles: true }));

    let current = "";

    for (const char of text) {

        current += char;

        element.dispatchEvent(
            new KeyboardEvent("keydown", { key: char, bubbles: true, cancelable: true })
        );

        nativeSetValue(element, current);

        element.dispatchEvent(new Event("input", { bubbles: true }));

        element.dispatchEvent(
            new KeyboardEvent("keyup", { key: char, bubbles: true, cancelable: true })
        );

        await sleep(80);
    }
}

// ---------------------------------------------------------
// Real Mouse Click (select2 opens on mousedown, not click)
// ---------------------------------------------------------

function fireMouseEvent(element, type) {

    element.dispatchEvent(
        new MouseEvent(type, {
            bubbles: true,
            cancelable: true,
            view: window,
            button: 0
        })
    );
}

function realClick(element) {
    fireMouseEvent(element, "mousedown");
    fireMouseEvent(element, "mouseup");
    fireMouseEvent(element, "click");
}

// ---------------------------------------------------------
// Fill A Plain Text / Date Field
// ---------------------------------------------------------

async function setInput(id, value) {

    console.log("Setting :", id, "=", value);

    const element = await waitForElement("#" + id);

    element.scrollIntoView({ behavior: "smooth", block: "center" });

    await sleep(300);

    element.focus();

    nativeSetValue(element, value);

    fireEvents(element);

    await sleep(500);

    if (element.value.trim() !== String(value).trim()) {

        throw new Error(
            'Field "' + id + '" shows "' + element.value +
            '" instead of "' + value + '" after setting.'
        );
    }

    console.log("Done :", id);
}

// ---------------------------------------------------------
// Wait Until A Field Auto-Populates (e.g. AIR ID)
// ---------------------------------------------------------

async function waitUntilFilled(id, timeout = 15000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const element = document.getElementById(id);

        if (element && element.value && element.value.trim() !== "") {
            console.log(id + " populated:", element.value);
            return true;
        }

        await sleep(400);
    }

    throw new Error(id + " never auto-populated.");
}

// =========================================================
// SELECT2 DROPDOWNS
// =========================================================

async function waitForNoActiveDropdown(timeout = 5000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        if (!getRealActiveDropdown()) return;

        await sleep(150);
    }
}

async function waitForDropdownOpen(timeout = 10000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const popup = getRealActiveDropdown();

        if (popup) return popup;

        await sleep(200);
    }

    throw new Error("Dropdown never opened.");
}

// ---------------------------------------------------------
// Find A Field's Control — Native <select> Or Select2
// (Verified against this page's real DOM: label[for] +
// select2's deterministic "s2id_" container id convention)
// ---------------------------------------------------------

function findVisibleLabel(labelText) {

    const target = labelText.trim().toLowerCase();

    const labels = [...document.querySelectorAll("label")]
        .filter(l => !l.classList.contains("select2-offscreen"));

    // Real ServiceNow field captions carry the "field-label" class.
    // Section headers, hint text, and validation labels don't —
    // prefer real captions to avoid matching a decoy with similar
    // starting text (e.g. "Application Information" header when
    // searching for "Application").

    const fieldLabels = labels.filter(l => l.classList.contains("field-label"));

    const pool = fieldLabels.length ? fieldLabels : labels;

    const exact = pool.find(
        l => l.textContent.trim().toLowerCase() === target
    );

    if (exact) return exact;

    const starts = pool.find(
        l => l.textContent.trim().toLowerCase().startsWith(target)
    );

    if (starts) return starts;

    throw new Error('Label not found: "' + labelText + '"');
}

function findFieldControl(labelText) {

    const label = findVisibleLabel(labelText);

    // 1. Trust the label's `for` attribute — the direct,
    //    unambiguous link to the real control.

    const forId = label.getAttribute("for");

    if (forId) {

        const target = document.getElementById(forId);

        if (target) {

            // The `for` id may point directly at the select2
            // container itself (select2 sometimes names the
            // container "s2id_<autogen-id>" and links the label
            // straight to it, with no separate hidden element).

            if (target.classList.contains("select2-container")) {
                return { type: "select2", element: target };
            }

            if (target.tagName === "SELECT") {

                // select2 can enhance a <select> directly, hiding
                // the original (class "select2-offscreen") and
                // building the visible UI as a sibling container
                // with a deterministic id: "s2id_" + original id.

                let enhancedContainer =
                    document.getElementById("s2id_" + target.id);

                if (
                    !enhancedContainer &&
                    target.nextElementSibling?.classList?.contains("select2-container")
                ) {
                    enhancedContainer = target.nextElementSibling;
                }

                if (enhancedContainer) {
                    return { type: "select2", element: enhancedContainer };
                }

                return { type: "select", element: target };
            }

            const container = target.closest(".select2-container");

            if (container) {
                return { type: "select2", element: container };
            }
        }
    }

    // 2. Fallback: bounded ancestor search (max 4 levels up),
    //    so we don't accidentally reach into an unrelated field.

    let scope = label.parentElement;
    let depth = 0;

    while (scope && depth < 4) {

        const select2 = scope.querySelector(".select2-container");

        if (select2) return { type: "select2", element: select2 };

        const nativeSelect = scope.querySelector("select");

        if (nativeSelect) return { type: "select", element: nativeSelect };

        scope = scope.parentElement;

        depth++;
    }

    // 3. Fallback: input-based select2 widgets (like Application)
    //    don't link cleanly via the label's `for` attribute or sit
    //    inside a simple ancestor scope with a native select. Climb
    //    ancestors looking for the search-focus input directly —
    //    the technique that reliably found Application earlier.

    scope = label.parentElement;
    depth = 0;

    while (scope && depth < 6) {

        const combo = scope.querySelector("input.select2-focusser");

        if (combo) {

            const focusserContainer = combo.closest(".select2-container");

            if (focusserContainer) {
                return { type: "select2", element: focusserContainer };
            }
        }

        scope = scope.parentElement;

        depth++;
    }

    throw new Error('No control found near label "' + labelText + '".');
}

// ---------------------------------------------------------
// Native <select> Handling
// ---------------------------------------------------------

async function selectNative(label, element, value) {

    element.scrollIntoView({ behavior: "smooth", block: "center" });

    await sleep(300);

    const options = [...element.options];

    const match = options.find(
        opt => opt.text.trim().toLowerCase() === value.trim().toLowerCase()
    );

    if (!match) {

        throw new Error(
            'Option "' + value + '" not found in native dropdown "' +
            label + '". Available: ' +
            options.map(o => o.text.trim()).join(", ")
        );
    }

    element.focus();

    element.value = match.value;

    fireEvents(element);

    await sleep(400);

    if (element.value !== match.value) {

        throw new Error(
            'Native dropdown "' + label + '" shows "' +
            (element.options[element.selectedIndex]?.text || "(none)") +
            '" instead of "' + value + '".'
        );
    }

    finished(label + " = " + value);
}

// ---------------------------------------------------------
// Select A Value: Open → Match/Type → Confirm → Verify
// ---------------------------------------------------------

async function selectDropdown(label, value) {

    logStep("Selecting : " + label);

    const control = findFieldControl(label);

    if (control.type === "select") {
        await selectNative(label, control.element, value);
        return;
    }

    const container = control.element;

    const choice = container.querySelector(".select2-choice");

    if (!choice) throw new Error('Select2 choice box not found for "' + label + '".');

    choice.scrollIntoView({ behavior: "smooth", block: "center" });

    // Make sure any previous field's dropdown has fully cleared
    // (visibility-checked, not just class-checked) before opening
    // this one.

    await waitForNoActiveDropdown();

    await sleep(400);

    // Open the dropdown
    realClick(choice);

    await waitForDropdownOpen();

    await sleep(1200);

    // Wait for the options list to actually populate — some
    // fields load their choices asynchronously.

    const optionsLoaded = await (async () => {

        const start = Date.now();

        while (Date.now() - start < 4000) {

            const livePopup = getRealActiveDropdown();

            if (livePopup && livePopup.querySelectorAll(".select2-result-label").length > 0) {
                return true;
            }

            await sleep(150);
        }

        return false;
    })();

    if (!optionsLoaded) {

        throw new Error("Dropdown opened but options never populated inside the DOM.");
    }

    // Try clicking the option directly first — it may already be
    // visible without typing anything (small fixed lists). Only
    // fall back to typing for lists that need a search (e.g.
    // Application).

    async function findVisibleMatch(timeout = 3000) {

        const start = Date.now();

        while (Date.now() - start < timeout) {

            const livePopup = getRealActiveDropdown();

            if (livePopup) {

                const options = livePopup.querySelectorAll(".select2-result-label");

                for (const option of options) {

                    if (
                        option.textContent.trim().toLowerCase() ===
                        value.trim().toLowerCase()
                    ) {
                        return option;
                    }
                }
            }

            await sleep(150);
        }

        return null;
    }

    let matched = await findVisibleMatch();

    if (matched) {

        matched.scrollIntoView({ block: "center" });

        await sleep(200);

        realClick(matched);

    } else {

        const livePopup = getRealActiveDropdown();

        const search = livePopup?.querySelector("input.select2-input");

        if (!search) throw new Error('Search box not found in "' + label + '" dropdown.');

        await typeIntoSearch(search, value);

        await sleep(400);

        // Try Enter first
        search.dispatchEvent(
            new KeyboardEvent("keydown", {
                key: "Enter", code: "Enter", keyCode: 13, which: 13,
                bubbles: true, cancelable: true
            })
        );

        await sleep(300);

        // If Enter didn't close it, try clicking the now-filtered option
        if (getRealActiveDropdown()) {

            const filteredMatch = await findVisibleMatch(1000);

            if (filteredMatch) {

                filteredMatch.scrollIntoView({ block: "center" });

                await sleep(200);

                realClick(filteredMatch);
            }
        }

        // Last resort: blur/click away — this widget has been
        // observed to auto-commit the filtered match on blur.
        if (getRealActiveDropdown()) {

            document.body.click();

            await sleep(400);
        }
    }

    // What actually matters: did the correct value land in the
    // field? Poll the real displayed text rather than trusting a
    // CSS "closed" flag.

    const landedText = await (async () => {

        const start = Date.now();

        while (Date.now() - start < 8000) {

            const text =
                container.querySelector(".select2-chosen")?.textContent.trim();

            if (text && text.toLowerCase() === value.trim().toLowerCase()) {
                return text;
            }

            await sleep(200);
        }

        return null;
    })();

    // Tidy up: if the popup is still visually open, close it with
    // Escape (select2's own close mechanism) so the next field's
    // dropdown doesn't inherit stale state.

    const stillOpenAfter = getRealActiveDropdown();

    if (stillOpenAfter) {

        const activeInput =
            stillOpenAfter.querySelector("input.select2-input") ||
            document.activeElement;

        activeInput?.dispatchEvent(
            new KeyboardEvent("keydown", {
                key: "Escape", code: "Escape", keyCode: 27, which: 27,
                bubbles: true, cancelable: true
            })
        );

        await sleep(200);

        document.body.click();

        await sleep(200);
    }

    if (!landedText) {

        const stillOpen = getRealActiveDropdown();

        const visibleOptions = stillOpen
            ? [...stillOpen.querySelectorAll(".select2-result-label")]
                  .map(o => o.textContent.trim())
                  .join(" | ")
            : "(popup gone)";

        const chosenNow =
            container.querySelector(".select2-chosen")?.textContent.trim();

        throw new Error(
            'Expected "' + value + '" but "' + label +
            '" shows "' + (chosenNow || "(empty)") + '".' +
            ' Options visible: [' + visibleOptions + ']'
        );
    }

    finished(label + " = " + landedText);
}

// =========================================================
// FORM SEQUENCE
// =========================================================

async function runStep(stepName, stepFn) {

    try {
        await stepFn();
    }
    catch (error) {
        error.message = "[" + stepName + "] " + error.message;
        throw error;
    }
}

// ---------------------------------------------------------
// Click The Real Submit Button
// ---------------------------------------------------------
 
async function clickSubmit() {
 
    const button =
        document.querySelector('button[name="submit"]') ||
        [...document.querySelectorAll("button")].find(
            b => b.textContent.trim().toLowerCase() === "submit"
        );
 
    if (!button) {
        throw new Error("Submit button not found.");
    }
 
    if (button.disabled) {
        throw new Error(
            "Submit button is disabled — the form likely has a " +
            "validation error on a field that wasn't caught earlier."
        );
    }
 
    button.scrollIntoView({ behavior: "smooth", block: "center" });
 
    await sleep(500);
 
    realClick(button);
 
    await sleep(1500);
 
    finished("Form submitted");
}
 

async function fillEntireForm(request) {

    console.clear();

    logStep("SR AUTO CREATOR STARTED");

    // 1. SAP Close Related
    await runStep("SAP Close Related", () =>
        selectDropdown("SAP Close Related", "No")
    );

    // 2. Type of Project
    await runStep("Type of Project", () =>
        selectDropdown("Type of Project", "Operations")
    );

    // 3. Environment
    await runStep("Environment", () =>
        selectDropdown("Environment", "Production")
    );

    // 4. Request Start Date
    await runStep("Request Start Date", () =>
        setInput("sp_formfield_var_request_start_date", request.startDate)
    );

    // Wait until the site accepts the start date before touching end date
    await sleep(2500);

    // 5. Request End Date
    await runStep("Request End Date", () =>
        setInput("sp_formfield_var_request_end_date", request.endDate)
    );

    await sleep(1000);

    // 6. WBS
    await runStep("WBS", () =>
        setInput("sp_formfield_acn_charge_code", "CUCJ5001")
    );

    // 7. Request Category
    await runStep("Request Category", () =>
        selectDropdown("Request Category", "BI&A-Tech for CF")
    );

    // 8. Request Type
    await runStep("Request Type", () =>
        selectDropdown("Request Type", "Data Refresh")
    );

    // 9. Request Activity Type
    await runStep("Request Activity Type", () =>
        selectDropdown("Request Activity Type", "BAU Data Refresh")
    );

    // 10. Application
    await runStep("Application", () =>
        selectDropdown("Application", "BI&A - Tech for CF")
    );

    // Wait until AIR ID auto-populates from the Application selection
    await runStep("AIR ID", () =>
        waitUntilFilled("sp_formfield_var_air_id")
    );

    // 11. Short Description
    await runStep("Short Description", () =>
        setInput("sp_formfield_var_short_desc", request.shortDescription)
    );

    // 12. Long Description
    await runStep("Long Description", () =>
        setInput("sp_formfield_var_long_desc", request.longDescription)
    );

    // 13. Submit
    //await runStep("Submit", () => clickSubmit());
 
    //logStep("SR FORM FILLED AND SUBMITTED");

    // 13. Submit
    //await chrome.storage.local.set({ awaitingRitmCapture: true });
    await chrome.storage.local.set({
        awaitingRitmCapture: true,
        pendingDatasetLabel: request.datasetLabel || ""
    });

    try {

        await runStep("Submit", () => clickSubmit());

    } catch (error) {

        // Submit didn't actually succeed — don't leave the flag
        // set, or some unrelated future page load could wrongly
        // trigger a RITM capture.

        await chrome.storage.local.remove("awaitingRitmCapture");

        throw error;
    }

    logStep("SR FORM SUBMITTED — waiting for the site's own redirect to Cases...");
}

// =========================================================
// MESSAGE LISTENER
// =========================================================

chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {

    if (request.action !== "fillForm") return;

    (async () => {

        try {

            await fillEntireForm(request);

            alert("✅ SR Form Filled Successfully.");

            sendResponse({ status: "success", message: "SR Form Filled" });

        }
        catch (error) {

            console.error(error);

            alert("Automation Failed\n\n" + error.message);

            sendResponse({ status: "failed", error: error.message });
        }

    })();

    return true;
});

 
// =========================================================
// LATEST RITM CAPTURE
// =========================================================
// Runs on every page load (the content script re-injects fresh
// after the navigation to the Cases page). Only does anything if
// the "awaitingRitmCapture" flag was set right before navigating
// here from a successful submit.
// =========================================================
 
function getCardField(card, labelText) {
 
    const paragraphs = card.querySelectorAll("p");
 
    for (const p of paragraphs) {
 
        const b = p.querySelector("b");
 
        if (
            b &&
            b.textContent.trim().toLowerCase().startsWith(labelText.toLowerCase())
        ) {
 
            const span = p.querySelector("span.ng-binding") || p.querySelector("span");
 
            if (span) return span.textContent.trim();
 
            return p.textContent.replace(b.textContent, "").trim();
        }
    }
 
    return null;
}
 
function extractLatestTicket(card) {

    let ritmNumber = card.id || null;

    if (!ritmNumber || !/^RITM\d+$/i.test(ritmNumber)) {
        const text = card.textContent || "";
        const match = text.match(/\bRITM\d+\b/);
        ritmNumber = match ? match[0] : null;
    }

    const dateOpened =
        getCardField(card, "Date Opened") ||
        (() => {
            const text = card.textContent || "";
            const match = text.match(/\b\d{1,2}\/\d{1,2}\/\d{4}\b/);
            return match ? match[0] : "";
        })();

    let shortDescription = null;

    const fullDescSpan = card.querySelector?.(".description.hidden-md.hidden-lg");

    if (fullDescSpan) {
        shortDescription =
            fullDescSpan.textContent
                .replace(/^\s*Short Description:\s*/i, "")
                .trim();
    }

    if (!shortDescription) {
        const text = card.textContent || "";
        const descMatch = text.match(/Short Description:\s*([\s\S]+)/i);

        if (descMatch) {
            shortDescription = descMatch[1].trim();
        }
    }

    return {
        ritmNumber,
        dateOpened,
        shortDescription
    };
}

async function waitForLatestRitmCard(timeout = 60000) {
    const start = Date.now();

    while (Date.now() - start < timeout) {

        // Main selector from your first successful run
        let card =
            document.querySelector(".ticketCard[id^='RITM']") ||
            document.querySelector(".ticketCard") ||
            document.querySelector("[id^='RITM']");

        if (card) {
            return card;
        }

        // Fallback: sometimes card exists later but without class
        const possibleRitmElement = [...document.querySelectorAll("div, a, span, p")]
            .find(el => /\bRITM\d+\b/.test(el.textContent || ""));

        if (possibleRitmElement) {
            return possibleRitmElement.closest(".ticketCard") || possibleRitmElement;
        }

        await sleep(1000);
    }

    throw new Error("Latest RITM card was not found on the Cases page.");
}

function sendRecordToLogger(record) {
 
    return new Promise(resolve => {
 
        chrome.runtime.sendMessage(
            { action: "appendToLog", record: record },
            response => resolve(response)
        );
    });
}
 
(async function checkForPendingRitmCapture() {

    try {

        const stored = await chrome.storage.local.get([
            "awaitingRitmCapture",
            "pendingDatasetLabel"
        ]);

        if (!stored || !stored.awaitingRitmCapture) return;

        const datasetLabel = stored.pendingDatasetLabel || "";

        // Give the Cases page more time to start rendering
        await sleep(3000);

        const card = await waitForLatestRitmCard(60000);

        // Give Angular/ServiceNow some more time to fill inner text
        await sleep(1500);

        let ticket = extractLatestTicket(card);

        // Fallback if extractLatestTicket() cannot read from card structure
        if (!ticket.ritmNumber) {
            const pageText = document.body.innerText || "";
            const ritmMatch = pageText.match(/\bRITM\d+\b/);

            if (ritmMatch) {
                ticket.ritmNumber = ritmMatch[0];
            }
        }

        if (!ticket.ritmNumber) {
            throw new Error("RITM number was not found on the Cases page.");
        }

        const record = {
            ritm: ticket.ritmNumber,
            dataset: datasetLabel || "Unknown Dataset",
            description: ticket.shortDescription || "",
            dateOpened: ticket.dateOpened || ""
        };

        await sendRecordToLogger(record);

        // Remove flag only after successful capture/send
        await chrome.storage.local.remove([
            "awaitingRitmCapture",
            "pendingDatasetLabel"
        ]);

        alert(
            "✅ SR Submitted!\n\n" +
            "RITM: " + ticket.ritmNumber + "\n" +
            "Dataset: " + (datasetLabel || "(unknown)") + "\n" +
            "Date Opened: " + (ticket.dateOpened || "(unknown)") + "\n" +
            "Short Description: " + (ticket.shortDescription || "(unknown)") + "\n\n" +
            "Saving to your log file now."
        );

    }
    catch (error) {

        console.error("RITM capture failed:", error);

        alert(
            "SR was submitted, but fetching the latest RITM failed: " +
            error.message +
            "\n\nPlease wait until the Open Cases page fully loads, then refresh the page once."
        );
    }

})();