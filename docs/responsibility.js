(() => {
    const main = document.querySelector('.responsibility-main');
    if (!main || !('IntersectionObserver' in window)) return;

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const sections = [...main.querySelectorAll('[data-responsibility-reveal]')];
    const timers = new Map();
    const settle = section => {
        clearTimeout(timers.get(section));
        timers.delete(section);
        section.classList.add('is-settled');
    };
    const reveal = section => {
        if (section.classList.contains('is-revealed')) return;
        section.classList.add('is-revealed');
        timers.set(section, setTimeout(() => settle(section), 1850));
    };
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            reveal(entry.target.closest('[data-responsibility-reveal]'));
            observer.unobserve(entry.target);
        }
    }, { threshold: .1, rootMargin: '0px 0px -10% 0px' });
    const finishAll = () => {
        observer.disconnect();
        sections.forEach(section => { reveal(section); settle(section); });
    };

    if (!reducedMotion.matches) {
        main.classList.add('has-responsibility-motion');
        sections.forEach(section => observer.observe(section.querySelector('h1, h2')));
    }
    reducedMotion.addEventListener('change', event => {
        if (event.matches) finishAll();
    });
    main.addEventListener('focusin', event => {
        const section = event.target.closest('[data-responsibility-reveal]');
        if (section) { reveal(section); settle(section); }
    });
    window.addEventListener('beforeprint', finishAll);
    try {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target && main.contains(target)) finishAll();
    } catch { /* Invalid fragments do not prevent normal entries. */ }
})();
