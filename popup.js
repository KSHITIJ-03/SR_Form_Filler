// =============================================
// Returns 1st, 2nd, 3rd, 4th...
// =============================================

function getOrdinal(day) {

    if (day > 3 && day < 21)
        return "th";

    switch (day % 10) {

        case 1:
            return "st";

        case 2:
            return "nd";

        case 3:
            return "rd";

        default:
            return "th";
    }
}


// =============================================
// Last Day of Previous Month
// Example:
// July -> 30th June
// August -> 31st July
// =============================================

function getPreviousMonthLastDate() {

    const today = new Date();

    const lastDay = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
    );

    const day = lastDay.getDate();

    const month = lastDay.toLocaleString("en-GB", {
        month: "long"
    });

    const year = lastDay.getFullYear();

    return `${day}${getOrdinal(day)} ${month} ${year}`;
}


// =============================================
// Last Friday
// Example:
// Today = Tuesday -> previous Friday
// Today = Friday -> previous Friday
// =============================================

function getLastFriday() {

    const today = new Date();

    const lastFriday = new Date(today);

    // Friday = 5
    let diff = (today.getDay() + 2) % 7;

    // If today is Friday, use previous Friday
    if (diff === 0)
        diff = 7;

    lastFriday.setDate(today.getDate() - diff);

    const day = lastFriday.getDate();

    const month = lastFriday.toLocaleString("en-GB", {
        month: "long"
    });

    const year = lastFriday.getFullYear();

    return `${day}${getOrdinal(day)} ${month} ${year}`;

}


const LAST_FRIDAY = getLastFriday();

const LAST_MONTH_END = getPreviousMonthLastDate();

// ---------------------------------------------------------
// Dataset -> Short / Long Description Lookup
// ---------------------------------------------------------

const DATASETS = {

    // =====================================================
    // SONG SPD - WEEKLY
    // =====================================================

    song: {
        shortDescription:
            "Song SPD:- As part of this task, will be loading data for Song Weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Song Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    alliance: {
        shortDescription:
            "Song SPD:- As part of this task, will be loading data for Alliance Weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Alliance Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    global: {
        shortDescription:
            "Song SPD:- As part of this task, will be loading data for Global Weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Global Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    growth: {
        shortDescription:
            "Song SPD:- As part of this task, will be loading data for Growth Services Weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Growth Services Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    wfo: {
        shortDescription:
            "Song SPD:- As part of this task, will be loading data for One Interactive and WFO Staging Weekly Pipeline.",
        longDescription:
            "As part of this task, data for the One Interactive and WFO Staging Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    accountTargets: {
        shortDescription:
            "Song SPD:- As part of this task, will be loading data for Song Account Level Targets Weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Song Account Level Targets Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    solutionAssets: {
        shortDescription:
            "Song SPD:- As part of this task, will be loading data for Solution and Assets Weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Solution and Assets Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },



    // =====================================================
    // SONG XCo - MONTH END
    // =====================================================

    prevYearMonthend: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Previous Year Month End Pipeline data.",
        longDescription:
            "As part of this task, data for the Previous Year Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    preClose: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Pre Close Month End Pipeline data.",
        longDescription:
            "As part of this task, data for the Pre Close Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    growthServiceME: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Growth Service Month End Pipeline data.",
        longDescription:
            "As part of this task, data for the Growth Service Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    songME: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Song Month End Pipeline data.",
        longDescription:
            "As part of this task, data for the Song Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    globalME: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Global Month End Pipeline data.",
        longDescription:
            "As part of this task, data for the Global Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    salesContribution: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Sales Contribution data.",
        longDescription:
            "As part of this task, data for the Sales Contribution dataset will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest source data, applying required transformations and business rules, and updating downstream reporting tables and views."
    },

    allianceME: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Alliance Month End Pipeline data.",
        longDescription:
            "As part of this task, data for the Alliance Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    campaignME: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Campaign Month End Pipeline data.",
        longDescription:
            "As part of this task, data for the Campaign Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    allianceSalesME: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Alliance Sales Month End data.",
        longDescription:
            "As part of this task, data for the Alliance Sales Month End process will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly sales data, applying required transformations, and updating downstream reporting tables."
    },

    growthServiceSalesME: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Growth Services Sales Month End data.",
        longDescription:
            "As part of this task, data for the Growth Services Sales Month End process will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest source data, performing validations, and updating downstream reporting objects."
    },

    globalSalesME: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Global Sales Month End data.",
        longDescription:
            "As part of this task, data for the Global Sales Month End process will be loaded and refreshed to ensure accurate and timely monthly reporting. This includes loading the latest source data, performing transformations, and refreshing downstream reporting datasets."
    },

    songSales: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Song Sales Month End data.",
        longDescription:
            "As part of this task, data for the Song Sales Month End process will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes loading the latest source data, applying business rules, and updating downstream reports."
    },

    songGilc: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading GILC Month End data.",
        longDescription:
            "As part of this task, data for the GILC Month End process will be loaded and refreshed to ensure accurate and timely monthly reporting. This includes source data ingestion, transformation, validation, and downstream report refresh."
    },

    competitorAnalysis: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Competitor Analysis monthly data.",
        longDescription:
            "As part of this task, data for the Competitor Analysis process will be loaded and refreshed to support accurate monthly reporting. The process includes source ingestion, validation, transformation, and downstream updates."
    },

    allianceAnalysis: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Alliance Analysis monthly data.",
        longDescription:
            "As part of this task, data for the Alliance Analysis process will be loaded and refreshed to support accurate monthly reporting. The process includes source ingestion, validation, transformation, and downstream updates."
    },

    chargeability: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Chargeability monthly data.",
        longDescription:
            "As part of this task, data for the Chargeability process will be loaded and refreshed to support accurate monthly reporting. The process includes source ingestion, business validations, transformation, and downstream report refresh."
    },
        // =====================================================
    // NLCR
    // =====================================================

    sortFile: {
        shortDescription:
            "NLCR Dashboard:- As part of this task, will be loading Sort file data.",
        longDescription:
            "Prepared the input Excel file and loaded the data into the SQL Database through SSIS packages as part of the weekly refresh process for Sort file. Ensured successful execution and data availability for reporting."
    },

    campaignInfo: {
        shortDescription:
            "NLCR Dashboard:- As part of this task, will be loading Campaign Info Opps file data.",
        longDescription:
            "Prepared the input Excel file and loaded the data into the SQL Database through SSIS packages as part of the weekly refresh process for Campaign Opps file. Ensured successful execution and data availability for reporting."
    },

    campaignAcc: {
        shortDescription:
            "NLCR Dashboard:- As part of this task, will be loading Campaign Acc file data.",
        longDescription:
            "Prepared the input Excel file and loaded the data into the SQL Database through SSIS packages as part of the weekly refresh process for Campaign Account file. Ensured successful execution and data availability for reporting."
    },

    globalData: {
        shortDescription:
            "NLCR Dashboard:- As part of this task, will be loading Global file data.",
        longDescription:
            "Prepared the input Excel file and loaded the data into the SQL Database through SSIS packages as part of the weekly refresh process for Global file. Ensured successful execution and data availability for reporting."
    },

    sortME: {
        shortDescription:
            "NLCR Dashboard:- As part of this task, will be loading Sort ME file data.",
        longDescription:
            "Prepared the input Excel file and loaded the data into the SQL Database through SSIS packages as part of the weekly refresh process for Sort ME file. Ensured successful execution and data availability for reporting."
    },



    // =====================================================
    // S&CGN
    // =====================================================

    utilization: {
        shortDescription:
            "S&C GN:- As part of this task, will be loading Utilization Month End data.",
        longDescription:
            "As part of this task, data for the Utilization Month End file will be loaded and refreshed to ensure accurate and timely reporting. This activity includes ingesting the latest source file, applying required transformations and validations, and updating downstream tables and reporting datasets."
    },

    pal: {
        shortDescription:
            "S&C GN:- As part of this task, will be loading PAL Month End data.",
        longDescription:
            "As part of this task, data for the PAL Month End file will be loaded and refreshed to ensure accurate and timely reporting. This activity includes processing the latest source file, performing validations, and updating downstream tables and reports."
    },

    roster: {
        shortDescription:
            "S&C GN:- As part of this task, will be loading Headcount Month End data.",
        longDescription:
            "As part of this task, data for the Headcount Month End file will be loaded and refreshed to ensure accurate workforce reporting. This includes loading the latest source data, performing required transformations, and updating downstream reporting tables and datasets."
    },

    productivityGN: {
        shortDescription:
            "S&C GN:- As part of this task, will be loading Productivity GN Month End data.",
        longDescription:
            "As part of this task, data for the Productivity GN Month End file will be loaded and refreshed to support accurate productivity reporting. The process includes source file ingestion, data validation, transformation, and updates to downstream reporting objects."
    },

    attritionGN: {
        shortDescription:
            "S&C GN:- As part of this task, will be loading Attrition GN Month End data.",
        longDescription:
            "As part of this task, data for the Attrition GN Month End file will be loaded and refreshed to support attrition analysis and reporting. This includes processing the latest source file, applying business rules, and updating downstream datasets."
    },

    supplyDemand: {
        shortDescription:
            "S&C GN:- As part of this task, will be loading Supply and Demand Month End data.",
        longDescription:
            "As part of this task, data for the Supply and Demand Month End file will be loaded and refreshed to ensure accurate reporting of workforce supply and demand metrics. This activity includes source data ingestion, validation, transformation, and downstream data refresh."
    },

    productivityGNMid: {
        shortDescription:
            "S&C GN:- As part of this task, will be loading Productivity GN Mid-Month data.",
        longDescription:
            "As part of this task, data for the Productivity GN Mid-Month file will be loaded and refreshed to support interim productivity reporting. This includes processing the latest source file, validating data quality, and updating downstream reporting datasets."
    },

    // =====================================================
    // GTD
    // =====================================================

    nwdWeekly: {
        shortDescription:
            `GTD- NWD data load - as of ${LAST_FRIDAY}.`,
        longDescription:
            "The NWD monthly data will be loaded in staging and fact tables and views of the database to refresh the production workspace."
    },

    techFinancialsweekly: {
        shortDescription:
            `GTD- Tech Financials data load - as of ${LAST_FRIDAY}`,
        longDescription:
            "The Tech Financials monthly data will be loaded in staging and fact tables and views of the database to refresh the production workspace."
    },

    nwdMonthly: {
        shortDescription:
            `GTD- NWD data load - as of ${LAST_MONTH_END}.`,
        longDescription:
            "The NWD monthly data will be loaded in staging and fact tables and views of the database to refresh the production workspace."
    },

    techFinancialsmonthly: {
        shortDescription:
            `GTD- Tech Financials data load - as of ${LAST_MONTH_END}`,
        longDescription:
            "The Tech Financials monthly data will be loaded in staging and fact tables and views of the database to refresh the production workspace."
    },

    // =====================================================
    // IX
    // =====================================================

    orladeWeekly: {
        shortDescription:
            `IX - Acquisition - Orlade dataload as of ${LAST_FRIDAY}.`,
        longDescription:
            `Performed the IX Acquisition – Orlade Dataload as of ${LAST_FRIDAY} as part of the Acquisition data integration process. The activity involved preparing and validating the Orlade source file to ensure the required structure, mappings, and business rules were aligned with the expected load format. The dataload was executed through the required SQL/SSIS workflow, and the data was successfully loaded into the target staging and processing tables. Post-load validation included record count reconciliation, key field verification, and data quality checks to ensure data accuracy and completeness. This ensured the Orlade acquisition data as of 3rd July was processed successfully and made available for downstream reporting and analytics.`
    },

    anserClientMappingWeekly: {
        shortDescription:
            `IX- Anser Client Mapping data load - as of ${LAST_FRIDAY}`,
        longDescription:
            `The Anser Client Mapping weekly data will be loaded in staging and fact tables and views of the database to refresh the production workspace.`
    },

    orladeMonthly: {
        shortDescription:
            `IX- Orlade data load - as of ${LAST_MONTH_END}.`,
        longDescription:
            `The Orlade monthly data will be loaded in staging and fact tables and views of the database to refresh the production workspace.`
    },

    anserClientMappingMonthly: {
        shortDescription:
            `IX- Anser Client Mapping data load - as of ${LAST_MONTH_END}`,
        longDescription:
            `The Anser Client Mapping monthly data will be loaded in staging and fact tables and views of the database to refresh the production workspace.`
    },

    orladeFortnightly: {
        shortDescription:
            `IX- Orlade data load - as of ${LAST_FRIDAY}.`,
        longDescription:
            `The Orlade fortnightly data will be loaded in staging and fact tables and views of the database to refresh the production workspace.`
    },

    anserClientMappingFortnightly: {
        shortDescription:
            `IX - As part of this task, we will be loading Anser Client Mapping fortnightly file as of ${LAST_FRIDAY}.`,
        longDescription:
            `As part of this task, we will implement the loading of the Anser Client Mapping fortnightly file as of ${LAST_FRIDAY} into the IX data processing pipeline. The process will extract, transform, and load the latest fortnightly data from the source file into the target IX tables, ensuring that all required fields are mapped according to the business rules. Data validation and quality checks will be performed to verify completeness, accuracy, and consistency before the data is made available for downstream reporting.`
    }



    

};

// =====================================================
// BUTTON CLICK
// =====================================================

document.addEventListener("DOMContentLoaded", async function () {

    // Show whether a log file has already been set up

    const statusEl = document.getElementById("logFileStatus");

    try {

        const handle = await idbGet("logFileHandle");

        statusEl.textContent = handle
            ? ("Log file: " + handle.name)
            : "Log file: not set up yet.";

    } catch (error) {

        statusEl.textContent = "Log file: could not check status.";
    }

    document.getElementById("setupLogFile").addEventListener("click", async function () {
        try {
            const handle = await window.showSaveFilePicker({
                suggestedName: "SR_Log.csv",
                types: [
                    {
                        description: "CSV file",
                        accept: {
                            "text/csv": [".csv"]
                        }
                    }
                ]
            });

            let permission = await handle.queryPermission({
                mode: "readwrite"
            });

            if (permission !== "granted") {
                permission = await handle.requestPermission({
                    mode: "readwrite"
                });
            }

            if (permission !== "granted") {
                alert("Permission was not granted. Please select the file again.");
                return;
            }

            // Optional but recommended: initialize CSV if file is empty
            let existingText = "";

            try {
                const file = await handle.getFile();
                existingText = await file.text();
            } catch (error) {
                existingText = "";
            }

            if (!existingText.trim()) {
                const writable = await handle.createWritable();
                await writable.write("RITM,Dataset,Description,DateOpened\r\n");
                await writable.close();
            }

            await idbSet("logFileHandle", handle);

            statusEl.textContent = "Log file: " + handle.name;

            alert(
                "Log file set to \"" + handle.name + "\" successfully. " +
                "New RITMs will be saved to this file."
            );

        } catch (error) {
            if (error.name !== "AbortError") {
                console.error("Could not set up log file:", error);
                alert("Could not set up the log file: " + error.message);
            }
        }
    });

    document.getElementById("fillButton").addEventListener("click", async function () {

        const datasetSelect = document.getElementById("dataset");
        const datasetKey = datasetSelect.value;
        const datasetLabel =
            datasetSelect.options[datasetSelect.selectedIndex]?.text || "";
        const startDate = document.getElementById("startDate").value;
        const endDate = document.getElementById("endDate").value;

        if (!datasetKey) {
            alert("Please select a Dataset.");
            return;
        }

        if (!startDate) {
            alert("Please select Start Date.");
            return;
        }

        if (!endDate) {
            alert("Please select End Date.");
            return;
        }

        const dataset = DATASETS[datasetKey];

        // -------------------------------------------------
        // Re-confirm log-file write permission WHILE this
        // click is still a valid user gesture. FileSystem
        // permissions drop after browser restart / idle
        // eviction, and the auto-opened logger window has
        // no user gesture of its own to re-request them.
        // -------------------------------------------------
        let canWriteLogFile = false;

        try {
            const handle = await idbGet("logFileHandle");

            console.log("Handle exists?", !!handle, "Name:", handle?.name);

            if (handle) {
                let perm = await handle.queryPermission({
                    mode: "readwrite"
                });

                console.log("queryPermission:", perm);

                if (perm !== "granted") {
                    perm = await handle.requestPermission({
                        mode: "readwrite"
                    });

                    console.log("requestPermission:", perm);
                }

                if (perm === "granted") {
                    canWriteLogFile = true;
                    statusEl.textContent = "Log file: " + handle.name + " | Permission granted";
                } else {
                    statusEl.textContent = "Log file: " + handle.name + " | Permission not granted";

                    alert(
                        "Log file permission was not granted. The SR will still be " +
                        "filled, but the RITM will NOT be saved to your CSV.\n\n" +
                        "Tip: click \"Set Up Log File\" again and re-select the same file."
                    );
                }
            } else {
                statusEl.textContent = "Log file: not set up yet.";

                alert(
                    "No log file has been set up yet. Click \"Set Up Log File\" first " +
                    "if you want the submitted RITM recorded to a CSV."
                );
            }
        } catch (permErr) {
            console.warn("Permission check failed:", permErr);

            alert(
                "Could not verify log file permission.\n\n" +
                "The SR will still be filled, but the RITM may not be saved.\n\n" +
                permErr.message
            );
        }

        chrome.tabs.query(
            {
                active: true,
                currentWindow: true
            },
            function (tabs) {

                chrome.tabs.sendMessage(
                    tabs[0].id,
                    {
                        action: "fillForm",

                        datasetLabel: datasetLabel,

                        shortDescription: dataset.shortDescription,

                        longDescription: dataset.longDescription,

                        startDate: startDate,

                        endDate: endDate

                    },
                    function (response) {

                        if (chrome.runtime.lastError) {

                            alert(chrome.runtime.lastError.message);

                            return;

                        }

                        console.log(response);

                    }
                );

            }
        );

    });

});