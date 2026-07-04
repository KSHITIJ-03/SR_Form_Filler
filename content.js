console.log("CONTENT SCRIPT LOADED");
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {

    if (request.action !== "fillForm")
        return;

    function setValue(id, value) {

        const element = document.getElementById(id);

        if (!element) {
            console.log(id + " NOT FOUND");
            return;
        }

        element.focus();

        element.value = value;

        element.dispatchEvent(new Event("input", { bubbles: true }));
        element.dispatchEvent(new Event("change", { bubbles: true }));
        element.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
        element.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true }));

        console.log(id + " filled");

    }

    // WBS
    setValue(
        "sp_formfield_acn_charge_code",
        "CUCJ5001"
    );

    // Short Description
    setValue(
        "sp_formfield_var_short_desc",
        request.shortDescription
    );

    // Long Description
    setValue(
        "sp_formfield_var_long_desc",
        request.longDescription
    );

    // Start Date
    setValue(
        "sp_formfield_var_request_start_date",
        request.startDate
    );

    // End Date
    setValue(
        "sp_formfield_var_request_end_date",
        request.endDate
    );

    alert("Basic fields filled.");

    sendResponse({
        status: "success"
    });

});