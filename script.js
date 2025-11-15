(function () {
    'use strict';

    // -----------------------------
    // Loading Screen
    // -----------------------------
    function initDigiFlowLoader() {
        const loadingScreen = document.getElementById('digiflow-loading-screen');
        const progressBar = document.getElementById('digiflowProgressBar');
        const percentageText = document.getElementById('digiflowPercentageText');

        let progress = 0;
        const duration = 2500;
        const interval = 30;
        const step = 100 / (duration / interval);

        document.body.classList.add('loading-active');

        const timer = setInterval(() => {
            progress += step;

            if (progress >= 100) {
                progress = 100;
                clearInterval(timer);

                document.body.classList.remove('loading-active');

                setTimeout(() => {
                    loadingScreen.classList.add('loading-fade-out');

                    setTimeout(() => {
                        loadingScreen.remove();
                    }, 500);
                }, 200);
            }

            const rounded = Math.round(progress);
            progressBar.style.width = rounded + '%';
            percentageText.textContent = rounded + '%';
        }, interval);
    }

    document.readyState === 'loading'
        ? document.addEventListener('DOMContentLoaded', initDigiFlowLoader)
        : initDigiFlowLoader();


        

    // -----------------------------
    // Back to Top Button
    // -----------------------------
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        backToTop.classList.toggle('visible', window.scrollY > 300);
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // -----------------------------
    // Navbar Active on Scroll
    // -----------------------------
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section, .hero');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 150) {
                current = section.id;
            }
        });

        navItems.forEach(item => {
            item.classList.toggle(
                'active',
                item.getAttribute('href') === `#${current}`
            );
        });
    });

    // -----------------------------
    // Mobile Menu Toggle
    // -----------------------------
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-open');

        const icon = mobileToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // -----------------------------
    // Smooth Scroll Behavior (Improved)
    // -----------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const target = document.querySelector(anchor.getAttribute('href'));

            if (!target) return;

            e.preventDefault();

            const offset = target.offsetTop - 100;

            window.scrollTo({
                top: offset,
                behavior: 'smooth'
            });
        });
    });

    // -----------------------------
    // Fade-in Sections
    // -----------------------------
    const fadeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-in-up').forEach(el => fadeObserver.observe(el));

    // -----------------------------
    // Footer Animation
    // -----------------------------
    const footer = document.getElementById('albanianFooter');

    if (footer) {
        const footerObserver = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                footer.classList.add('animate-in');
            }
        }, { threshold: 0.1 });

        footerObserver.observe(footer);
    }

    // -----------------------------
    // Hero Parallax
    // -----------------------------
    const heroParallaxBg = document.getElementById('heroParallaxBg');

    if (heroParallaxBg) {
        window.addEventListener('scroll', () => {
            const offset = window.pageYOffset * 0.5;
            heroParallaxBg.style.transform = `translate3d(0, ${offset}px, 0)`;
        });
    }

    // -----------------------------
    // Console Message
    // -----------------------------
    console.log('%c🦅 Shqipëria - Land of Eagles 🦅', 'font-size: 20px; font-weight: bold; color: #C41E3A;');
    console.log('%cProudly showcasing Albanian traditions and culture', 'font-size: 14px; color: #FFFFFF;');

})();
