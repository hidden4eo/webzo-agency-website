// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    initializeFeatherIcons();
    initializeHeader();
    initializeSmoothScroll();
    initializeScrollReveal();
    initializePortfolioFilter();
    initializeTestimonialsCarousel();
    initializeContactForm();
    initializeCTAForm();
    initializeNewsletterForm();
    initializeMobileMenu();
    initializeScrollToTop();
}

// Initialize Feather Icons
function initializeFeatherIcons() {
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
}

// Header Functionality
function initializeHeader() {
    const header = document.getElementById('header');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');

    // Header scroll effect
    window.addEventListener('scroll', function () {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function () {
            nav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            nav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Active nav link highlighting
    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink);
}

// Update Active Navigation Link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Smooth Scroll Navigation
function initializeSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Reveal Animation
function initializeScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const elementsToReveal = document.querySelectorAll('.animate-reveal');
    elementsToReveal.forEach(element => {
        observer.observe(element);
    });
}

// Portfolio Filter Functionality
function initializePortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            const filter = this.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter portfolio items
            portfolioItems.forEach(item => {
                const categories = item.getAttribute('data-category');

                if (filter === 'all' || categories.includes(filter)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Testimonials Carousel
function initializeTestimonialsCarousel() {
    const carousel = document.getElementById('testimonials-carousel');
    const testimonials = document.querySelectorAll('.testimonial-item');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    const dots = document.querySelectorAll('.dot');

    let currentSlide = 0;
    const totalSlides = testimonials.length;

    if (totalSlides === 0) return;

    // Show specific slide
    function showSlide(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.classList.remove('active');
            if (i === index) {
                testimonial.classList.add('active');
            }
        });

        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === index) {
                dot.classList.add('active');
            }
        });
    }

    // Next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', function () {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Auto-play carousel
    setInterval(nextSlide, 5000);
}

// Contact Form Functionality
function initializeContactForm() {
    const form = document.getElementById('contact-form');

    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        if (validateContactForm(data)) {
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.classList.add('loading');
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // ✅ Send form data to Formspree
            fetch(form.action, {
                method: form.method,
                body: formData,
                headers: { 'Accept': 'application/json' }
            })
                .then(response => {
                    if (response.ok) {
                        form.reset();
                        clearFormValidation(form);
                        showNotification("Message sent successfully! We'll get back to you soon.", 'success');
                    } else {
                        showNotification("Something went wrong. Please try again later.", 'error');
                    }
                })
                .catch(() => {
                    showNotification("Error sending form. Please try again.", 'error');
                })
                .finally(() => {
                    submitBtn.classList.remove('loading');
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                });
        }
    });


    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function () {
            validateField(this);
        });

        input.addEventListener('input', function () {
            clearFieldValidation(this);
        });
    });
}

// Validate Contact Form
function validateContactForm(data) {
    let isValid = true;
    const form = document.getElementById('contact-form');

    // Clear previous validation
    clearFormValidation(form);

    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        showFieldError('name', 'Name must be at least 2 characters long');
        isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }

    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        showFieldError('message', 'Message must be at least 10 characters long');
        isValid = false;
    }

    return isValid;
}

// Validate Single Field
function validateField(field) {
    const value = field.value.trim();
    const name = field.name;

    clearFieldValidation(field);

    switch (name) {
        case 'name':
            if (value.length < 2) {
                showFieldError(name, 'Name must be at least 2 characters long');
                return false;
            }
            break;

        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError(name, 'Please enter a valid email address');
                return false;
            }
            break;

        case 'message':
            if (value.length < 10) {
                showFieldError(name, 'Message must be at least 10 characters long');
                return false;
            }
            break;
    }

    showFieldSuccess(name);
    return true;
}

// Show Field Error
function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const formGroup = field.closest('.form-group');

    formGroup.classList.add('error');
    formGroup.classList.remove('success');

    // Remove existing error message
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Add new error message
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    formGroup.appendChild(errorElement);
}

// Show Field Success
function showFieldSuccess(fieldName) {
    const field = document.getElementById(fieldName);
    const formGroup = field.closest('.form-group');

    formGroup.classList.add('success');
    formGroup.classList.remove('error');

    // Remove error message
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// Clear Field Validation
function clearFieldValidation(field) {
    const formGroup = field.closest('.form-group');
    formGroup.classList.remove('error', 'success');

    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// Clear Form Validation
function clearFormValidation(form) {
    const formGroups = form.querySelectorAll('.form-group');
    formGroups.forEach(group => {
        group.classList.remove('error', 'success');
        const errorMessage = group.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    });
}

// CTA Form Functionality
function initializeCTAForm() {
    const ctaForm = document.getElementById('cta-form');
    const ctaSubmit = document.getElementById('cta-submit');
    const ctaEmail = document.getElementById('cta-email');
    const scheduleCall = document.getElementById('schedule-call');

    if (ctaForm && ctaSubmit && ctaEmail) {
        ctaForm.addEventListener('submit', function (e) {
            const email = ctaEmail.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!email) {
                e.preventDefault();
                ctaEmail.focus();
                showNotification('Please enter your email address', 'error');
                return;
            }

            if (!emailRegex.test(email)) {
                e.preventDefault();
                ctaEmail.focus();
                showNotification('Please enter a valid email address', 'error');
                return;
            }

            // If validation passes, show loading
            const originalText = ctaSubmit.textContent;
            ctaSubmit.textContent = 'Sending...';
            ctaSubmit.classList.add('loading');
            ctaSubmit.disabled = true;

            // Let form submit to Formspree (no e.preventDefault())
        });

        // Optional: Reset UI after form submission (fallback)
        ctaForm.addEventListener('submit', function () {
            setTimeout(() => {
                ctaSubmit.textContent = 'Get Proposal';
                ctaSubmit.classList.remove('loading');
                ctaSubmit.disabled = false;
            }, 3000);
        });

        // Handle Enter key press
        ctaEmail.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                ctaForm.requestSubmit(); // Submit the form properly
            }
        });
    }

    if (scheduleCall) {
        scheduleCall.addEventListener('click', function () {
            showNotification('Thank You Plz Wait', 'info');
        });
    }
}

// function initializeCTAForm() {
//     const ctaSubmit = document.getElementById('cta-submit');
//     const ctaEmail = document.getElementById('cta-email');
//     const scheduleCall = document.getElementById('schedule-call');

//     if (ctaSubmit && ctaEmail) {
//         ctaSubmit.addEventListener('click', function () {
//             const email = ctaEmail.value.trim();
//             const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//             if (!email) {
//                 ctaEmail.focus();
//                 showNotification('Please enter your email address', 'error');
//                 return;
//             }

//             if (!emailRegex.test(email)) {
//                 ctaEmail.focus();
//                 showNotification('Please enter a valid email address', 'error');
//                 return;
//             }

//             // Show loading state
//             const originalText = ctaSubmit.textContent;
//             ctaSubmit.classList.add('loading');
//             ctaSubmit.textContent = 'Sending...';
//             ctaSubmit.disabled = true;

//             // Simulate form submission
//             setTimeout(() => {
//                 ctaEmail.value = '';
//                 ctaSubmit.classList.remove('loading');
//                 ctaSubmit.textContent = originalText;
//                 ctaSubmit.disabled = false;

//                 showNotification('Thank you! We\'ll send you a proposal soon.', 'success');
//             }, 2000);
//         });

//         // Submit on Enter key
//         ctaEmail.addEventListener('keypress', function (e) {
//             if (e.key === 'Enter') {
//                 ctaSubmit.click();
//             }
//         });
//     }

//     if (scheduleCall) {
//         scheduleCall.addEventListener('click', function () {
//             showNotification('Call scheduling feature coming soon!', 'info');
//         });
//     }
// }

// Newsletter Form Functionality

function initializeNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const submitBtn = document.getElementById('newsletter-submit');

    if (!form || !emailInput || !submitBtn) return;

    form.addEventListener('submit', function (e) {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            e.preventDefault();
            emailInput.focus();
            showNotification('Please enter your email address', 'error');
            return;
        }

        if (!emailRegex.test(email)) {
            e.preventDefault();
            emailInput.focus();
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Optional: Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
    });
}


// Mobile Menu Functionality
function initializeMobileMenu() {
    // Close mobile menu when clicking outside
    document.addEventListener('click', function (e) {
        const nav = document.getElementById('nav');
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');

        if (nav && nav.classList.contains('active') &&
            !nav.contains(e.target) &&
            !mobileMenuToggle.contains(e.target)) {
            nav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu on escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            const nav = document.getElementById('nav');
            const mobileMenuToggle = document.getElementById('mobile-menu-toggle');

            if (nav && nav.classList.contains('active')) {
                nav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
}

// Scroll to Top Functionality
function initializeScrollToTop() {
    // Create scroll to top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i data-feather="arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');

    // Add styles
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--color-primary);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        box-shadow: var(--shadow-medium);
        transition: var(--transition-fast);
        z-index: 1000;
    `;

    document.body.appendChild(scrollTopBtn);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function () {
        if (window.scrollY > 500) {
            scrollTopBtn.style.display = 'flex';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });

    // Scroll to top functionality
    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Initialize feather icon for the button
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 2000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 350px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    `;

    // Set background color based on type
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        info: '#3498db',
        warning: '#f39c12'
    };

    notification.style.background = colors[type] || colors.info;

    // Add to DOM
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 4000);
}

// Utility Functions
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

function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Performance optimizations
const debouncedScrollHandler = debounce(updateActiveNavLink, 100);
const throttledScrollHandler = throttle(function () {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}, 100);

// Replace scroll event listeners with optimized versions
window.removeEventListener('scroll', updateActiveNavLink);
window.addEventListener('scroll', debouncedScrollHandler);

// Error handling
window.addEventListener('error', function (e) {
    console.error('JavaScript error:', e.error);
});

// Loading state management
window.addEventListener('load', function () {
    // Remove any loading states
    document.body.classList.remove('loading');

    // Initialize animations after load
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.animate-fade-up');
        heroElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = '1';
            }, index * 200);
        });
    }, 500);
});


function goToForm() {
    const formSection = document.getElementById('contact-form');
    const firstInput = document.getElementById('first-input');

    // Scroll to the form
    formSection.scrollIntoView({ behavior: 'smooth' });

    // Focus after scroll (give it a slight delay)
    setTimeout(() => {
        firstInput.focus();
    }, 450);
}

const modal = document.getElementById('portfolio-modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');
const swiperWrapper = document.getElementById('swiper-wrapper');

let swiper; // Will hold swiper instance

const portfolioData = {
    web: {
        title: "Web Projects",
        description: "Modern responsive websites crafted with clean design.",
        images: [
            "images/web1-min.jpg",
            "images/web2-min.jpg",
            "images/web3-min.jpg",
            "images/web4-min.jpg",
            "images/web5-min.jpg",
            "images/web6-min.jpg",

        ]
    },
    app: {
        title: "App Projects",
        description: "Intuitive mobile app interfaces for iOS and Android.",
        images: [
            "images/app1.jpg",
            "images/app image 1.jpg",
            "images/app image 2.jpg",
            "images/app image 3.jpg",
            "images/app image 5.jpg",
            "images/app6.jpg",
        ]
    },
    design: {
        title: "UI/UX Projects",
        description: "Creative UI/UX design solutions that wow users.",
        images: [
            "images/ui.ux1-min.jpg",
            "images/ui.ux2-min.jpg",
            "images/ui.ux3-min.jpg",
            "images/ui.ux4-min.jpg",
            "images/ui.ux5-min.jpg",
            "images/ui.ux6-min.jpg"
        ]
    },
    ecommerce: {
        title: "E-commerce Projects",
        description: "Efficient and visually appealing online stores.",
        images: [
            "images/ecommerce1-min.jpg",
            "images/ecommerce2-min.jpg",
            "images/ecommerce3-min.jpg",
            "images/ecommerce4-min.jpg",
            "images/ecommerce5-min.jpg",
            "images/ecommerce6-min.jpg"
        ]
    }
};
//    Modal window
function openModal(category) {
    const data = portfolioData[category];
    if (!data) return;

    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;

    // Build Swiper slides
    swiperWrapper.innerHTML = "";
    data.images.forEach(src => {
        const slide = document.createElement("div");
        slide.className = "swiper-slide";
        slide.innerHTML = `<img src="${src}" class="modal-image">`;
        swiperWrapper.appendChild(slide);
    });

    modal.style.display = "flex";

    // Init Swiper
    if (swiper) swiper.destroy(true, true);
    swiper = new Swiper(".mySwiper", {
        loop: false,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev"
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true
        }
    });
}

function closeModal() {
    modal.style.display = "none";
}

// Close when clicking outside modal
modal.addEventListener('click', function (e) {
    if (e.target === modal) {
        closeModal();
    }
});

// Hook up your existing filter buttons

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-filter");
        if (portfolioData[cat]) openModal(cat);
    });
});


//   modal for learnmore buttons

document.querySelectorAll('.service-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const modalId = this.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        if (modal) modal.style.display = 'block';
    });
});

// Close modal
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', function () {
        const modalId = this.getAttribute('data-close');
        const modal = document.getElementById(modalId);
        if (modal) modal.style.display = 'none';
    });
});

// Close modal when clicking outside content
window.addEventListener('click', function (e) {
    if (e.target.classList.contains('service-modal')) {
        e.target.style.display = 'none';
    }
});


const openPrivacyModal = document.getElementById('openPrivacyModal');
const closePrivacyModal = document.getElementById('closePrivacyModal');
const privacyModal = document.getElementById('privacyModal');

openPrivacyModal.addEventListener('click', () => {
    privacyModal.style.display = 'block';
});

closePrivacyModal.addEventListener('click', () => {
    privacyModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === privacyModal) {
        privacyModal.style.display = 'none';
    }
});


const openTermsModal = document.getElementById('openTermsModal');
const closeTermsModal = document.getElementById('closeTermsModal');
const termsModal = document.getElementById('termsModal');

openTermsModal.addEventListener('click', () => {
    termsModal.style.display = 'block';
});

closeTermsModal.addEventListener('click', () => {
    termsModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === termsModal) {
        termsModal.style.display = 'none';
    }
});

