// =========================================================
// SR AUTO CREATOR
// CONTENT.JS
// PART A
// =========================================================

console.clear();
console.log("======================================");
console.log("SR AUTO CREATOR LOADED");
console.log("======================================");

// ---------------------------------------------------------
// Sleep
// ---------------------------------------------------------

function sleep(ms) {

    return new Promise(resolve => setTimeout(resolve, ms));

}

// ---------------------------------------------------------
// Wait Until Element Exists
// ---------------------------------------------------------

async function waitForElement(selector, timeout = 15000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const element = document.querySelector(selector);

        if (element)
            return element;

        await sleep(200);

    }

    throw new Error("Element not found : " + selector);

}

// ---------------------------------------------------------
// Wait Until Element Is Enabled
// ---------------------------------------------------------

async function waitUntilEnabled(selector, timeout = 15000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const element = document.querySelector(selector);

        if (
            element &&
            !element.disabled
        ) {

            return element;

        }

        await sleep(250);

    }

    throw new Error(selector + " never became enabled.");

}

// ---------------------------------------------------------
// Trigger Angular Events
// ---------------------------------------------------------

function triggerEvents(element) {

    element.dispatchEvent(
        new Event("input", {
            bubbles: true
        })
    );

    element.dispatchEvent(
        new Event("change", {
            bubbles: true
        })
    );

    element.dispatchEvent(
        new KeyboardEvent("keydown", {
            bubbles: true
        })
    );

    element.dispatchEvent(
        new KeyboardEvent("keyup", {
            bubbles: true
        })
    );

    element.dispatchEvent(
        new KeyboardEvent("keypress", {
            bubbles: true
        })
    );

}

// ---------------------------------------------------------
// Native Value Setter
// ---------------------------------------------------------
// Some frameworks (React, and occasionally Angular material
// wrappers) override the native "value" property with their
// own getter/setter, so plain `element.value = x` can be
// silently ignored or immediately overwritten. Calling the
// setter straight off the native prototype guarantees the
// underlying DOM value actually changes, regardless of what
// the framework has patched on top of it.
// ---------------------------------------------------------

function nativeSetValue(element, value) {

    const prototype =
        element.tagName === "TEXTAREA"
            ? window.HTMLTextAreaElement.prototype
            : window.HTMLInputElement.prototype;

    const setter =
        Object.getOwnPropertyDescriptor(
            prototype, "value"
        )?.set;

    if (setter) {
        setter.call(element, value);
    } else {
        element.value = value;
    }

}

// ---------------------------------------------------------
// Set Textbox
// ---------------------------------------------------------

async function setInput(id, value) {

    console.log("Setting :", id);

    const element =
        await waitForElement("#" + id);

    element.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

    await sleep(300);

    element.focus();

    nativeSetValue(element, value);

    triggerEvents(element);

    element.dispatchEvent(
        new FocusEvent("blur", {
            bubbles: true
        })
    );

    await sleep(500);

    // Confirm the value actually stuck. If a validator reset
    // it, or the field wasn't ready/enabled yet, fail loudly
    // here with the field id instead of silently moving on
    // with an empty form field.

    if (element.value.trim() !== String(value).trim()) {

        throw new Error(
            'Field "' + id +
            '" shows "' + element.value +
            '" instead of "' + value + '" after setting.'
        );

    }

    console.log("Done :", id);

}

// ---------------------------------------------------------
// Clear Textbox
// ---------------------------------------------------------

async function clearInput(id) {

    const element =
        await waitForElement("#" + id);

    element.focus();

    element.value = "";

    triggerEvents(element);

    await sleep(300);

}

// ---------------------------------------------------------
// Wait Until Input Gets Value
// ---------------------------------------------------------

async function waitUntilFilled(id, timeout = 15000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const element =
            document.getElementById(id);

        if (
            element &&
            element.value &&
            element.value.trim() !== ""
        ) {

            console.log(id + " populated");

            return true;

        }

        await sleep(400);

    }

    throw new Error(id + " never populated.");

}

// ---------------------------------------------------------
// Wait Until Input Equals Value
// ---------------------------------------------------------

async function waitUntilValue(id, expectedValue, timeout = 15000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const element =
            document.getElementById(id);

        if (
            element &&
            element.value.trim() === expectedValue
        ) {

            return;

        }

        await sleep(250);

    }

    throw new Error(id + " did not become " + expectedValue);

}

// ---------------------------------------------------------
// Fire A Real Mouse Event
// ---------------------------------------------------------
// select2 v3 opens its dropdown on "mousedown" and confirms
// a result selection on "mouseup" — plain element.click()
// only ever fires a "click" event and skips both of those,
// so select2 never sees the interaction it's listening for.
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
// Click
// ---------------------------------------------------------

async function click(selector) {

    const element =
        await waitForElement(selector);

    element.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

    await sleep(300);

    element.click();

    await sleep(500);

}

// ---------------------------------------------------------
// Logging
// ---------------------------------------------------------

function logStep(step) {

    console.log("");

    console.log("--------------------------------");

    console.log(step);

    console.log("--------------------------------");

}

function finished(step) {

    console.log("✓ " + step);

}
/////////////////////////////////////

// =========================================================
// PART B
// SELECT2 FRAMEWORK
// =========================================================

//---------------------------------------------------------
// Find Select2 Dropdown By Label
//---------------------------------------------------------

async function findSelect2(labelText) {

    const labels = document.querySelectorAll("label");

    for (const label of labels) {

        if (
            label.innerText
                .trim()
                .toLowerCase() ===
            labelText
                .trim()
                .toLowerCase()
        ) {

            //------------------------------------------------
            // Find Select2 Container
            //------------------------------------------------

            let parent = label.parentElement;

            while (parent) {

                const combo =
                    parent.querySelector(
                        "input.select2-focusser"
                    );

                if (combo)
                    return combo;

                parent = parent.parentElement;

            }

        }

    }

    //----------------------------------------------------
    // Fallback using aria-label
    //----------------------------------------------------

    const inputs =
        document.querySelectorAll(
            "input.select2-focusser"
        );

    for (const input of inputs) {

        const aria =
            input.getAttribute("aria-label") || "";

        if (
            aria
                .toLowerCase()
                .includes(
                    labelText.toLowerCase()
                )
        ) {

            return input;

        }

    }

    throw new Error(
        "Dropdown not found : " + labelText
    );

}

//---------------------------------------------------------
// Wait Until Select2 Opens
//---------------------------------------------------------

async function waitForDropdown(timeout = 10000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const popup =
            document.querySelector(
                ".select2-drop-active"
            );

        if (popup)
            return popup;

        await sleep(200);

    }

    throw new Error(
        "Dropdown never opened."
    );

}

//---------------------------------------------------------
// Wait Until Dropdown Closes
//---------------------------------------------------------

async function waitUntilDropdownClosed() {

    while (true) {

        const popup =
            document.querySelector(
                ".select2-drop-active"
            );

        if (!popup)
            return;

        await sleep(200);

    }

}

//---------------------------------------------------------
// Search Select2
//---------------------------------------------------------

async function searchDropdown(text) {

    const popup =
        await waitForDropdown();

    const search =
        popup.querySelector(
            "input.select2-input"
        );

    if (!search)
        throw new Error(
            "Search box not found."
        );

    search.focus();

    search.value = "";

    triggerEvents(search);

    search.value = text;

    triggerEvents(search);

    await sleep(800);

}

//---------------------------------------------------------
// Confirm Highlighted Result With Enter
//---------------------------------------------------------
// Instead of locating and clicking the matching <li> in the
// results list (fragile: text nodes, highlighting spans,
// icons can all throw off exact text matching), we type the
// value into the search box (already done by searchDropdown)
// and press Enter — exactly what a person does manually.
// select2 auto-highlights the single filtered match and
// Enter confirms it, same as mouse click would.
//---------------------------------------------------------

async function selectHighlightedResult() {

    const popup =
        document.querySelector(
            ".select2-drop-active"
        );

    const search =
        popup?.querySelector(
            "input.select2-input"
        );

    if (!search)
        throw new Error(
            "Search box not found for Enter selection."
        );

    search.dispatchEvent(
        new KeyboardEvent("keydown", {
            key: "Enter",
            code: "Enter",
            keyCode: 13,
            which: 13,
            bubbles: true,
            cancelable: true
        })
    );

    await waitUntilDropdownClosed();

    await sleep(500);

}

//---------------------------------------------------------
// Generic Select2 Function
//---------------------------------------------------------

//---------------------------------------------------------
// Generic Select2 Function
//---------------------------------------------------------

async function selectDropdown(label, value) {

    logStep("Selecting : " + label);

    const input =
        await findSelect2(label);

    const container =
        input.closest(".select2-container");

    if (!container)
        throw new Error("Container not found.");

    const choice =
        container.querySelector(".select2-choice");

    if (!choice)
        throw new Error("Select2 choice not found.");

    choice.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

    await sleep(300);

    realClick(choice);

    await waitForDropdown();

    await searchDropdown(value);

    await selectHighlightedResult();

    const chosenText =
        container
            .querySelector(".select2-chosen")
            ?.innerText
            .trim();

    if (
        !chosenText ||
        chosenText.toLowerCase() !==
            value.trim().toLowerCase()
    ) {

        throw new Error(
            'Expected "' + value +
            '" but field shows "' +
            (chosenText || "(empty)") + '".'
        );

    }

    finished(label + " Selected");

}

//---------------------------------------------------------
// Application
//---------------------------------------------------------

async function selectApplication() {

    await selectDropdown(

        "Application",

        "BI&A - Tech for CF"

    );

}

//---------------------------------------------------------
// SAP Close Related
//---------------------------------------------------------

async function selectSAPCloseRelated() {

    await selectDropdown(

        "SAP Close Related",

        "No"

    );

}

//---------------------------------------------------------
// Environment
//---------------------------------------------------------

async function selectEnvironment() {

    await selectDropdown(

        "Environment",

        "Production"

    );

}

//---------------------------------------------------------
// Type Of Project
//---------------------------------------------------------

async function selectProjectType() {

    await selectDropdown(

        "Type of Project",

        "Operations"

    );

}

//---------------------------------------------------------
// Request Category
//---------------------------------------------------------

async function selectRequestCategory() {

    await selectDropdown(

        "Request Category",

        "BI&A-Tech for CF"

    );

}

//---------------------------------------------------------
// Request Type
//---------------------------------------------------------

async function selectRequestType() {

    await selectDropdown(

        "Request Type",

        "Data Refresh"

    );

}

//---------------------------------------------------------
// Activity Type
//---------------------------------------------------------

async function selectActivityType() {

    await selectDropdown(

        "Request Activity Type",

        "BAU Data Refresh"

    );

}

/////////////////////////////////////

// =========================================================
// PART C
// MAIN WORKFLOW
// =========================================================


//---------------------------------------------------------
// Fill WBS
//---------------------------------------------------------

async function fillWBS(){

    logStep("Filling WBS");

    await setInput(

        "sp_formfield_acn_charge_code",

        "CUCJ5001"

    );

    finished("WBS Filled");

}


//---------------------------------------------------------
// Fill Descriptions
//---------------------------------------------------------

async function fillDescriptions(request){

    logStep("Descriptions");

    await setInput(

        "sp_formfield_var_short_desc",

        request.shortDescription

    );

    await sleep(500);

    await setInput(

        "sp_formfield_var_long_desc",

        request.longDescription

    );

    finished("Descriptions Filled");

}


//---------------------------------------------------------
// Fill Dates
//---------------------------------------------------------

async function fillDates(request){

    logStep("Start Date");

    await setInput(

        "sp_formfield_var_request_start_date",

        request.startDate

    );

    //-----------------------------------------------------
    // ServiceNow validates Start Date
    //-----------------------------------------------------

    await sleep(2500);

    logStep("End Date");

    await setInput(

        "sp_formfield_var_request_end_date",

        request.endDate

    );

    await sleep(1000);

    finished("Dates Filled");

}


//---------------------------------------------------------
// Wait AIR ID
//---------------------------------------------------------

async function waitForApplication(){

    logStep("Waiting AIR ID");

    try{

        await waitUntilFilled(

            "sp_formfield_var_air_id"

        );

    }

    catch{

        console.log("AIR ID field not detected.");

    }

    await sleep(1000);

    finished("Application Loaded");

}


//---------------------------------------------------------
// Fill Application Section
//---------------------------------------------------------

async function fillApplication(){

    logStep("Application");

    await selectApplication();

    await waitForApplication();

}


//---------------------------------------------------------
// Fill Request Section
//---------------------------------------------------------

async function fillRequestSection(){

    logStep("Request Section");

    await selectSAPCloseRelated();

    await selectProjectType();

    await selectEnvironment();

    await selectRequestCategory();

    await selectRequestType();

    await selectActivityType();

    finished("Request Section Filled");

}



//---------------------------------------------------------
// Whole Form
//---------------------------------------------------------

async function runStep(stepName, stepFn){

    try {

        await stepFn();

    }

    catch (error) {

        // Re-throw with the step name attached, so the popup
        // alert and console tell you exactly which section of
        // the form failed instead of just "Element not found".

        error.message = "[" + stepName + "] " + error.message;

        throw error;

    }

}

async function fillEntireForm(request){

    console.clear();

    console.log("");

    console.log("===================================");

    console.log("SR AUTO CREATOR STARTED");

    console.log("===================================");

    //-----------------------------------------------------

    await runStep("Application", () => fillApplication());

    //-----------------------------------------------------

    await runStep("Descriptions", () => fillDescriptions(request));

    //-----------------------------------------------------

    await runStep("Request Section", () => fillRequestSection());

    //-----------------------------------------------------

    await runStep("Dates", () => fillDates(request));

    //-----------------------------------------------------

    await runStep("WBS", () => fillWBS());

    //-----------------------------------------------------

    console.log("");

    console.log("===================================");

    console.log("SR FORM FILLED");

    console.log("===================================");

}

////////////////////////////////////////////////////

// =========================================================
// PART D
// MESSAGE LISTENER
// =========================================================

chrome.runtime.onMessage.addListener(

    function (request, sender, sendResponse) {

        //----------------------------------------------------
        // Only process Fill Form action
        //----------------------------------------------------

        if (request.action !== "fillForm") {
            return;
        }

        //----------------------------------------------------
        // Run the async automation in an IIFE so the listener
        // itself stays synchronous. This lets "return true"
        // below actually keep the message channel open — an
        // "async" listener returns a Promise instead of the
        // literal boolean true, which Chrome ignores, closing
        // the channel before sendResponse can be delivered.
        //----------------------------------------------------

        (async () => {

            try {

                console.clear();

                console.log("");
                console.log("======================================");
                console.log("SR AUTO CREATOR");
                console.log("Automation Started");
                console.log("======================================");

                //--------------------------------------------
                // Fill Entire Form
                //--------------------------------------------

                await fillEntireForm(request);

                //--------------------------------------------
                // Success
                //--------------------------------------------

                console.log("");
                console.log("======================================");
                console.log("Automation Completed Successfully");
                console.log("======================================");

                alert("✅ SR Form Filled Successfully.");

                sendResponse({

                    status: "success",

                    message: "SR Form Filled"

                });

            }

            catch (error) {

                console.error(error);

                alert(
                    "Automation Failed\n\n" +
                    error.message
                );

                sendResponse({

                    status: "failed",

                    error: error.message

                });

            }

        })();

        return true;

    }

);