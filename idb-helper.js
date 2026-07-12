// ---------------------------------------------------------
// Tiny IndexedDB Helper
// ---------------------------------------------------------
// FileSystemFileHandle objects can't be stored in
// chrome.storage (not JSON-serializable), but IndexedDB's
// structured clone algorithm supports them directly. All
// extension pages (popup, logger) share the same IndexedDB
// origin, so a handle saved from one is visible to the other.
// ---------------------------------------------------------

const IDB_DB_NAME = "sr-auto-creator-db";
const IDB_STORE_NAME = "handles";

function idbOpen() {

    return new Promise((resolve, reject) => {

        const req = indexedDB.open(IDB_DB_NAME, 1);

        req.onupgradeneeded = () => {
            req.result.createObjectStore(IDB_STORE_NAME);
        };

        req.onsuccess = () => resolve(req.result);

        req.onerror = () => reject(req.error);
    });
}

async function idbSet(key, value) {

    const db = await idbOpen();

    return new Promise((resolve, reject) => {

        const tx = db.transaction(IDB_STORE_NAME, "readwrite");

        tx.objectStore(IDB_STORE_NAME).put(value, key);

        tx.oncomplete = () => resolve();

        tx.onerror = () => reject(tx.error);
    });
}

async function idbGet(key) {

    const db = await idbOpen();

    return new Promise((resolve, reject) => {

        const tx = db.transaction(IDB_STORE_NAME, "readonly");

        const req = tx.objectStore(IDB_STORE_NAME).get(key);

        req.onsuccess = () => resolve(req.result);

        req.onerror = () => reject(req.error);
    });
}