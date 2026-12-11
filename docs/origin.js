(() => {
    const story = document.querySelector('.origin-story');
    if (!story) return;

    const chapters = [...story.querySelectorAll('.story-chapter')];
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const singleColumn = matchMedia('(max-width: 1100px)');
    const timers = new Map();

    // Scale only the decorative layer. Content dimensions follow the CSS grid.
    const measure = () => {
        for (const chapter of chapters) {
            const shell = chapter.querySelector('.story-shell');
            chapter.style.setProperty('--story-x', shell.clientWidth / 1180);
            chapter.style.setProperty('--story-y', chapter.clientHeight / Number(chapter.dataset.storyHeight));
        }
    };
    measure();
    if ('ResizeObserver' in window) {
        const resize = new ResizeObserver(measure);
        chapters.forEach(chapter => resize.observe(chapter));
    } else {
        window.addEventListener('resize', measure, { passive: true });
    }

    const settle = chapter => {
        clearTimeout(timers.get(chapter));
        timers.delete(chapter);
        chapter.classList.add('is-settled');
    };
    const reveal = chapter => {
        if (chapter.classList.contains('is-revealed')) return;
        chapter.classList.add('is-revealed');
        if (reducedMotion.matches) settle(chapter);
        else timers.set(chapter, setTimeout(() => settle(chapter), 2150));
    };

    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const chapter = entry.target.closest('.story-chapter');
            reveal(chapter);
            observer.unobserve(entry.target);
        }
    }, { threshold: .15, rootMargin: '0px 0px -20% 0px' });

    const finishAll = () => {
        observer.disconnect();
        chapters.forEach(chapter => { reveal(chapter); settle(chapter); });
    };
    if (!reducedMotion.matches) {
        // Add enhancement only after setup succeeds. All content is visible otherwise.
        story.classList.add('has-story-motion');
        chapters.forEach(chapter => observer.observe(chapter.querySelector('.story-copy')));
    }
    reducedMotion.addEventListener('change', event => {
        if (event.matches) finishAll();
    });
    singleColumn.addEventListener('change', () => {
        chapters.filter(chapter => chapter.classList.contains('is-revealed')).forEach(settle);
        measure();
    });
    window.addEventListener('beforeprint', finishAll);
    // Resolve IDs without interpreting the URL fragment as a CSS selector.
    try {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target && story.contains(target)) finishAll();
    } catch { /* A malformed fragment does not prevent normal scroll reveals. */ }
})();
