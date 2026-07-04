// ======================================================
// SR AUTO CREATOR
// Helper Functions
// ======================================================

console.log("SR Auto Creator Loaded");

//-------------------------------------------------------
// Sleep
//-------------------------------------------------------
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

//-------------------------------------------------------
// Wait for Element
//-------------------------------------------------------
async function waitForElement(selector, timeout = 10000) {

    const start = Date.now();

    while (Date.now() - start < timeout) {

        const element = document.querySelector(selector);

        if (element)
            return element;

        await sleep(200);
    }

    throw new Error("Element not found : " + selector);
}

//-------------------------------------------------------
// Trigger Angular / Select2 Events
//-------------------------------------------------------
function triggerEvents(element) {

    element.dispatchEvent(new Event("input", {
        bubbles: true
    }));

    element.dispatchEvent(new Event("change", {
        bubbles: true
    }));

    element.dispatchEvent(new KeyboardEvent("keyup", {
        bubbles: true
    }));

    element.dispatchEvent(new KeyboardEvent("keydown", {
        bubbles: true
    }));

    element.dispatchEvent(new KeyboardEvent("keypress", {
        bubbles: true
    }));

}

//-------------------------------------------------------
// Fill Normal Input
//-------------------------------------------------------
async function setInput(id, value) {

    console.log("Setting :", id, value);

    const element = await waitForElement("#" + id);

    element.focus();

    element.value = value;

    triggerEvents(element);

    await sleep(300);

}

//-------------------------------------------------------
// Click Element
//-------------------------------------------------------
async function clickElement(selector) {

    const element = await waitForElement(selector);

    element.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    await sleep(300);

    element.click();

    await sleep(500);

}

//-------------------------------------------------------
// Wait Until Loading Ends
//-------------------------------------------------------
async function waitForSelect2() {

    let count = 0;

    while (count < 30) {

        const drop = document.querySelector(".select2-drop-active");

        if (drop)
            return drop;

        await sleep(200);

        count++;
    }

    throw new Error("Select2 popup did not open.");

}

//-------------------------------------------------------
// Generic Select2 Dropdown
//-------------------------------------------------------
async function selectDropdown(inputAriaLabel, optionText) {

    console.log("Selecting :", optionText);

    //---------------------------------------------------
    // Find dropdown input
    //---------------------------------------------------

    const combo = document.querySelector(
        `input[aria-label="${inputAriaLabel}"]`
    );

    if (!combo) {

        console.error(inputAriaLabel + " not found");

        return;
    }

    combo.click();

    //---------------------------------------------------
    // Wait popup
    //---------------------------------------------------

    const popup = await waitForSelect2();

    //---------------------------------------------------
    // Search box
    //---------------------------------------------------

    const search =
        popup.querySelector(".select2-input");

    if (search) {

        search.focus();

        search.value = optionText;

        triggerEvents(search);

        await sleep(800);

    }

    //---------------------------------------------------
    // Find option
    //---------------------------------------------------

    const options =
        popup.querySelectorAll(".select2-result-label");

    for (const option of options) {

        if (
            option.innerText
                .trim()
                .toLowerCase()
                .includes(optionText.toLowerCase())
        ) {

            option.click();

            console.log(optionText + " Selected");

            await sleep(1200);

            return;

        }

    }

    console.error(optionText + " Not Found");

}

//-------------------------------------------------------
// Wait Until Field Gets Value
//-------------------------------------------------------
async function waitUntilFilled(id, timeout = 10000) {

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

            return;

        }

        await sleep(500);

    }

    console.warn(id + " did not populate.");

}

//-------------------------------------------------------
// Check Checkbox
//-------------------------------------------------------
async function checkCheckbox(id) {

    const checkbox =
        await waitForElement("#" + id);

    if (!checkbox.checked) {

        checkbox.click();

    }

}

///////////////////////////////////////

