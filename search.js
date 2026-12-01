(function () {
    function getSearchEntryButton() {
        const desktop = document.getElementById('search-bar-entry');
        if (desktop instanceof HTMLElement && desktop.offsetParent !== null) {
            return desktop;
        }
        const mobile = document.getElementById('search-bar-entry-mobile');
        if (mobile instanceof HTMLElement) {
            return mobile;
        }
        return desktop instanceof HTMLElement ? desktop : null;
    }

    function openSearch() {
        getSearchEntryButton()?.click();
    }

    document.addEventListener('click', function (e) {
        const target = e.target;
        if (!(target instanceof Element)) {
            return;
        }

        const trigger = target.closest('[data-search-trigger]');
        if (trigger) {
            e.preventDefault();
            openSearch();
        }
    });
})();
