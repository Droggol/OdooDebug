(() => {
    const hasOdoo = window.hasOwnProperty('odoo') && window.odoo && window.odoo.hasOwnProperty('debug');
    const hasOpenERP = window.hasOwnProperty('openerp'); // Odoo 8 and older
    if (!hasOdoo && !hasOpenERP) {
        return;
    }
    let odooVersion = 'legacy';
    let debugMode = '';
    if (!hasOdoo || typeof window.odoo.debug === 'boolean') {
        const params = new URLSearchParams(window.location.search);
        if (params.has('debug')) {
            debugMode = params.get('debug') === 'assets' ? 'assets' : '1';
        }
    } else {
        odooVersion = 'new';
        debugMode = window.odoo.debug || '';
    }
    debugMode = debugMode === '0' ? '' : debugMode; // Login page of Odoo 13 to 17 has '0' instead of ''
    document.body.setAttribute('data-odoo', odooVersion);
    document.body.setAttribute('data-odoo-debug-mode', debugMode);
})();
