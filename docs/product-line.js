// Reveal once when the hero is visible, including initial page load.
document.querySelectorAll('.line-hero').forEach(hero => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    hero.classList.add('is-hero-ready');
    const observer = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        hero.classList.add('is-hero-visible');
        observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(hero);
});

// Native details provide touch and keyboard support without a carousel dependency.
document.querySelectorAll('.line-weight-details, .line-tech').forEach(details => {
    let pinned = false;
    const summary = details.querySelector('summary');
    summary.addEventListener('click', event => {
        event.preventDefault();
        pinned = !pinned;
        details.open = pinned;
    });
    details.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && matchMedia('(hover: hover)').matches) details.open = true;
    });
    details.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !pinned) details.open = false;
    });
    details.addEventListener('keydown', event => {
        if (event.key === 'Escape') { pinned = false; details.open = false; summary.focus(); }
    });
    details.addEventListener('focusout', event => {
        if (!details.contains(event.relatedTarget)) { pinned = false; details.open = false; }
    });
});

document.querySelectorAll('.line-applications').forEach(section => {
    const track = section.querySelector('.line-applications-track');
    const previous = section.querySelector('[data-line-prev]');
    const next = section.querySelector('[data-line-next]');
    if (!track || !previous || !next) return;
    const update = () => {
        previous.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    };
    const move = direction => {
        const card = track.firstElementChild;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const step = card.getBoundingClientRect().width + gap;
        const visible = Math.max(1, Math.floor((track.clientWidth + gap) / step));
        track.scrollBy({ left: direction * step * visible,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    };
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    track.addEventListener('scroll', update, { passive: true });
    track.addEventListener('keydown', event => {
        if (event.target !== track || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        if (event.key === 'Home') track.scrollLeft = 0;
        else if (event.key === 'End') track.scrollLeft = track.scrollWidth;
        else move(event.key === 'ArrowRight' ? 1 : -1);
    });
    if ('ResizeObserver' in window) new ResizeObserver(update).observe(track);
    else window.addEventListener('resize', update, { passive: true });
    update();
});
