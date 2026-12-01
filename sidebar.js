/* Mintlify sidebar extras.
   - External links: there is no config for links pinned under the nav.
     Insert them in the Almond bottom section, above the theme switch,
     and at the bottom of the mobile drawer. Every entry leaves the Help Center. */
(function () {
    const EXTERNAL_LINKS = [{ label: 'Homepage', href: 'https://shootstack.com' }];

    function createExternalLinks() {
        const footer = document.createElement('nav');
        footer.className = 'help-sidebar-footer';
        footer.setAttribute('data-sidebar-footer', '');
        footer.setAttribute('aria-label', 'External links');

        EXTERNAL_LINKS.forEach(function (link) {
            const anchor = document.createElement('a');
            anchor.href = link.href;
            anchor.target = '_blank';
            anchor.rel = 'noopener noreferrer';
            anchor.textContent = link.label;

            const hint = document.createElement('span');
            hint.className = 'sr-only';
            hint.textContent = ' (opens in a new tab)';
            anchor.appendChild(hint);

            footer.appendChild(anchor);
        });

        return footer;
    }

    function ensureExternalLinks() {
        const bottom = document.querySelector('#sidebar-content .almond-nav-bottom-section');
        if (bottom && !bottom.querySelector('[data-sidebar-footer]')) {
            const footer = createExternalLinks();
            const divider = bottom.querySelector('.almond-nav-bottom-section-divider');
            if (divider) {
                divider.after(footer);
            } else {
                bottom.prepend(footer);
            }
        }

        const mobile = document.getElementById('mobile-nav');
        if (mobile && !mobile.querySelector('[data-sidebar-footer]')) {
            mobile.appendChild(createExternalLinks());
        }
    }

    ensureExternalLinks();

    new MutationObserver(ensureExternalLinks).observe(document.body, { childList: true, subtree: true });
})();
