// ==================== Navigation Toggle ====================
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }
});

// ==================== Smooth Scrolling ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== Contact Form Validation ====================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form elements
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const feedback = document.getElementById('form-feedback');
        
        // Clear previous error messages
        document.querySelectorAll('.error-message').forEach(msg => {
            msg.textContent = '';
        });
        
        // Remove error classes from inputs
        [name, email, message].forEach(input => {
            if (input) {
                input.style.borderColor = '';
            }
        });
        
        let isValid = true;
        
        // Validate name
        if (!name.value.trim()) {
            showError('name', 'Name is required');
            isValid = false;
        } else if (name.value.trim().length < 2) {
            showError('name', 'Name must be at least 2 characters');
            isValid = false;
        }
        
        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError('email', 'Email is required');
            isValid = false;
        } else if (!emailPattern.test(email.value)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate message
        if (!message.value.trim()) {
            showError('message', 'Message is required');
            isValid = false;
        } else if (message.value.trim().length < 10) {
            showError('message', 'Message must be at least 10 characters');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate form submission
            feedback.className = 'form-feedback success';
            feedback.textContent = 'Thank you! Your message has been sent successfully.';
            
            // Reset form
            contactForm.reset();
            
            // Clear feedback after 5 seconds
            setTimeout(() => {
                feedback.textContent = '';
                feedback.className = 'form-feedback';
            }, 5000);
        } else {
            feedback.className = 'form-feedback error';
            feedback.textContent = 'Please fix the errors above and try again.';
        }
    });
    
    // Real-time validation
    const validateInput = (inputId, validationFn, errorMsgId, errorMessage) => {
        const input = document.getElementById(inputId);
        const errorMsg = document.getElementById(errorMsgId);
        
        if (input && errorMsg) {
            input.addEventListener('blur', function() {
                if (!validationFn(this.value)) {
                    showError(inputId, errorMessage);
                } else {
                    clearError(inputId);
                }
            });
            
            input.addEventListener('input', function() {
                if (validationFn(this.value)) {
                    clearError(inputId);
                }
            });
        }
    };
    
    // Setup real-time validation for email
    if (document.getElementById('email')) {
        document.getElementById('email').addEventListener('blur', function() {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (this.value && !emailPattern.test(this.value)) {
                showError('email', 'Please enter a valid email address');
            } else if (this.value) {
                clearError('email');
            }
        });
    }
}

function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorMsg = document.getElementById(`${fieldId}-error`);
    
    if (input && errorMsg) {
        errorMsg.textContent = message;
        input.style.borderColor = 'red';
    }
}

function clearError(fieldId) {
    const input = document.getElementById(fieldId);
    const errorMsg = document.getElementById(`${fieldId}-error`);
    
    if (input && errorMsg) {
        errorMsg.textContent = '';
        input.style.borderColor = '';
    }
}

// ==================== Intersection Observer for Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to project cards, feature cards, and timeline items
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.project-card, .feature-card, .timeline-item, .skill-item, .interest-item'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==================== Keyboard Navigation Enhancement ====================
document.addEventListener('DOMContentLoaded', () => {
    // Make sure all interactive elements are keyboard accessible
    const interactiveElements = document.querySelectorAll('a, button, input, textarea');
    
    interactiveElements.forEach(element => {
        // Add tabindex if not present
        if (!element.hasAttribute('tabindex') && element.tagName !== 'INPUT' && element.tagName !== 'TEXTAREA') {
            element.setAttribute('tabindex', '0');
        }
        
        // Add keyboard event listeners for buttons and links
        element.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                element.click();
            }
        });
    });
});

// ==================== Scroll to Top Functionality ====================
window.addEventListener('scroll', () => {
    const scrollButton = document.getElementById('scroll-to-top');
    if (scrollButton) {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'flex';
        } else {
            scrollButton.style.display = 'none';
        }
    }
});

// ==================== Active Link Highlighting ====================
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
});

// ==================== Print Functionality ====================
window.addEventListener('beforeprint', () => {
    // Show mobile menu when printing
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.add('active');
    }
});

// ==================== Lazy Loading for Images (if any are added later) ====================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
}

// ==================== Console Welcome Message ====================
console.log('%cWelcome to my Portfolio! 🚀', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cCheck out my skills and projects.', 'color: #764ba2; font-size: 14px;');

