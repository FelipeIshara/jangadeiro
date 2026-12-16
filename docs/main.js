const header    = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const mainNav   = document.querySelector('.main-nav');

if (header) {
    const updateHeaderOpacity = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 0);
    };

    updateHeaderOpacity();
    window.addEventListener('scroll', updateHeaderOpacity, { passive: true });
}

if (navToggle && header && mainNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = header.classList.toggle('menu-open');
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mainNav.addEventListener('click', (event) => {
        if (event.target.matches('a')) {
            header.classList.remove('menu-open');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
}

// Navigation disclosure shared by every live page.
const portfolioNav = document.querySelector('.portfolio-nav');
if (portfolioNav) {
    const toggle = portfolioNav.querySelector('.portfolio-toggle');
    const links = portfolioNav.querySelector('.portfolio-links');
    const items = [...links.querySelectorAll('a')];
    let pinned = false;
    const setOpen = open => {
        links.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        if (!open) pinned = false;
    };
    toggle.addEventListener('click', () => {
        if (pinned) setOpen(false);
        else { pinned = true; setOpen(true); }
    });
    portfolioNav.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' && matchMedia('(min-width: 1051px)').matches) setOpen(true);
    });
    portfolioNav.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !pinned && !portfolioNav.contains(document.activeElement)) setOpen(false);
    });
    portfolioNav.addEventListener('focusout', event => {
        if (!portfolioNav.contains(event.relatedTarget)) setOpen(false);
    });
    portfolioNav.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            event.preventDefault(); event.stopPropagation();
            setOpen(false); toggle.focus();
        } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
            event.preventDefault(); setOpen(true);
            const index = items.indexOf(document.activeElement);
            const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 :
                event.key === 'ArrowDown' ? (index + 1) % items.length : (index < 0 ? items.length - 1 : (index - 1 + items.length) % items.length);
            items[next].focus();
        }
    });
    document.addEventListener('click', event => {
        if (!portfolioNav.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !links.hidden) { setOpen(false); toggle.focus(); }
    });
    mainNav?.addEventListener('click', event => {
        if (event.target.closest('a')) setOpen(false);
    });
    navToggle?.addEventListener('click', () => {
        if (!header.classList.contains('menu-open')) setOpen(false);
    });
    matchMedia('(max-width: 1050px)').addEventListener('change', () => setOpen(false));
}

const productCarousels = document.querySelectorAll('[data-products-carousel]');

productCarousels.forEach(carousel => {
    const track = carousel.querySelector('[data-products-track]');
    const previousButton = carousel.querySelector('[data-products-prev]');
    const nextButton = carousel.querySelector('[data-products-next]');
    const cards = Array.from(carousel.querySelectorAll('.product-item'));

    if (!track || !previousButton || !nextButton || !cards.length) return;

    const isHomeLines = Boolean(carousel.closest('.home-lines'));
    const carouselQuery = window.matchMedia('(max-width: 1200px)');
    const mobileQuery = window.matchMedia('(max-width: 860px)');
    const singleCardQuery = window.matchMedia(isHomeLines ? '(max-width: 580px)' : '(max-width: 550px)');
    const touchQuery = window.matchMedia('(hover: none), (pointer: coarse)');
    let pointerStartX = 0;
    let pointerStartY = 0;
    let pointerMoved = false;
    let scrollFrame = null;

    const closeCardDetails = except => {
        cards.forEach(card => {
            if (card === except) return;

            card.classList.remove('is-details-visible');
            if (card.matches('button')) card.setAttribute('aria-expanded', 'false');
        });
    };

    const updateControls = () => {
        if (!carouselQuery.matches) {
            previousButton.disabled = true;
            nextButton.disabled = true;
            return;
        }

        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        previousButton.disabled = track.scrollLeft <= 2;
        nextButton.disabled = track.scrollLeft >= maxScroll - 2;
    };

    const getPageDistance = () => {
        const firstCard = cards[0];
        const styles = window.getComputedStyle(track);
        const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
        const visibleCards = singleCardQuery.matches ? 1 : mobileQuery.matches ? 2 : 3;

        return (firstCard.getBoundingClientRect().width + gap) * visibleCards;
    };

    const scrollPage = direction => {
        track.scrollBy({
            left: direction * getPageDistance(),
            behavior: isHomeLines && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
    };

    previousButton.addEventListener('click', () => scrollPage(-1));
    nextButton.addEventListener('click', () => scrollPage(1));

    track.addEventListener('scroll', () => {
        if (scrollFrame !== null) return;

        scrollFrame = window.requestAnimationFrame(() => {
            updateControls();
            scrollFrame = null;
        });
    }, { passive: true });

    track.addEventListener('pointerdown', event => {
        pointerStartX = event.clientX;
        pointerStartY = event.clientY;
        pointerMoved = false;
    }, { passive: true });

    track.addEventListener('pointermove', event => {
        const horizontalMovement = Math.abs(event.clientX - pointerStartX);
        const verticalMovement = Math.abs(event.clientY - pointerStartY);

        if (horizontalMovement > 10 || verticalMovement > 10) {
            pointerMoved = true;
        }
    }, { passive: true });

    cards.forEach(card => {
        if (isHomeLines) {
            const setDetailsVisible = visible => {
                if (visible) closeCardDetails(card);
                card.classList.toggle('is-details-visible', visible);
                if (card.matches('button')) card.setAttribute('aria-expanded', String(visible));
            };

            card.addEventListener('pointerenter', event => {
                if (event.pointerType === 'mouse' && !touchQuery.matches) setDetailsVisible(true);
            });
            card.addEventListener('pointerleave', event => {
                if (event.pointerType === 'mouse') setDetailsVisible(false);
            });
            card.addEventListener('blur', () => setDetailsVisible(false));
            card.addEventListener('keydown', event => {
                if (event.key === 'Escape') setDetailsVisible(false);
            });
            card.addEventListener('click', event => {
                if (pointerMoved && event.detail !== 0) {
                    event.preventDefault();
                    return;
                }
                if (card.matches('a[href]')) return;
                // The remaining cards are disclosure buttons until their routes exist.
                if (touchQuery.matches || event.detail === 0) {
                    setDetailsVisible(!card.classList.contains('is-details-visible'));
                }
            });
            return;
        }

        card.addEventListener('click', event => {
            if (pointerMoved) {
                event.preventDefault();
                return;
            }

            const keyboardActivation = event.detail === 0;

            if (!touchQuery.matches && !keyboardActivation) return;

            const willOpen = !card.classList.contains('is-details-visible');
            closeCardDetails(card);
            card.classList.toggle('is-details-visible', willOpen);
            card.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
    });

    const handleLayoutChange = () => {
        if (!carouselQuery.matches) {
            track.scrollLeft = 0;
            closeCardDetails();
        }

        window.requestAnimationFrame(updateControls);
    };

    carouselQuery.addEventListener('change', handleLayoutChange);
    mobileQuery.addEventListener('change', handleLayoutChange);
    singleCardQuery.addEventListener('change', handleLayoutChange);
    window.addEventListener('resize', handleLayoutChange, { passive: true });

    updateControls();
});

const workWithForm = document.querySelector('.work-with-form');

if (workWithForm) {
    const turnstileWidget = workWithForm.querySelector('.cf-turnstile');

    if (turnstileWidget && window.matchMedia('(max-width: 580px)').matches) {
        turnstileWidget.dataset.size = 'compact';
    }

    const submitButton = workWithForm.querySelector('.work-with-submit');
    const feedback = workWithForm.querySelector('.form-feedback');
    const defaultButtonText = submitButton ? submitButton.textContent : '';

    const showFeedback = (message, type) => {
        if (!feedback) return;

        feedback.textContent = message;
        feedback.hidden = false;
        feedback.classList.toggle('is-success', type === 'success');
        feedback.classList.toggle('is-error', type === 'error');
    };

    workWithForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!workWithForm.checkValidity()) {
            workWithForm.reportValidity();
            return;
        }

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = 'Enviando...';
        }

        if (feedback) {
            feedback.hidden = true;
            feedback.classList.remove('is-success', 'is-error');
        }

        try {
            const response = await fetch(workWithForm.action, {
                method: 'POST',
                body: new FormData(workWithForm),
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'Accept': 'text/plain'
                }
            });

            const message = (await response.text()).trim();

            if (!response.ok) {
                throw new Error(message || 'Nao foi possivel enviar sua mensagem. Tente novamente em instantes.');
            }

            workWithForm.reset();
            showFeedback(message || 'Mensagem enviada com sucesso. Obrigado pelo contato!', 'success');
        } catch (error) {
            showFeedback(error.message || 'Nao foi possivel enviar sua mensagem. Tente novamente em instantes.', 'error');
        } finally {
            if (window.turnstile) {
                window.turnstile.reset();
            }

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = defaultButtonText;
            }
        }
    });
}

// Shared return-to-top control: keep the current route, query and fragment.
const initBackToTop = () => {
    if (document.querySelector('.back-to-top')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'back-to-top';
    button.hidden = true;
    button.setAttribute('aria-label', 'Voltar ao topo');
    button.title = 'Voltar ao topo';
    button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>';
    document.body.append(button);

    const focusTop = () => {
        const target = document.querySelector('.site-header .logo a, .site-header a');
        target?.focus({ preventScroll: true });
    };
    const updateVisibility = () => {
        const hidden = window.scrollY <= 0;
        if (hidden && document.activeElement === button) focusTop();
        if (button.hidden !== hidden) button.hidden = hidden;
    };
    let scrollFrame = null;
    window.addEventListener('scroll', () => {
        if (scrollFrame !== null) return;
        scrollFrame = requestAnimationFrame(() => {
            updateVisibility();
            scrollFrame = null;
        });
    }, { passive: true });
    window.addEventListener('pageshow', updateVisibility);
    button.addEventListener('click', () => {
        focusTop();
        window.scrollTo({
            top: 0,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
    });
    updateVisibility();
};
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBackToTop, { once: true });
} else {
    initBackToTop();
}
