// GSAP ScrollTrigger Setup
gsap.registerPlugin(ScrollTrigger);

// Navigation Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
    spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(6px, -6px)' : 'none';
});

// Hero Text Animation
gsap.to('.animate-text', {
    opacity: 1,
    y: 0,
    duration: 1.5,
    ease: 'power4.out'
});

// Gallery Items Animation
const galleryItems = gsap.utils.toArray('.gallery-item');
galleryItems.forEach((item) => {
    gsap.fromTo(item,
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: item,
                start: 'top bottom-=100',
                toggleActions: 'play none none reverse'
            }
        }
    );
});

// About Section Animation
gsap.from('.about-content', {
    opacity: 0,
    x: -50,
    duration: 1,
    scrollTrigger: {
        trigger: '.about',
        start: 'top center+=100',
        toggleActions: 'play none none reverse'
    }
});

gsap.from('.about-image', {
    opacity: 0,
    x: 50,
    duration: 1,
    scrollTrigger: {
        trigger: '.about',
        start: 'top center+=100',
        toggleActions: 'play none none reverse'
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1,
                scrollTo: {
                    y: target,
                    offsetY: 70
                },
                ease: 'power2.inOut'
            });
            // Close mobile menu if open
            navLinks.classList.remove('active');
        }
    });
});

// Parallax Effect for Hero Image
gsap.to('.hero-image', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    }
});
