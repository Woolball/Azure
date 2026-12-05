/* Azure theme scripts. Each block is self-contained and exits early if its
   elements aren't on the page. The site works without JavaScript. */

/* Mobile menu: keep the burger button's aria-expanded in step with the menu
   (the open/close toggle itself comes from shared-theme-assets). */
(function () {
    const burger = document.querySelector('.gh-burger');
    if (!burger) return;

    burger.addEventListener('click', function () {
        burger.setAttribute('aria-expanded', document.body.classList.contains('is-head-open'));
    });
})();

/* Contact dialog: opened by .contact-me-btn and any link to #contact.
   The native <dialog> handles focus, Esc and the close button. */
(function () {
    const dialog = document.getElementById('contact');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    const email = dialog.querySelector('.contact-email');
    if (email) {
        email.href = 'mailto:' + email.dataset.user + '@' + email.dataset.domain;
    }

    document.addEventListener('click', function (event) {
        const trigger = event.target.closest('.contact-me-btn, a[href="#contact"], a[href$="/#contact"]');
        if (!trigger || dialog.contains(trigger)) return;
        event.preventDefault();
        dialog.showModal();
    });

    // Close when clicking the backdrop (outside the dialog box).
    dialog.addEventListener('click', function (event) {
        if (event.target === dialog) dialog.close();
    });
})();

/* Replace a few emojis in the homepage intro and in post/page content with
   matching icons, so they render consistently in the accent colour.
   Icons: Bootstrap Icons 1.11.3, MIT License, (c) The Bootstrap Authors. */
(function () {
    const containers = document.querySelectorAll('.gh-about-secondary, .gh-content');
    if (!containers.length) return;

    const icons = {
        '🔍': '<path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>',
        '🛠️': '<path d="M1 0 0 1l2.2 3.081a1 1 0 0 0 .815.419h.07a1 1 0 0 1 .708.293l2.675 2.675-2.617 2.654A3.003 3.003 0 0 0 0 13a3 3 0 1 0 5.878-.851l2.654-2.617.968.968-.305.914a1 1 0 0 0 .242 1.023l3.27 3.27a.997.997 0 0 0 1.414 0l1.586-1.586a.997.997 0 0 0 0-1.414l-3.27-3.27a1 1 0 0 0-1.023-.242L10.5 9.5l-.96-.96 2.68-2.643A3.005 3.005 0 0 0 16 3q0-.405-.102-.777l-2.14 2.141L12 4l-.364-1.757L13.777.102a3 3 0 0 0-3.675 3.68L7.462 6.46 4.793 3.793a1 1 0 0 1-.293-.707v-.071a1 1 0 0 0-.419-.814zm9.646 10.646a.5.5 0 0 1 .708 0l2.914 2.915a.5.5 0 0 1-.707.707l-2.915-2.914a.5.5 0 0 1 0-.708M3 11l.471.242.529.026.287.445.445.287.026.529L5 13l-.242.471-.026.529-.445.287-.287.445-.529.026L3 15l-.471-.242L2 14.732l-.287-.445L1.268 14l-.026-.529L1 13l.242-.471.026-.529.445-.287.287-.445.529-.026z"/>',
        '🚀': '<path d="M8 8c.828 0 1.5-.895 1.5-2S8.828 4 8 4s-1.5.895-1.5 2S7.172 8 8 8"/><path d="M11.953 8.81c-.195-3.388-.968-5.507-1.777-6.819C9.707 1.233 9.23.751 8.857.454a3.5 3.5 0 0 0-.463-.315A2 2 0 0 0 8.25.064.55.55 0 0 0 8 0a.55.55 0 0 0-.266.073 2 2 0 0 0-.142.08 4 4 0 0 0-.459.33c-.37.308-.844.803-1.31 1.57-.805 1.322-1.577 3.433-1.774 6.756l-1.497 1.826-.004.005A2.5 2.5 0 0 0 2 12.202V15.5a.5.5 0 0 0 .9.3l1.125-1.5c.166-.222.42-.4.752-.57.214-.108.414-.192.625-.281l.198-.084c.7.428 1.55.635 2.4.635s1.7-.207 2.4-.635q.1.044.196.083c.213.09.413.174.627.282.332.17.586.348.752.57l1.125 1.5a.5.5 0 0 0 .9-.3v-3.298a2.5 2.5 0 0 0-.548-1.562zM12 10.445v.055c0 .866-.284 1.585-.75 2.14.146.064.292.13.425.199.39.197.8.46 1.1.86L13 14v-1.798a1.5 1.5 0 0 0-.327-.935zM4.75 12.64C4.284 12.085 4 11.366 4 10.5v-.054l-.673.82a1.5 1.5 0 0 0-.327.936V14l.225-.3c.3-.4.71-.664 1.1-.861.133-.068.279-.135.425-.199M8.009 1.073q.096.06.226.163c.284.226.683.621 1.09 1.28C10.137 3.836 11 6.237 11 10.5c0 .858-.374 1.48-.943 1.893C9.517 12.786 8.781 13 8 13s-1.517-.214-2.057-.607C5.373 11.979 5 11.358 5 10.5c0-4.182.86-6.586 1.677-7.928.409-.67.81-1.082 1.096-1.32q.136-.113.236-.18Z"/><path d="M9.479 14.361c-.48.093-.98.139-1.479.139s-.999-.046-1.479-.139L7.6 15.8a.5.5 0 0 0 .8 0z"/>',
        '✨': '<path d="M7.657 6.247c.11-.33.576-.33.686 0l.645 1.937a2.89 2.89 0 0 0 1.829 1.828l1.936.645c.33.11.33.576 0 .686l-1.937.645a2.89 2.89 0 0 0-1.828 1.829l-.645 1.936a.361.361 0 0 1-.686 0l-.645-1.937a2.89 2.89 0 0 0-1.828-1.828l-1.937-.645a.361.361 0 0 1 0-.686l1.937-.645a2.89 2.89 0 0 0 1.828-1.828zM3.794 1.148a.217.217 0 0 1 .412 0l.387 1.162c.173.518.579.924 1.097 1.097l1.162.387a.217.217 0 0 1 0 .412l-1.162.387A1.73 1.73 0 0 0 4.593 5.69l-.387 1.162a.217.217 0 0 1-.412 0L3.407 5.69A1.73 1.73 0 0 0 2.31 4.593l-1.162-.387a.217.217 0 0 1 0-.412l1.162-.387A1.73 1.73 0 0 0 3.407 2.31zM10.863.099a.145.145 0 0 1 .274 0l.258.774c.115.346.386.617.732.732l.774.258a.145.145 0 0 1 0 .274l-.774.258a1.16 1.16 0 0 0-.732.732l-.258.774a.145.145 0 0 1-.274 0l-.258-.774a1.16 1.16 0 0 0-.732-.732L9.1 2.137a.145.145 0 0 1 0-.274l.774-.258c.346-.115.617-.386.732-.732z"/>',
        '🧭': '<path d="M8 16.016a7.5 7.5 0 0 0 1.962-14.74A1 1 0 0 0 9 0H7a1 1 0 0 0-.962 1.276A7.5 7.5 0 0 0 8 16.016m6.5-7.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0"/><path d="m6.94 7.44 4.95-2.83-2.83 4.95-4.949 2.83 2.828-4.95z"/>',
        // Lab headings. There is no butterfly in the set; the briefcase suits Job Catcher.
        '🦋': '<path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H1.5A1.5 1.5 0 0 0 0 4.5v8A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 14.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1zm0 1h3a.5.5 0 0 1 .5.5V3H6v-.5a.5.5 0 0 1 .5-.5m1.886 6.914L15 7.151V12.5a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5V7.15l6.614 1.764a1.5 1.5 0 0 0 .772 0M1.5 4h13a.5.5 0 0 1 .5.5v1.616L8.129 7.948a.5.5 0 0 1-.258 0L1 6.116V4.5a.5.5 0 0 1 .5-.5"/>',
        '🎨': '<path d="M8 5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m4 3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M5.5 7a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m.5 6a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/><path d="M16 8c0 3.15-1.866 2.585-3.567 2.07C11.42 9.763 10.465 9.473 10 10c-.603.683-.475 1.819-.351 2.92C9.826 14.495 9.996 16 8 16a8 8 0 1 1 8-8m-8 7c.611 0 .654-.171.655-.176.078-.146.124-.464.07-1.119-.014-.168-.037-.37-.061-.591-.052-.464-.112-1.005-.118-1.462-.01-.707.083-1.61.704-2.314.369-.417.845-.578 1.272-.618.404-.038.812.026 1.16.104.343.077.702.186 1.025.284l.028.008c.346.105.658.199.953.266.653.148.904.083.991.024C14.717 9.38 15 9.161 15 8a7 7 0 1 0-7 7"/>',
        '👥': '<path d="M15 14s1 0 1-1-1-4-5-4-5 3-5 4 1 1 1 1zm-7.978-1L7 12.996c.001-.264.167-1.03.76-1.72C8.312 10.629 9.282 10 11 10c1.717 0 2.687.63 3.24 1.276.593.69.758 1.457.76 1.72l-.008.002-.014.002zM11 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4m3-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0M6.936 9.28a6 6 0 0 0-1.23-.247A7 7 0 0 0 5 9c-4 0-5 3-5 4q0 1 1 1h4.216A2.24 2.24 0 0 1 5 13c0-1.01.377-2.042 1.09-2.904.243-.294.526-.569.846-.816M4.92 10A5.5 5.5 0 0 0 4 13H1c0-.26.164-1.03.76-1.724.545-.636 1.492-1.256 3.16-1.275ZM1.5 5.5a3 3 0 1 1 6 0 3 3 0 0 1-6 0m3-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4"/>',
        '👇': '<path transform="rotate(180 8 8)" d="M6.75 1a.75.75 0 0 1 .75.75V8a.5.5 0 0 0 1 0V5.467l.086-.004c.317-.012.637-.008.816.027.134.027.294.096.448.182.077.042.15.147.15.314V8a.5.5 0 0 0 1 0V6.435l.106-.01c.316-.024.584-.01.708.04.118.046.3.207.486.43.081.096.15.19.2.259V8.5a.5.5 0 1 0 1 0v-1h.342a1 1 0 0 1 .995 1.1l-.271 2.715a2.5 2.5 0 0 1-.317.991l-1.395 2.442a.5.5 0 0 1-.434.252H6.118a.5.5 0 0 1-.447-.276l-1.232-2.465-2.512-4.185a.517.517 0 0 1 .809-.631l2.41 2.41A.5.5 0 0 0 6 9.5V1.75A.75.75 0 0 1 6.75 1M8.5 4.466V1.75a1.75 1.75 0 1 0-3.5 0v6.543L3.443 6.736A1.517 1.517 0 0 0 1.07 8.588l2.491 4.153 1.215 2.43A1.5 1.5 0 0 0 6.118 16h6.302a1.5 1.5 0 0 0 1.302-.756l1.395-2.441a3.5 3.5 0 0 0 .444-1.389l.271-2.715a2 2 0 0 0-1.99-2.199h-.581a5 5 0 0 0-.195-.248c-.191-.229-.51-.568-.88-.716-.364-.146-.846-.132-1.158-.108l-.132.012a1.26 1.26 0 0 0-.56-.642 2.6 2.6 0 0 0-.738-.288c-.31-.062-.739-.058-1.05-.046zm2.094 2.025"/>'
    };
    // Match the emoji with or without the variation selector (U+FE0F).
    const pattern = new RegExp(Object.keys(icons).map(function (e) {
        return e.replace('️', '') + '️?';
    }).join('|'), 'gu');

    function iconFor(emoji) {
        const key = Object.keys(icons).find(function (k) { return k.replace('️', '') === emoji.replace('️', ''); });
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'bi');
        svg.setAttribute('viewBox', '0 0 16 16');
        svg.setAttribute('aria-hidden', 'true');
        svg.innerHTML = icons[key]; // theme-authored constants only
        return svg;
    }

    containers.forEach(function (container) {
        const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
        const textNodes = [];
        while (walker.nextNode()) {
            pattern.lastIndex = 0;
            if (pattern.test(walker.currentNode.nodeValue)) textNodes.push(walker.currentNode);
        }

        textNodes.forEach(function (node) {
            const fragment = document.createDocumentFragment();
            let last = 0;
            node.nodeValue.replace(pattern, function (match, offset) {
                fragment.append(node.nodeValue.slice(last, offset), iconFor(match));
                last = offset + match.length;
            });
            fragment.append(node.nodeValue.slice(last));
            node.replaceWith(fragment);
        });
    });

    // Trim each icon to its drawing, so the space next to it looks the same
    // for every icon (some leave blank room inside their 16-unit square).
    document.querySelectorAll('svg.bi').forEach(function (svg) {
        const box = svg.getBBox();
        if (box.width) svg.setAttribute('viewBox', box.x + ' 0 ' + box.width + ' 16');
    });
})();

/* "On this page" contents for long articles: a list of the article's sections
   (its h2s, when there are three or more), shown in the margin on wide screens
   by article.css. The current section is marked as you scroll. */
(function () {
    const content = document.querySelector('.gh-article .gh-content');
    if (!content) return;
    const headings = Array.from(content.querySelectorAll(':scope > h2[id]'));
    if (headings.length < 3) return;

    const nav = document.createElement('nav');
    nav.className = 'gh-toc';
    nav.setAttribute('aria-label', 'On this page');
    const inner = document.createElement('div');
    inner.className = 'gh-toc-inner';
    const title = document.createElement('p');
    title.className = 'gh-toc-title';
    title.textContent = 'On this page';
    const list = document.createElement('ol');

    const links = headings.map(function (heading) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'gh-toc-link';
        link.href = '#' + heading.id;
        link.textContent = heading.textContent;
        item.append(link);
        list.append(item);
        return link;
    });

    inner.append(title, list);
    nav.append(inner);
    content.append(nav);

    // The current section is the last one whose heading has scrolled past
    // the top quarter of the screen.
    let ticking = false;
    function markCurrent() {
        ticking = false;
        const line = window.innerHeight / 4;
        let current = -1;
        headings.forEach(function (heading, i) {
            if (heading.getBoundingClientRect().top <= line) current = i;
        });
        links.forEach(function (link, i) {
            if (i === current) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }
    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(markCurrent);
        }
    }, { passive: true });
    markCurrent();
})();

/* Page transitions: when a project or post card is clicked, its image is the
   one that moves into the new page's feature image (theme.css names that
   image "page-image"). This page's own feature image is unnamed first, so
   only the clicked card's image moves. Runs only when the browser is making
   a transition, so not with reduced motion or where unsupported. */
(function () {
    if (!('onpageswap' in window)) return;

    let named = [];
    function setName(element, name) {
        element.style.viewTransitionName = name;
        named.push(element);
    }

    window.addEventListener('pageswap', function (event) {
        // Clear names from an earlier transition (the page may come back from the back/forward cache)
        named.forEach(function (element) {
            element.style.viewTransitionName = '';
        });
        named = [];
        if (!event.viewTransition || !event.activation || !event.activation.entry) return;

        const feature = document.querySelector('.gh-article-header.gh-canvas .gh-article-image img');
        if (feature) setName(feature, 'none');

        const target = new URL(event.activation.entry.url).pathname;
        const links = document.querySelectorAll('.portfolio-link, .writing-link');
        for (const link of links) {
            const image = link.querySelector('img');
            if (image && new URL(link.href).pathname === target) {
                setName(image, 'page-image');
                break;
            }
        }
    });
})();
