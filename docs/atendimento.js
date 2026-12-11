(() => {
    const intro = document.querySelector('.contact-intro');
    if (!intro || !('IntersectionObserver' in window)) return;

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    const settle = () => {
        clearTimeout(timer);
        intro.classList.add('is-entry-visible', 'is-entry-settled');
    };
    const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        intro.classList.add('is-entry-visible');
        timer = setTimeout(settle, 2150);
        observer.disconnect();
    }, { threshold: .15 });

    if (!reducedMotion.matches) {
        intro.classList.add('is-entry-ready');
        observer.observe(intro);
    }
    reducedMotion.addEventListener('change', event => {
        if (!event.matches) return;
        observer.disconnect();
        settle();
    });
    window.addEventListener('beforeprint', () => { observer.disconnect(); settle(); });
})();
