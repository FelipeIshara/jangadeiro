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
const weightDetails = [...document.querySelectorAll('.line-weight-details')];
weightDetails.forEach(details => {
    const summary = details.querySelector('summary');
    summary.addEventListener('click', event => {
        event.preventDefault();
        const open = !details.open;
        weightDetails.forEach(other => { other.open = false; });
        details.open = open;
    });
    details.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') details.open = true;
    });
    details.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse') details.open = false;
    });
    details.addEventListener('keydown', event => {
        if (event.key === 'Escape') { details.open = false; summary.focus(); }
    });
    details.addEventListener('focusout', event => {
        if (!details.contains(event.relatedTarget)) details.open = false;
    });
});
if (weightDetails.length) {
    document.addEventListener('pointerdown', event => {
        weightDetails.forEach(details => {
            if (!details.contains(event.target)) details.open = false;
        });
    });
}

document.querySelectorAll('.line-tech').forEach(details => {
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
    if (!track) return;
    const move = direction => {
        const card = track.firstElementChild;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const step = card.getBoundingClientRect().width + gap;
        const visible = Math.max(1, Math.floor((track.clientWidth + gap) / step));
        track.scrollBy({ left: direction * step * visible,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    };
    let drag = null;
    const endDrag = event => {
        if (!drag || event.pointerId !== drag.id) return;
        drag = null;
        track.classList.remove('is-dragging');
        if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
    };
    track.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'mouse' || event.button !== 0 || track.scrollWidth <= track.clientWidth) return;
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: track.scrollLeft, active: false };
    });
    track.addEventListener('pointermove', event => {
        if (!drag || event.pointerId !== drag.id) return;
        const dx = event.clientX - drag.x;
        if (!drag.active) {
            if (Math.abs(dx) < 6) return;
            if (Math.abs(event.clientY - drag.y) > Math.abs(dx)) { endDrag(event); return; }
            drag.active = true;
            track.setPointerCapture(event.pointerId);
            track.classList.add('is-dragging');
        }
        event.preventDefault();
        track.scrollLeft = drag.left - dx;
    });
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('lostpointercapture', endDrag);
    track.addEventListener('pointerleave', event => { if (drag && !drag.active) endDrag(event); });
    track.addEventListener('dragstart', event => event.preventDefault());
    track.addEventListener('keydown', event => {
        if (event.target !== track || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        if (event.key === 'Home') track.scrollLeft = 0;
        else if (event.key === 'End') track.scrollLeft = track.scrollWidth;
        else move(event.key === 'ArrowRight' ? 1 : -1);
    });
});
