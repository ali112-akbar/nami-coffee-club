/* ==========================================================================
   NAMI — The Coffee Club | script.js
   ========================================================================== */

(function () {
    'use strict';

    // ----- Navbar scroll state -----
    const navbar = document.getElementById('navbar');
    const onScroll = () => {
        if (!navbar) return;
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ----- Mobile nav toggle -----
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ----- Cursor glow follower (desktop only) -----
    if (window.matchMedia('(hover: hover)').matches) {
        const glow = document.createElement('div');
        glow.className = 'cursor-glow';
        document.body.appendChild(glow);

        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animateGlow = () => {
            glowX += (mouseX - glowX) * 0.08;
            glowY += (mouseY - glowY) * 0.08;
            glow.style.left = glowX + 'px';
            glow.style.top = glowY + 'px';
            requestAnimationFrame(animateGlow);
        };
        animateGlow();
    }

    // ----- Scroll reveal (IntersectionObserver) -----
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => io.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('in-view'));
    }

    // ----- Menu tabs filtering (menu.html) -----
    const tabsContainer = document.getElementById('menuTabs');
    if (tabsContainer) {
        const tabs = tabsContainer.querySelectorAll('.menu-tab');
        const sections = document.querySelectorAll('.menu-section');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const category = tab.dataset.category;
                sections.forEach(section => {
                    if (category === 'all' || section.dataset.category === category) {
                        section.style.display = '';
                        section.style.animation = 'fadeIn 0.5s ease-out';
                    } else {
                        section.style.display = 'none';
                    }
                });

                if (category !== 'all') {
                    const target = document.querySelector(`.menu-section[data-category="${category}"]`);
                    if (target) {
                        const top = target.getBoundingClientRect().top + window.scrollY - 140;
                        window.scrollTo({ top, behavior: 'smooth' });
                    }
                }
            });
        });
    }

    // ----- Contact form (demo) -----
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const success = document.getElementById('formSuccess');
            if (success) {
                success.classList.add('show');
                form.reset();
                setTimeout(() => success.classList.remove('show'), 6000);
            }
        });
    }

    // ----- Animated stat counters -----
    const stats = document.querySelectorAll('.stat-number[data-count]');
    if (stats.length && 'IntersectionObserver' in window) {
        const countObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseFloat(el.dataset.count);
                const suffix = el.dataset.suffix || '';
                const duration = 1800;
                const start = performance.now();

                const tick = (now) => {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const value = target * eased;
                    el.textContent = (Number.isInteger(target) ? Math.floor(value) : value.toFixed(1)) + suffix;
                    if (progress < 1) requestAnimationFrame(tick);
                    else el.textContent = target + suffix;
                };
                requestAnimationFrame(tick);
                countObserver.unobserve(el);
            });
        }, { threshold: 0.3 });

        stats.forEach(s => countObserver.observe(s));
    }

    // ----- Smooth anchor scrolling -----
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const href = a.getAttribute('href');
            if (href === '#' || href.length < 2) return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    // ----- Parallax on hero visual -----
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual && window.matchMedia('(hover: hover)').matches) {
        const heroSection = document.querySelector('.hero');
        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 30;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * 30;
            heroVisual.style.transform = `translate(${x}px, ${y}px)`;
        });
        heroSection.addEventListener('mouseleave', () => {
            heroVisual.style.transform = '';
        });
    }
})();
