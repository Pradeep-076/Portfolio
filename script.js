// ===========================
// NAVBAR FUNCTIONALITY
// ===========================

/**
 * Toggle mobile navigation menu
 * Shows/hides the nav menu and toggles hamburger icon animation
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu on hamburger click
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar-container')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/**
 * Handle navbar scroll effect
 * Adds 'scrolled' class when page is scrolled
 */
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/**
 * Highlight active nav link based on scroll position
 */
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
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
    });
}

// ===========================
// SMOOTH SCROLLING
// ===========================

/**
 * Enable smooth scrolling for all anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const navHeight = document.querySelector('.navbar').clientHeight;
                const targetOffset = targetElement.offsetTop - navHeight;

                window.scrollTo({
                    top: targetOffset,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===========================
// SCROLL TO TOP BUTTON
// ===========================

/**
 * Show/hide scroll to top button based on scroll position
 */
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===========================
// SCROLL REVEAL ANIMATIONS
// ===========================

/**
 * Initialize Intersection Observer for scroll reveal animations
 * Adds animation when elements come into viewport
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.section-title, .hero-content, .about-content, .skills-grid, ' +
        '.projects-grid, .education-timeline, .contact-content'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-reveal', 'active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    revealElements.forEach(element => {
        // Add initial styles
        element.classList.add('scroll-reveal');
        observer.observe(element);
    });
}

// ===========================
// FORM VALIDATION
// ===========================

/**
 * Validate email format
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid email format
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate name field
 * @param {string} name - Name to validate
 * @returns {boolean} - True if name is valid
 */
function validateName(name) {
    return name.trim().length >= 2;
}

/**
 * Validate message field
 * @param {string} message - Message to validate
 * @returns {boolean} - True if message is valid
 */
function validateMessage(message) {
    return message.trim().length >= 10;
}

/**
 * Show error message for a form field
 * @param {HTMLElement} field - Form field element
 * @param {string} message - Error message to display
 */
function showFieldError(field, errorElementId, message) {
    field.classList.add('error');
    const errorElement = document.getElementById(errorElementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Clear error message for a form field
 * @param {HTMLElement} field - Form field element
 * @param {string} errorElementId - ID of error message element
 */
function clearFieldError(field, errorElementId) {
    field.classList.remove('error');
    const errorElement = document.getElementById(errorElementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}

/**
 * Initialize contact form validation
 */
function initFormValidation() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    const nameField = document.getElementById('name');
    const emailField = document.getElementById('email');
    const subjectField = document.getElementById('subject');
    const messageField = document.getElementById('message');
    const formNote = document.getElementById('formNote');

    // Real-time validation on input
    nameField.addEventListener('blur', () => {
        if (!validateName(nameField.value)) {
            showFieldError(nameField, 'nameError', 'Please enter a valid name (at least 2 characters)');
        } else {
            clearFieldError(nameField, 'nameError');
        }
    });

    emailField.addEventListener('blur', () => {
        if (!validateEmail(emailField.value)) {
            showFieldError(emailField, 'emailError', 'Please enter a valid email address');
        } else {
            clearFieldError(emailField, 'emailError');
        }
    });

    subjectField.addEventListener('blur', () => {
        if (subjectField.value.trim().length === 0) {
            showFieldError(subjectField, 'subjectError', 'Subject is required');
        } else {
            clearFieldError(subjectField, 'subjectError');
        }
    });

    messageField.addEventListener('blur', () => {
        if (!validateMessage(messageField.value)) {
            showFieldError(messageField, 'messageError', 'Message must be at least 10 characters long');
        } else {
            clearFieldError(messageField, 'messageError');
        }
    });

    // Form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Clear previous messages
        formNote.classList.remove('show');
        formNote.textContent = '';

        // Validate all fields
        let isValid = true;

        if (!validateName(nameField.value)) {
            showFieldError(nameField, 'nameError', 'Please enter a valid name (at least 2 characters)');
            isValid = false;
        } else {
            clearFieldError(nameField, 'nameError');
        }

        if (!validateEmail(emailField.value)) {
            showFieldError(emailField, 'emailError', 'Please enter a valid email address');
            isValid = false;
        } else {
            clearFieldError(emailField, 'emailError');
        }

        if (subjectField.value.trim().length === 0) {
            showFieldError(subjectField, 'subjectError', 'Subject is required');
            isValid = false;
        } else {
            clearFieldError(subjectField, 'subjectError');
        }

        if (!validateMessage(messageField.value)) {
            showFieldError(messageField, 'messageError', 'Message must be at least 10 characters long');
            isValid = false;
        } else {
            clearFieldError(messageField, 'messageError');
        }

        // If form is valid, show success message
        if (isValid) {
            formNote.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
            formNote.classList.add('show');

            // Reset form
            contactForm.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                formNote.classList.remove('show');
            }, 5000);
        }
    });

    // Clear error on input
    [nameField, emailField, subjectField, messageField].forEach(field => {
        field.addEventListener('input', () => {
            if (field.classList.contains('error')) {
                const errorId = field.id + 'Error';
                clearFieldError(field, errorId);
            }
        });
    });
}

// ===========================
// TYPING ANIMATION
// ===========================

/**
 * Create typing animation effect for hero title
 */
function initTypingAnimation() {
    const nameTyping = document.querySelector('.name-typing');
    if (!nameTyping) return;

    const text = nameTyping.textContent;
    nameTyping.textContent = '';
    nameTyping.style.minWidth = 'auto';

    let charIndex = 0;
    const typingSpeed = 100; // milliseconds per character

    function typeCharacter() {
        if (charIndex < text.length) {
            nameTyping.textContent += text[charIndex];
            charIndex++;
            setTimeout(typeCharacter, typingSpeed);
        }
    }

    // Start typing animation when page loads
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', typeCharacter);
    } else {
        typeCharacter();
    }
}

// ===========================
// SKILL CARDS ANIMATION
// ===========================

/**
 * Add staggered animation to skill cards
 */
function initSkillCardsAnimation() {
    const skillCards = document.querySelectorAll('.skill-card');

    skillCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.6s ease forwards';
        card.style.opacity = '0';
    });
}

// ===========================
// PROJECT CARDS ANIMATION
// ===========================

/**
 * Add staggered animation to project cards
 */
function initProjectCardsAnimation() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.style.animation = 'fadeInUp 0.6s ease forwards';
        card.style.opacity = '0';
    });
}

// ===========================
// INITIALIZE ALL FUNCTIONS
// ===========================

/**
 * Initialize all functionality when DOM is loaded
 */
function init() {
    // Navbar functionality
    initMobileMenu();
    handleNavbarScroll();
    updateActiveNavLink();

    // Smooth scrolling
    initSmoothScroll();

    // Scroll to top button
    initScrollToTop();

    // Scroll reveal animations
    initScrollReveal();

    // Form validation
    initFormValidation();

    // Typing animation
    initTypingAnimation();

    // Card animations
    initSkillCardsAnimation();
    initProjectCardsAnimation();

    // Accessibility: Set initial scroll reveal state
    document.querySelectorAll('.scroll-reveal').forEach(element => {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    });
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================

/**
 * Debounce function to limit event handler calls
 * Useful for scroll and resize events
 * @param {Function} func - Function to debounce
 * @param {number} wait - Time to wait in milliseconds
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

// Optimize scroll event handling
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (!scrollTimeout) {
        window.requestAnimationFrame(() => {
            // Scroll event optimized with RAF
            scrollTimeout = null;
        });
    }
}, { passive: true });

// ===========================
// USEFUL UTILITY FUNCTIONS
// ===========================

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @returns {boolean} - True if element is visible
 */
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Animate scroll to element
 * @param {string} elementId - ID of element to scroll to
 * @param {number} offset - Offset from top in pixels
 */
function scrollToElement(elementId, offset = 0) {
    const element = document.getElementById(elementId);
    if (element) {
        const targetOffset = element.offsetTop - offset;
        window.scrollTo({
            top: targetOffset,
            behavior: 'smooth'
        });
    }
}

/**
 * Add event listener with automatic cleanup on unload
 * @param {string} event - Event name
 * @param {Function} handler - Event handler
 */
function addAutoCleanupListener(event, handler) {
    window.addEventListener(event, handler, { passive: true });
    
    window.addEventListener('beforeunload', () => {
        window.removeEventListener(event, handler);
    });
}

// ===========================
// CONSOLE GREETING
// ===========================

// Fun message in console
console.log(
    '%cHey there! 👋',
    'font-size: 20px; font-weight: bold; color: #00d9ff;'
);
console.log(
    '%cThanks for checking out my portfolio source code! 🚀',
    'font-size: 14px; color: #00d9ff;'
);
console.log(
    '%cFeel free to explore, and don\'t hesitate to reach out! 💌',
    'font-size: 12px; color: #b0b5c4;'
);
