// ============================================
// SNS Carpentry & Handyman Services
// Modern Animated Website — Lenis + GSAP + SplitType
// ============================================

import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

// ---- Lenis Smooth Scrolling ----
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 2,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// Anchor link scrolling via Lenis
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            lenis.scrollTo(target, { offset: -88 });
        }
    });
});

// ---- Preloader / Page Load Animation ----
const preloader = document.getElementById('preloader');

window.addEventListener('load', () => {
    const tl = gsap.timeline();

    tl.to('.preloader-logo', {
        y: -20,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in',
    })
    .to(preloader, {
        yPercent: -100,
        duration: 0.8,
        ease: 'power4.inOut',
    })
    .set(preloader, { display: 'none' })
    .call(() => {
        document.body.classList.remove('no-scroll');
        animateHero();
        // Refresh ScrollTrigger after preloader is gone
        ScrollTrigger.refresh();
    });
});

// ---- Mobile Navigation ----
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('active');
});

nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        nav.classList.remove('active');
    });
});

// ---- Header Scroll Effect ----
const header = document.getElementById('header');

ScrollTrigger.create({
    start: 'top -50',
    onUpdate: (self) => {
        if (self.scroll() > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    },
});

// ---- Active Nav on Scroll ----
document.querySelectorAll('section[id]').forEach(section => {
    ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveNav(section.id),
        onEnterBack: () => setActiveNav(section.id),
    });
});

function setActiveNav(id) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
}

// ---- Helper: scrollTrigger animation that won't hide elements permanently ----
function animateIn(targets, fromVars, triggerEl, staggerVal) {
    const els = gsap.utils.toArray(targets);
    if (!els.length) return;

    els.forEach(el => gsap.set(el, { opacity: 1, visibility: 'visible' }));

    gsap.from(els, {
        ...fromVars,
        stagger: staggerVal || 0,
        scrollTrigger: {
            trigger: triggerEl || els[0],
            start: 'top 85%',
            toggleActions: 'play none none none',
        },
    });
}

// ---- Hero Animations ----
function animateHero() {
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl
        .from('.hero-tag', { y: 20, opacity: 0, duration: 0.5 })
        .from('.hero-title', { y: 60, opacity: 0, duration: 0.9 }, '-=0.2')
        .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.6 }, '-=0.5')
        .from('.hero-actions .btn', {
            y: 20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.15,
        }, '-=0.3')
        .from('.stat', {
            y: 15,
            opacity: 0,
            duration: 0.4,
            stagger: 0.1,
        }, '-=0.3')
        .from('.hero-image-wrapper', {
            x: 80,
            opacity: 0,
            duration: 1,
            ease: 'power2.out',
        }, '-=1.2')
        .from('.hero-logo-float', {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            ease: 'back.out(2)',
        }, '-=0.4');
}

// ---- Section Title Reveal Animations (SplitType) ----
document.querySelectorAll('.section-title').forEach(title => {
    const split = new SplitType(title, { types: 'words' });

    gsap.from(split.words, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: title,
            start: 'top 85%',
            toggleActions: 'play none none none',
        },
    });
});

// ---- Section Tags ----
animateIn('.section-tag', { x: -30, opacity: 0, duration: 0.5, ease: 'power2.out' });

// ---- Section Descriptions ----
animateIn('.section-desc', { y: 20, opacity: 0, duration: 0.6, ease: 'power2.out' });

// ---- About Section ----
animateIn('.about-img-main', { scale: 1.1, opacity: 0, duration: 1, ease: 'power2.out' }, '.about');
animateIn('.about-img-accent', { scale: 0.8, opacity: 0, x: 40, duration: 0.8, ease: 'power2.out' }, '.about');
animateIn('.about-text', { y: 25, opacity: 0, duration: 0.6, ease: 'power2.out' }, '.about-content', 0.2);
animateIn('.feature', { x: -30, opacity: 0, duration: 0.5, ease: 'power2.out' }, '.about-features', 0.15);

// ---- Service Cards — Fade In ----
animateIn('.service-card', {
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out',
}, '.services-grid', { each: 0.08, from: 'start' });


// ---- Gallery — Staggered Grid Reveal ----
animateIn('.gallery-item', {
    y: 80,
    opacity: 0,
    scale: 0.95,
    duration: 0.8,
    ease: 'power3.out',
}, '.gallery-grid', { each: 0.12, from: 'start' });

// ---- Why Us Cards ----
animateIn('.why-card', {
    y: 50,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out',
}, '.why-us-cards', 0.12);

// Number counter animation for why-card numbers
gsap.utils.toArray('.why-number').forEach(num => {
    gsap.set(num, { opacity: 1 });
    gsap.from(num, {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(2)',
        scrollTrigger: {
            trigger: num,
            start: 'top 85%',
        },
    });
});

// ---- Testimonials Slider ----
const track = document.querySelector('.testimonials-track');
const prevBtn = document.querySelector('.testimonials-prev');
const nextBtn = document.querySelector('.testimonials-next');

if (track && prevBtn && nextBtn) {
    const cardWidth = 380 + 16; // card width + gap

    nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: cardWidth, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    });

    // Drag to scroll
    let isDown = false;
    let startX;
    let scrollLeft;

    track.addEventListener('mousedown', (e) => {
        isDown = true;
        track.classList.add('dragging');
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
    });

    track.addEventListener('mouseleave', () => {
        isDown = false;
        track.classList.remove('dragging');
    });

    track.addEventListener('mouseup', () => {
        isDown = false;
        track.classList.remove('dragging');
    });

    track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 1.5;
        track.scrollLeft = scrollLeft - walk;
    });
}

// Fade in testimonial cards
gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
    gsap.set(card, { opacity: 1 });
    gsap.from(card, {
        opacity: 0,
        x: 40,
        duration: 0.6,
        delay: i * 0.08,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.testimonials',
            start: 'top 75%',
        },
    });
});

// ---- Contact Section ----
animateIn('.contact-info', { x: -50, opacity: 0, duration: 0.8, ease: 'power3.out' }, '.contact');
animateIn('.contact-form-wrapper', { x: 50, opacity: 0, duration: 0.8, ease: 'power3.out' }, '.contact');
animateIn('.contact-item', { x: -20, opacity: 0, duration: 0.5, ease: 'power2.out' }, '.contact-details', 0.1);

// ---- Footer Reveal ----
animateIn('.footer-top > div', {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: 'power2.out',
}, '.footer', 0.1);

// ---- Magnetic Hover on Buttons ----
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, {
            x: x * 0.15,
            y: y * 0.15,
            duration: 0.3,
            ease: 'power2.out',
        });
    });

    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: 'elastic.out(1, 0.5)',
        });
    });
});

// ---- Parallax on About Images ----
gsap.to('.about-img-main', {
    yPercent: -8,
    ease: 'none',
    scrollTrigger: {
        trigger: '.about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
    },
});

gsap.to('.about-img-accent', {
    yPercent: 12,
    ease: 'none',
    scrollTrigger: {
        trigger: '.about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
    },
});

// ---- Gallery Image Parallax ----
document.querySelectorAll('.gallery-item img').forEach(img => {
    gsap.to(img, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
            trigger: img.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
        },
    });
});

// ---- Contact Form ----
const form = document.getElementById('contactForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    const subject = encodeURIComponent(`Quote Request - ${data.service}`);
    const body = encodeURIComponent(
        `Name: ${data.name}\n` +
        `Email: ${data.email}\n` +
        `Phone: ${data.phone}\n` +
        `Service: ${data.service}\n\n` +
        `Message:\n${data.message}`
    );

    window.location.href = `mailto:snscarpentry25@gmail.com?subject=${subject}&body=${body}`;

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Opening Email Client...';
    btn.style.background = '#27ae60';

    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 3000);
});
