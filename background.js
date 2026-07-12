// ---------------------------------------------------------
// Background Service Worker
// ---------------------------------------------------------
// Service workers can't use the File System Access API (no
// window/DOM), so this just opens the dedicated logger page
// in a small window, passing the new record along in the URL.
// logger.js does the actual reading/merging/writing of the
// real file on disk.
// ---------------------------------------------------------

chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {

    if (message.action !== "appendToLog") return;

    const url =
        chrome.runtime.getURL("logger.html") +
        "?record=" + encodeURIComponent(JSON.stringify(message.record));

    chrome.windows.create(
        {
            url: url,
            type: "popup",
            width: 420,
            height: 200,
            focused: true
        },
        function (win) {

            if (chrome.runtime.lastError) {

                sendResponse({ ok: false, error: chrome.runtime.lastError.message });

                return;
            }

            sendResponse({ ok: true });
        }
    );

    return true;
});