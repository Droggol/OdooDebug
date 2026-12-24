// Don't use `browser` to detect Firefox, Chrome has it too
const action = chrome.action || chrome.browserAction;
const DOUBLE_CLICK_TIME = 500; // ms

const setIcon = debugMode => {
    // Modes can be combined, e.g. 'assets,tests'
    const icon = debugMode.includes('assets') ? 'super' : debugMode ? 'on' : 'off';
    action.setIcon({ path: `/icons/${icon}_48.png` });
};

// Don't cache the answer, Chrome stops idle service workers and their variables are lost
const getDebugInfo = (tab, callback) => {
    chrome.tabs.sendMessage(tab.id, { message: 'getOdooDebugInfo' }, response => {
        const noAnswer = chrome.runtime.lastError || !response;
        callback(noAnswer ? { odooVersion: false, debugMode: '' } : response);
    });
};

const toggleDebugMode = (tab, clicks) => {
    if (clicks > 2 || !/^https?:/.test(tab.url)) {
        return;
    }
    getDebugInfo(tab, ({ odooVersion, debugMode }) => {
        const url = new URL(tab.url);
        if (!odooVersion) {
            debugMode = (url.searchParams.get('debug') || '').replace(/^0$/, '');
        }
        const newMode = clicks === 2 ? 'assets' : debugMode ? '' : '1';
        if (!newMode && odooVersion === 'legacy') {
            url.searchParams.delete('debug'); // `debug=0` also turns debug on in Odoo 12 and older
        } else {
            url.searchParams.set('debug', newMode || '0');
        }
        setIcon(newMode);
        chrome.tabs.update(tab.id, { url: url.href });
    });
};

let clicks = 0;
let clickTimer;
const onClicked = tab => {
    clicks += 1;
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => {
        toggleDebugMode(tab, clicks);
        clicks = 0;
    }, DOUBLE_CLICK_TIME);
};

let lastUpdate = 0;
const updateIcon = () => {
    const currentUpdate = ++lastUpdate;
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
        if (tab) {
            getDebugInfo(tab, ({ debugMode }) => {
                // Ignore late answers from the previous tab
                if (currentUpdate === lastUpdate) {
                    setIcon(debugMode);
                }
            });
        }
    });
};

action.onClicked.addListener(onClicked);
chrome.tabs.onActivated.addListener(updateIcon);
chrome.windows.onFocusChanged.addListener(updateIcon);
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (tab.active && changeInfo.status === 'complete') {
        updateIcon();
    }
});
chrome.runtime.onMessage.addListener((request, sender) => {
    if (request.message === 'odooDebugInfoReady' && sender.tab && sender.tab.active) {
        updateIcon();
    }
});
