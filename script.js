/**
 * VSOLAR - Clean JavaScript
 * Well-organized and commented code for easy understanding
 */

// ============================================
// WAIT FOR DOM TO BE READY
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functionality
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initNewsletterForm();
    
});

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
/**
 * Adds background to navbar when user scrolls down
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    if (!navbar) return;
    
    // Listen for scroll events
    window.addEventListener('scroll', function() {
        // Add 'scrolled' class when scroll position > 50px
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// MOBILE MENU TOGGLE
// ============================================
/**
 * Handles mobile menu open/close functionality
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (!menuToggle || !navLinks) return;
    
    // Toggle menu when button is clicked
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation(); // Prevent event from bubbling up
        navLinks.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        // Check if click is outside nav links and menu toggle
        if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            navLinks.classList.remove('active');
        }
    });
}

// ============================================
// SMOOTH SCROLL NAVIGATION
// ============================================
/**
 * Enables smooth scrolling for anchor links
 * Accounts for fixed navbar height
 */
function initSmoothScroll() {
    // Select all anchor links that start with #
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target section ID
            const targetId = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Get navbar height for offset
                const navbar = document.getElementById('navbar');
                const navHeight = navbar ? navbar.offsetHeight : 0;
                
                // Calculate target position
                const targetPosition = targetElement.getBoundingClientRect().top + 
                                      window.pageYOffset - navHeight;
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
/**
 * Animates elements when they come into viewport
 * Uses Intersection Observer API
 */
function initScrollAnimations() {
    // Elements to animate
    const animatedElements = document.querySelectorAll('.feature-card, .savings-container');
    
    // Options for observer
    const observerOptions = {
        threshold: 0.1,      // Trigger when 10% visible
        rootMargin: '0px 0px -50px 0px'
    };
    
    // Create intersection observer
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                // Add visible class for animation
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Set initial styles and observe each element
    animatedElements.forEach(function(el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// NEWSLETTER FORM
// ============================================
/**
 * Handles newsletter form submission
 */
function initNewsletterForm() {
    const form = document.querySelector('.subscribe-form');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get email input
        const emailInput = form.querySelector('input[type="email"]');
        const email = emailInput ? emailInput.value : '';
        
        // Simple validation
        if (email && email.includes('@')) {
            // Show success message
            alert('Thank you for subscribing! We will send updates to: ' + email);
            
            // Reset form
            form.reset();
        } else {
            // Show error message
            alert('Please enter a valid email address.');
        }
    });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function - limits how often a function can fire
 * @param {Function} func - Function to debounce
 * @param {number} wait - Milliseconds to wait
 * @returns {Function} - Debounced function
 */
function debounce(func, wait) {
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

/**
 * Throttle function - ensures function runs at most once per period
 * @param {Function} func - Function to throttle
 * @param {number} limit - Milliseconds limit
 * @returns {Function} - Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// OPTIONAL: CAROUSEL FUNCTIONALITY
// ============================================
/**
 * Simple carousel/slider functionality
 * Can be expanded for full image carousel
 */
const Carousel = {
    currentSlide: 0,
    slides: [],
    
    init: function(slideSelector) {
        this.slides = document.querySelectorAll(slideSelector);
        this.showSlide(0);
    },
    
    showSlide: function(index) {
        this.slides.forEach((slide, i) => {
            slide.style.display = i === index ? 'block' : 'none';
        });
        this.currentSlide = index;
    },
    
    next: function() {
        const next = (this.currentSlide + 1) % this.slides.length;
        this.showSlide(next);
    },
    
    prev: function() {
        const prev = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.showSlide(prev);
    }
};

// ============================================
// OPTIONAL: LAZY LOADING IMAGES
// ============================================
/**
 * Lazy loads images for better performance
 */
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// Export functions for testing (if using modules)
// module.exports = { initNavbar, initMobileMenu, initSmoothScroll };
