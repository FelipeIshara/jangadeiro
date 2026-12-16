// Reveal once when the hero is visible, including initial page load.
document.querySelectorAll('.line-hero').forEach(hero => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    hero.classList.add('is-hero-ready', 'is-hero-animating');
    const releaseHeroLayers = event => {
        if (event.target !== hero.querySelector('.line-hero-photo') || event.animationName !== 'line-hero-image') return;
        hero.classList.remove('is-hero-animating');
        hero.removeEventListener('animationend', releaseHeroLayers);
        hero.removeEventListener('animationcancel', releaseHeroLayers);
    };
    hero.addEventListener('animationend', releaseHeroLayers);
    hero.addEventListener('animationcancel', releaseHeroLayers);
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

document.querySelectorAll('.line-applications, .line-fibers, .line-weights').forEach(section => {
    const track = section.querySelector('.line-applications-track, .line-materials-track');
    if (!track) return;
    const cards = [...track.querySelectorAll(':scope > .line-card')];
    if (!cards.length) return;
    const sectionLabel = section.querySelector('.line-heading').textContent.trim();
    const itemLabel = sectionLabel.toLocaleLowerCase('pt-BR');

    // Advance a full visible range; overlap only the final range to keep it full.
    const controls = document.createElement('div');
    controls.className = 'line-applications-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', 'Navegação de ' + sectionLabel);
    controls.innerHTML = `
        <button class="line-applications-arrow" type="button" aria-label="Aplicações anteriores">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>
        </button>
        <div class="line-applications-dots" role="group" aria-label="Posições das aplicações"></div>
        <span class="line-applications-position" role="status" aria-live="polite" aria-atomic="true"></span>
        <button class="line-applications-arrow" type="button" aria-label="Próximas aplicações">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
        </button>`;
    const [previous, next] = controls.querySelectorAll('.line-applications-arrow');
    const position = controls.querySelector('.line-applications-position');
    const dots = controls.querySelector('.line-applications-dots');
    previous.setAttribute('aria-label', sectionLabel + ' anteriores');
    next.setAttribute('aria-label', 'Próximas ' + itemLabel);
    dots.setAttribute('aria-label', 'Posições de ' + itemLabel);
    [previous, next].forEach(button => button.setAttribute('aria-controls', track.id));
    track.after(controls);
    track.classList.add('is-carousel');
    track.setAttribute('aria-roledescription', 'carrossel');

    let visibleCount = 1, startIndex = 0, lastIndex = 0, width = 0, step = 0;
    let scrollFrame = null, destination = null, stops = [0], renderedStops = '';
    const nearestStop = index => stops.reduce((closest, stop) =>
        Math.abs(stop - index) < Math.abs(closest - index) ? stop : closest, stops[0]);
    const updateControls = () => {
        previous.disabled = startIndex === 0;
        next.disabled = startIndex === lastIndex;
        const label = sectionLabel + ' ' + (startIndex + 1) + ' a ' + (startIndex + visibleCount) + ' de ' + cards.length;
        if (position.textContent !== label) position.textContent = label;
        const stopsKey = stops.join(',');
        if (renderedStops !== stopsKey) {
            renderedStops = stopsKey;
            const fragment = document.createDocumentFragment();
            for (const index of stops) {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'line-applications-dot';
                dot.setAttribute('aria-label', 'Mostrar ' + itemLabel + ' ' + (index + 1) + ' a ' + (index + visibleCount));
                dot.setAttribute('aria-controls', track.id);
                dot.addEventListener('click', () => goTo(index));
                fragment.append(dot);
            }
            dots.replaceChildren(fragment);
        }
        [...dots.children].forEach((dot, index) => {
            if (stops[index] === startIndex) {
                if (dot.getAttribute('aria-current') !== 'true') dot.setAttribute('aria-current', 'true');
            } else if (dot.hasAttribute('aria-current')) dot.removeAttribute('aria-current');
        });
        cards.forEach((card, index) => {
            const inactive = index < startIndex || index >= startIndex + visibleCount;
            if (inactive) card.querySelectorAll('details[open]').forEach(details => { details.open = false; });
            if (card.inert !== inactive) card.inert = inactive;
            if (card.getAttribute('aria-hidden') !== String(inactive)) card.setAttribute('aria-hidden', String(inactive));
        });
    };
    const goTo = (index, behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth') => {
        destination = nearestStop(Math.max(0, Math.min(lastIndex, index)));
        track.scrollTo({ left: destination * step, behavior });
    };
    const layout = () => {
        const nextWidth = track.getBoundingClientRect().width;
        if (!nextWidth || Math.abs(nextWidth - width) < .1) return;
        width = nextWidth;
        const styles = getComputedStyle(track);
        const cardWidth = parseFloat(styles.getPropertyValue('--application-card-width'));
        const gap = parseFloat(styles.getPropertyValue('--application-gap'));
        visibleCount = Math.max(1, Math.min(cards.length, Math.floor((width + gap) / (cardWidth + gap))));
        step = (width - gap * (visibleCount - 1)) / visibleCount + gap;
        lastIndex = Math.max(0, cards.length - visibleCount);
        stops = [];
        for (let index = 0; index < lastIndex; index += visibleCount) stops.push(index);
        stops.push(lastIndex);
        cards.forEach((card, index) => card.classList.toggle('is-carousel-stop', stops.includes(index)));
        startIndex = nearestStop(Math.min(startIndex, lastIndex));
        controls.hidden = lastIndex === 0;
        track.tabIndex = lastIndex > 0 ? 0 : -1;
        track.classList.toggle('is-scrollable', lastIndex > 0);
        goTo(startIndex, 'instant');
        updateControls();
    };
    const move = direction => {
        const current = stops.indexOf(destination ?? startIndex);
        const target = Math.max(0, Math.min(stops.length - 1, current + direction));
        goTo(stops[target]);
    };
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    const syncScroll = () => {
        startIndex = nearestStop(track.scrollLeft / step);
        if (destination !== null && Math.abs(track.scrollLeft - destination * step) < 1) destination = null;
        updateControls();
    };
    track.addEventListener('scroll', () => {
        if (scrollFrame !== null) return;
        scrollFrame = requestAnimationFrame(() => {
            syncScroll();
            scrollFrame = null;
        });
    }, { passive: true });
    track.addEventListener('scrollend', () => { destination = null; syncScroll(); });
    track.addEventListener('touchstart', () => { destination = null; }, { passive: true });
    track.addEventListener('wheel', () => { destination = null; }, { passive: true });
    let drag = null, suppressClick = false;
    const endDrag = event => {
        if (!drag || event.pointerId !== drag.id) return;
        const wasDragging = drag.active;
        suppressClick = wasDragging;
        drag = null;
        track.classList.remove('is-dragging');
        if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
        if (wasDragging) goTo(track.scrollLeft / step);
    };
    track.addEventListener('pointerdown', event => {
        suppressClick = false;
        if (event.pointerType !== 'mouse' || event.button !== 0 || track.scrollWidth <= track.clientWidth) return;
        destination = null;
        // Prevent the browser's image drag from taking over the carousel gesture.
        if (!event.target.closest('summary, a, button, input, select, textarea')) {
            event.preventDefault();
            track.focus({ preventScroll: true });
        }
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
    track.addEventListener('click', event => {
        if (!suppressClick) return;
        suppressClick = false;
        event.preventDefault();
        event.stopPropagation();
    }, true);
    track.addEventListener('keydown', event => {
        if (event.target !== track || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        if (event.key === 'Home') goTo(0);
        else if (event.key === 'End') goTo(lastIndex);
        else move(event.key === 'ArrowRight' ? 1 : -1);
    });
    layout();
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(track);
    else window.addEventListener('resize', layout, { passive: true });
});
