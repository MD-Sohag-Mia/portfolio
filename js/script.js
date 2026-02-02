// Portfolio Website - JavaScript Functionality
// Author: Mehedi Hasan Rabbi

// ===================================
// 1. Mobile Navigation Toggle
// ===================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', 
        menuToggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'
    );
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });
});

// ===================================
// 2. Smooth Scroll Navigation
// ===================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // Account for navbar height
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update active nav item on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===================================
// 3. Navbar Scroll Behavior
// ===================================
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

function handleNavbarScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add scrolled class when scrolling down
    if (scrollTop > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
}

// ===================================
// 4. Scroll Animations with Intersection Observer
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.stat-card, .platform-card, .project-card, .achievement-item, .skill-category, .contact-item');
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        fadeInObserver.observe(el);
    });
});

// ===================================
// 5. Animated Counters
// ===================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Animate counters when they come into view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.stat-number, .counter, .total-counter');
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
});

// ===================================
// 6. Skill Bar Animations
// ===================================
const skillBarObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const progress = entry.target.getAttribute('data-progress');
            entry.target.style.width = progress + '%';
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        skillBarObserver.observe(bar);
    });
    
    // Animate proficiency bar in favorite language section
    const proficiencyFill = document.querySelector('.proficiency-fill');
    if (proficiencyFill) {
        const proficiencyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    entry.target.classList.add('animated');
                    const proficiency = entry.target.getAttribute('data-proficiency');
                    entry.target.style.width = proficiency + '%';
                }
            });
        }, { threshold: 0.5 });
        
        proficiencyObserver.observe(proficiencyFill);
    }
});

// ===================================
// 7. Back to Top Button
// ===================================
const backToTop = document.getElementById('backToTop');

function handleBackToTopButton() {
    if (window.scrollY > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
}

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// 8. Contact Form Handling
// ===================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Create mailto link
        const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoLink = `mailto:mehedihasanrabbi.pstu@gmail.com?subject=${subject}&body=${body}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Reset form
        contactForm.reset();
    });
}

// ===================================
// 9. Lazy Loading Images
// ===================================
if ('loading' in HTMLImageElement.prototype) {
    // Browser supports lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===================================
// 10. Debounce Utility Function
// ===================================
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===================================
// Event Listeners with Debouncing
// ===================================
window.addEventListener('scroll', debounce(() => {
    handleNavbarScroll();
    updateActiveNavLink();
    handleBackToTopButton();
}, 10), { passive: true });

// ===================================
// Smooth Scroll for All Hash Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===================================
// Initialize on Page Load
// ===================================
window.addEventListener('DOMContentLoaded', () => {
    // Initial check for navbar scroll state
    handleNavbarScroll();
    updateActiveNavLink();
    handleBackToTopButton();
    
    // Add loaded class to body for CSS animations
    document.body.classList.add('loaded');
    
    // Set current year in footer if needed
    const currentYearElements = document.querySelectorAll('.current-year');
    currentYearElements.forEach(el => {
        el.textContent = new Date().getFullYear();
    });
    
    console.log('Portfolio website loaded successfully! ✨');
    console.log('Created by Mehedi Hasan Rabbi');
});

// ===================================
// Performance Optimization
// ===================================
// Use passive event listeners for better scroll performance
const passiveSupported = (() => {
    let passive = false;
    try {
        const options = {
            get passive() {
                passive = true;
                return false;
            }
        };
        window.addEventListener('test', null, options);
        window.removeEventListener('test', null, options);
    } catch (err) {
        passive = false;
    }
    return passive;
})();

// ===================================
// Handle External Links
// ===================================
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    // Ensure external links have proper security attributes
    if (!link.hasAttribute('rel')) {
        link.setAttribute('rel', 'noopener noreferrer');
    }
});

// ===================================
// Keyboard Navigation Enhancement
// ===================================
document.addEventListener('keydown', (e) => {
    // Close mobile menu on Escape key
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
});

// ===================================
// Enhanced Focus Indicators
// ===================================
// Add visible focus indicator for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ===================================
// Preload Critical Resources
// ===================================
function preloadImage(url) {
    const img = new Image();
    img.src = url;
}

// Preload hero image and other critical images
window.addEventListener('load', () => {
    // Add any images you want to preload here
    // preloadImage('images/profile.jpg');
});

// ===================================
// Error Handling for Images
// ===================================
document.querySelectorAll('img').forEach(img => {
    if (!img.hasAttribute('onerror')) {
        img.addEventListener('error', function() {
            console.warn('Failed to load image:', this.src);
            // You can set a fallback image here if needed
        });
    }
});

// ===================================
// Analytics Event Tracking (Optional)
// ===================================
function trackEvent(category, action, label) {
    // Add your analytics tracking code here
    // Example: gtag('event', action, { 'event_category': category, 'event_label': label });
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
}

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const btnText = this.textContent.trim();
        trackEvent('Button', 'Click', btnText);
    });
});

// Track social link clicks
document.querySelectorAll('.social-icons a').forEach(link => {
    link.addEventListener('click', function() {
        const platform = this.getAttribute('aria-label') || 'Social Link';
        trackEvent('Social', 'Click', platform);
    });
});

// ===================================
// Console Art (Fun Easter Egg)
// ===================================
console.log('%c' + `
╔═══════════════════════════════════════════════════╗
║                                                   ║
║     Welcome to Mehedi Hasan Rabbi's Portfolio    ║
║                                                   ║
║     Competitive Programmer | Software Developer  ║
║                                                   ║
║     Looking for opportunities? Let's connect!    ║
║     Email: mehedihasanrabbi.pstu@gmail.com       ║
║                                                   ║
╚═══════════════════════════════════════════════════╝
`, 'color: #0066ff; font-weight: bold; font-size: 12px; font-family: monospace;');

console.log('%cInterested in the code? Check out the repository on GitHub!', 'color: #60a5fa; font-size: 14px;');
console.log('%chttps://github.com/mehedi-hasan-rabbi', 'color: #dc2626; font-size: 14px; font-weight: bold;');
