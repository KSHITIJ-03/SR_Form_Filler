// =========================================================
// SR AUTO CREATOR — CONTENT SCRIPT
// =========================================================
// Every select2 dropdown is handled the same way a person
// does it manually: open it, type the value, press Enter.
// We never click a result row in the list — Enter confirms
// whatever select2 has highlighted after filtering.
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

// select2's search box must NOT receive a synthetic blur while
// the dropdown is open — select2 treats blur as "user left the
// field" and can silently clear/close its results, even though
// the popup element visually lingers. Text/date fields need the
// blur (for Angular validation); the search box must not.

// ---------------------------------------------------------
// Type Into The Search Box, One Real Character At A Time
// ---------------------------------------------------------
// Setting the whole string in one shot and firing one generic
// event can be missed by frameworks that filter on each
// keystroke. Typing character-by-character with real key data
// matches what a person actually does.
// ---------------------------------------------------------

async function typeIntoSearch(element, text) {

    element.focus();

    nativeSetValue(element, "");

    element.dispatchEvent(new Event("input", { bubbles: true }));

    let current = "";

    for (const char of text) {

        current += char;

        element.dispatchEvent(
            new KeyboardEvent("keydown", {
                key: char, bubbles: true, cancelable: true
            })
        );

        nativeSetValue(element, current);

        element.dispatchEvent(new Event("input", { bubbles: true }));

        element.dispatchEvent(
            new KeyboardEvent("keyup", {
                key: char, bubbles: true, cancelable: true
            })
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

// ---------------------------------------------------------
// Wait For The Popup To Open / Close
// ---------------------------------------------------------

async function waitForHighlight(popup, timeout = 4000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const highlighted = popup.querySelector(".select2-highlighted");

        if (highlighted) return highlighted;

        await sleep(150);
    }

    return null;
}

async function waitForNoActiveDropdown(timeout = 5000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        if (!document.querySelector(".select2-drop-active")) return;

        await sleep(150);
    }
}

async function waitForDropdownOpen(timeout = 10000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const popup = document.querySelector(".select2-drop-active");

        if (popup) return popup;

        await sleep(200);
    }

    throw new Error("Dropdown never opened.");
}

async function waitForDropdownClosed(timeout = 10000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        if (!document.querySelector(".select2-drop-active")) return;

        await sleep(200);
    }

    throw new Error("Dropdown never closed.");
}

// ---------------------------------------------------------
// Find A Field's Control — Native <select> Or Select2
// ---------------------------------------------------------
// Not every dropdown on this form is select2. Plain, short
// option lists are often rendered as native <select>
// elements. Blindly climbing the DOM looking for "any nearby
// select2 widget" can accidentally grab an unrelated field's
// select2 control when the actual field has none — so we use
// the label's `for` attribute first (the reliable, direct
// link) and only fall back to a *bounded* ancestor search.
// ---------------------------------------------------------

function findVisibleLabel(labelText) {

    const labels = document.querySelectorAll("label");

    for (const label of labels) {

        if (label.classList.contains("select2-offscreen")) continue;

        if (
            label.textContent.trim().toLowerCase() ===
            labelText.trim().toLowerCase()
        ) {
            return label;
        }
    }

    throw new Error('Label not found: "' + labelText + '"');
}

function findFieldControl(labelText) {

    const label = findVisibleLabel(labelText);

    // 1. Trust the label's `for` attribute if present — the
    //    most direct, unambiguous link to the real control.

    const forId = label.getAttribute("for");

    if (forId) {

        const target = document.getElementById(forId);

        if (target) {

            if (target.tagName === "SELECT") {

                // select2 can enhance a <select> directly, hiding
                // the original (class "select2-offscreen") and
                // building the visible UI as a sibling container
                // with a deterministic id: "s2id_" + original id.
                // Using that exact id avoids matching an unrelated
                // select2 container elsewhere in a broad subtree.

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
// Select A Value: Open → Type → Enter → Verify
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

    // Make sure the previous field's dropdown (select2 reuses a
    // single shared popup element across the whole page) has
    // fully closed before we try to open this one — opening too
    // soon after the last selection can leave the shared popup
    // in a stale, half-reset state.

    await waitForNoActiveDropdown();

    await sleep(400);

    // Open the dropdown
    realClick(choice);

    const popup = await waitForDropdownOpen();

    await sleep(400);

    // Try clicking the option directly first — it may already
    // be visible without typing anything (small fixed lists like
    // Yes/No). Only fall back to typing for lists that start
    // empty and require a search (e.g. Application).
    //
    // Poll rather than check once — Angular may not have finished
    // populating the options list at the exact instant we look.

    async function findVisibleMatch(timeout = 1200) {

        const start = Date.now();

        while (Date.now() - start < timeout) {

            // Re-query fresh each time — Angular may tear down and
            // rebuild the shared select2 popup rather than mutating
            // it in place, which would make a cached reference
            // silently go stale even though the widget on screen
            // looks perfectly normal.

            const livePopup = document.querySelector(".select2-drop-active");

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

        const search = document.querySelector(".select2-drop-active input.select2-input");

        if (!search) throw new Error('Search box not found in "' + label + '" dropdown.');

        await typeIntoSearch(search, value);

        await sleep(400);

        // Try Enter first (works when select2 highlights normally)
        search.dispatchEvent(
            new KeyboardEvent("keydown", {
                key: "Enter", code: "Enter", keyCode: 13, which: 13,
                bubbles: true, cancelable: true
            })
        );

        await sleep(300);

        // If Enter didn't close it, try clicking the now-filtered option
        if (document.querySelector(".select2-drop-active")) {

            const filteredMatch = await findVisibleMatch(1000);

            if (filteredMatch) {

                filteredMatch.scrollIntoView({ block: "center" });

                await sleep(200);

                realClick(filteredMatch);
            }
        }

        // Last resort: blur/click away. Evidence shows select2
        // auto-commits the filtered match on blur even when our
        // own Enter/click simulation doesn't register — the exact
        // internal reason is unclear, but it's a reliable signal
        // this widget responds to, so we trigger it deliberately
        // rather than relying on an accidental one (like alert()
        // stealing focus).

        if (document.querySelector(".select2-drop-active")) {

            document.body.click();

            await sleep(400);
        }
    }

    // What actually matters is whether the correct value landed
    // in the field — not whether a CSS class says the popup is
    // "closed" (that flag isn't reliable for every field). Poll
    // the real displayed value instead.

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

    // Tidy up: if the popup is still visually open, close it
    // properly with Escape (select2's own close mechanism) so
    // the next field's dropdown doesn't inherit stale state.

    const stillOpenAfter = document.querySelector(".select2-drop-active");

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

        const stillOpen = document.querySelector(".select2-drop-active");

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
        selectDropdown("Request Category", "BI&A - Tech for CF")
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

    logStep("SR FORM FILLED");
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