// ---------------------------------------------------------
// Dataset -> Short/Long Description Lookup
// ---------------------------------------------------------

const DATASETS = {

    // --- Weekly Datasets ---

    song: {
        shortDescription:
            "Song SPD:-As part of this task, will be loading data for Song weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Song Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    alliance: {
        shortDescription:
            "Song SPD:-As part of this task, will be loading data for Alliance weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Alliance Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    global: {
        shortDescription:
            "Song SPD:-As part of this task, will be loading data for Global weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Global Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    growth: {
        shortDescription:
            "Song SPD:-As part of this task, will be loading data for Growth Services weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Growth Services Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    wfo: {
        shortDescription:
            "Song SPD:-As part of this task, will be loading data for One Interactive and WFO Stagging weekly Pipeline.",
        longDescription:
            "As part of this task, data for the One Interactive and WFO Staging Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    accountTargets: {
        shortDescription:
            "Song SPD:-As part of this task, will be loading data for Song Account Level Targets weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Song Account Level Targets Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    solutionAssets: {
        shortDescription:
            "Song SPD:-As part of this task, will be loading data for Solution and Assets weekly Pipeline.",
        longDescription:
            "As part of this task, data for the Solution and Assets Weekly Pipeline will be loaded and refreshed to ensure accurate and timely reporting of weekly pipeline metrics. This activity includes ingesting the latest available weekly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    // --- Month End Datasets ---

    prevYearMonthend: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Previous Year Month end pipeline data.",
        longDescription:
            "As part of this task, data for the Previous Year Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    preClose: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Pre Close Month end pipeline data.",
        longDescription:
            "As part of this task, data for the Pre Close Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    growthServiceME: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Growth Service Month end pipeline data.",
        longDescription:
            "As part of this task, data for the Growth Service Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    songME: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Song Month end pipeline data.",
        longDescription:
            "As part of this task, data for the Song Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    globalME: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Global Month end pipeline data.",
        longDescription:
            "As part of this task, data for the Global Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    salesContribution: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Sales Contribution pipeline data.",
        longDescription:
            "As part of this task, data for the Sales Contribution Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    allianceME: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Alliance Month end pipeline data.",
        longDescription:
            "As part of this task, data for the Alliance Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    campaignME: {
        shortDescription:
            "Song X-CO:-As part of this task,  will be loading Campaign Month end pipeline data.",
        longDescription:
            "As part of this task, data for the Campaign Month End Pipeline will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly pipeline data from approved source systems, applying required transformations and business rules, and updating downstream pipeline tables and views used for reporting and analysis."
    },

    allianceSalesME: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Alliance Sales Month end data.",
        longDescription:
            "As part of this task, data for the Alliance Sales Month End process will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly sales data from approved source systems, applying required transformations and business rules, and updating downstream sales tables and views used for reporting and analysis."
    },

    growthServiceSalesME: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Growth Services sales Month end data.",
        longDescription:
            "As part of this task, data for the Growth Services Sales Month End process will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly sales data from approved source systems, applying required transformations and business rules, and updating downstream sales tables and views used for reporting and analysis."
    },

    globalSalesME: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Global Sales Month end data.",
        longDescription:
            "As part of this task, data for the Global Sales Month End process will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly sales data from approved source systems, applying required transformations and business rules, and updating downstream sales tables and views used for reporting and analysis."
    },

    songSales: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Song Sales Month end data.",
        longDescription:
            "As part of this task, data for the Song Sales Month End process will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly sales data from approved source systems, applying required transformations and business rules, and updating downstream sales tables and views used for reporting and analysis."
    },

    songGilc: {
        shortDescription:
            "Song X-CO:-As part of this task, will be loading Gilc Month end data.",
        longDescription:
            "As part of this task, data for the GILC Month End process will be loaded and refreshed to ensure accurate and timely monthly reporting. This activity includes ingesting the latest available monthly data from approved source systems, applying required transformations and business rules, and updating downstream tables and views used for reporting and analysis."
    },

    competitorAnalysis: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Competitor Analysis monthly data.",
        longDescription:
            "As part of this task, data for the Competitor Analysis monthly process will be loaded and refreshed to ensure accurate and timely reporting. This activity includes ingesting the latest available monthly data from approved source systems, applying required transformations and business rules, and updating downstream tables and views used for reporting and analysis."
    },

    allianceAnalysis: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Alliance Analysis monthly data.",
        longDescription:
            "As part of this task, data for the Alliance Analysis monthly process will be loaded and refreshed to ensure accurate and timely reporting. This activity includes ingesting the latest available monthly data from approved source systems, applying required transformations and business rules, and updating downstream tables and views used for reporting and analysis."
    },

    chargeability: {
        shortDescription:
            "Song X-CO:- As part of this task, will be loading Chargeability monthly data.",
        longDescription:
            "As part of this task, data for the Chargeability monthly process will be loaded and refreshed to ensure accurate and timely reporting. This activity includes ingesting the latest available monthly data from approved source systems, applying required transformations and business rules, and updating downstream tables and views used for reporting and analysis."
    }

};

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("fillButton").addEventListener("click", function () {

        const datasetKey = document.getElementById("dataset").value;
        const startDate = document.getElementById("startDate").value;
        const endDate = document.getElementById("endDate").value;

        if (!datasetKey) {
            alert("Please select a dataset.");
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