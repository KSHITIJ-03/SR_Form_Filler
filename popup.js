document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("fillButton").addEventListener("click", function () {

        const shortDesc = document.getElementById("shortDesc").value;
        const longDesc = document.getElementById("longDesc").value;
        const startDate = document.getElementById("startDate").value;
        const endDate = document.getElementById("endDate").value;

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

                        shortDescription: shortDesc,

                        longDescription: longDesc,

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