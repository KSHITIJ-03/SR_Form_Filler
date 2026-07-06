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
    }

};


// =====================================================
// BUTTON CLICK
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("fillButton").addEventListener("click", function () {

        const datasetKey = document.getElementById("dataset").value;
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