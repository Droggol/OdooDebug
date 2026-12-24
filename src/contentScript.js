const scriptEl = document.createElement('script');
scriptEl.src = chrome.runtime.getURL('pageScript.js');
scriptEl.onload = () => {
    if (document.body && document.body.hasAttribute('data-odoo')) {
        chrome.runtime.sendMessage({ message: 'odooDebugInfoReady' });
    }
};
(document.head || document.documentElement).appendChild(scriptEl);

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.message === 'getOdooDebugInfo') {
        const body = document.body;
        if (body && body.hasAttribute('data-odoo')) {
            sendResponse({
                odooVersion: body.getAttribute('data-odoo'),
                debugMode: body.getAttribute('data-odoo-debug-mode'),
            });
        } else {
            sendResponse({ odooVersion: false, debugMode: '' });
        }
    }
});
