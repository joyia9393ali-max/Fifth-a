document.addEventListener('DOMContentLoaded', function () {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('glass', 'py-3');
                navbar.classList.remove('py-4');
            } else {
                navbar.classList.remove('glass', 'py-3');
                navbar.classList.add('py-4');
            }
        });
    }

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileMenu.classList.remove('translate-x-full');
            menuToggle.classList.add('active');
        });

        const closeMenu = () => {
            mobileMenu.classList.add('translate-x-full');
            menuToggle.classList.remove('active');
        };

        if (menuClose) menuClose.addEventListener('click', closeMenu);
        mobileLinks.forEach(link => link.addEventListener('click', closeMenu));
        
        // Close menu if clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                closeMenu();
            }
        });
    }

    // Custom Cursor
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
        const cursor = document.createElement('div');
        cursor.className = 'cursor';
        document.body.appendChild(cursor);

        const follower = document.createElement('div');
        follower.className = 'cursor-follower';
        document.body.appendChild(follower);

        document.addEventListener('mousemove', e => {
            cursor.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
            follower.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
        });
    }

    // Smooth scroll for anchor links with offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll reveal animations
    if (typeof ScrollReveal !== 'undefined') {
        const sr = ScrollReveal({
            distance: '60px',
            duration: 1000,
            delay: 200,
            easing: 'cubic-bezier(0.5, 0, 0, 1)',
            reset: true
        });

        sr.reveal('.reveal-left', { origin: 'left' });
        sr.reveal('.reveal-right', { origin: 'right' });
        sr.reveal('.reveal-bottom', { origin: 'bottom', interval: 200 });
        sr.reveal('.reveal-scale', { scale: 0.8, duration: 1200 });
    }

    // jQuery dependent features
    if (typeof jQuery !== 'undefined') {
        const $ = jQuery;
        
        // Tilt.js for 3D hover effect
        if ($.fn.tilt && !isTouchDevice) {
            $('.card-3d').tilt({
                maxTilt: 20,
                perspective: 1000,
                easing: "cubic-bezier(.03,.98,.52,.99)",
                speed: 500,
                glare: true,
                maxGlare: 0.5,
                scale: 1.05
            });
        }

        // Parallax effect for floating elements
        if (!isTouchDevice) {
            document.addEventListener('mousemove', e => {
                const amount = 20;
                const x = (e.clientX / window.innerWidth - 0.5) * amount;
                const y = (e.clientY / window.innerHeight - 0.5) * amount;
                
                $('.floating-parallax').css('transform', `translate3d(${x}px, ${y}px, 0)`);
            });
        }
    }
});