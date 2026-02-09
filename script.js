/* 
 * Falc Script 
 * Interaction Logic
 */

document.addEventListener('DOMContentLoaded', () => {

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (window.innerWidth <= 900) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // Intersection Observer for Reveal Animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Fade-in effect logic with Stagger
    const fadeElements = document.querySelectorAll('section h2, .about-text, .stat-card, .skill-card, .project-card, .contact-wrapper');
    fadeElements.forEach((el, index) => {
        el.classList.add('fade-in');
        // Add slight delay based on index for staggering effect within same container? 
        // Simple observer for now is clean enough.
        observer.observe(el);
    });

    // Parallax Effect for Hero Visual
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        window.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;

            heroVisual.style.transform = `translate(-${mouseX * 20}px, -${mouseY * 20}px) translateY(-50%)`;
        });
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Toggle Animation for icon?
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

});
