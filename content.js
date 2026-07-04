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

    element.value = value;

    triggerEvents(element);

    await sleep(500);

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
// Click Matching Option
//---------------------------------------------------------

async function clickDropdownValue(value) {

    const popup =
        await waitForDropdown();

    const options =
        popup.querySelectorAll(
            ".select2-result-label"
        );

    for (const option of options) {

        if (
            option.innerText
                .trim()
                .toLowerCase() ===
            value
                .trim()
                .toLowerCase()
        ) {

            option.scrollIntoView({
                block: "center"
            });

            await sleep(300);

            option.click();

            await waitUntilDropdownClosed();

            await sleep(1000);

            return;

        }

    }

    throw new Error(
        value + " not found."
    );

}

//---------------------------------------------------------
// Generic Select2 Function
//---------------------------------------------------------

//---------------------------------------------------------
// Generic Select2 Function
//---------------------------------------------------------

async function selectDropdown(label, value) {

    logStep("Selecting : " + label);

    //----------------------------------------------------
    // Find hidden Select2 input
    //----------------------------------------------------

    const input =
        await findSelect2(label);

    //----------------------------------------------------
    // Find visible Select2 container
    //----------------------------------------------------

    const container =
        input.closest(".select2-container");

    if (!container)
        throw new Error("Container not found.");

    //----------------------------------------------------
    // Click visible Select2 choice
    //----------------------------------------------------

    const choice =
        container.querySelector(".select2-choice");

    if (!choice)
        throw new Error("Select2 choice not found.");

    choice.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

    await sleep(300);

    choice.click();

    //----------------------------------------------------
    // Wait popup
    //----------------------------------------------------

    await waitForDropdown();

    //----------------------------------------------------
    // Search value
    //----------------------------------------------------

    await searchDropdown(value);

    //----------------------------------------------------
    // Click value
    //----------------------------------------------------

    await clickDropdownValue(value);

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

async function fillEntireForm(request){

    console.clear();

    console.log("");

    console.log("===================================");

    console.log("SR AUTO CREATOR STARTED");

    console.log("===================================");

    //-----------------------------------------------------

    await fillApplication();

    //-----------------------------------------------------

    await fillDescriptions(request);

    //-----------------------------------------------------

    await fillRequestSection();

    //-----------------------------------------------------

    await fillDates(request);

    //-----------------------------------------------------

    await fillWBS();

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

    async function(request, sender, sendResponse) {

        //----------------------------------------------------
        // Only process Fill Form action
        //----------------------------------------------------

        if (request.action !== "fillForm") {
            return;
        }

        try {

            console.clear();

            console.log("");
            console.log("======================================");
            console.log("SR AUTO CREATOR");
            console.log("Automation Started");
            console.log("======================================");

            //------------------------------------------------
            // Fill Entire Form
            //------------------------------------------------

            await fillEntireForm(request);

            //------------------------------------------------
            // Success
            //------------------------------------------------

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

        return true;

    }

);