// Main JavaScript for Nauvoo Website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initSmoothScrolling();
    initAnimations();
    initForms();
    initLanguageToggle();
    initMerchFilter();
    initMediaTabs();
    initPhotoGallery();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navbar = document.querySelector('.navbar');

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Intersection Observer for animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.about-card, .show-card, .merch-item, .blog-post, .quick-link-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Form handling
function initForms() {
    const contactForm = document.querySelector('.contact-form form');
    const newsletterForm = document.querySelector('.newsletter-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactFormSubmission(this);
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleNewsletterSubmission(this);
        });
    }
}

// Newsletter functionality
function handleNewsletterSubmission(form) {
    const emailInput = form.querySelector('input[type="email"]');
    const submitButton = form.querySelector('button[type="submit"]');
    const email = emailInput.value.trim();
    
    // Validate email
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address.', 'error');
        emailInput.focus();
        return;
    }

    // Show loading state
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Subscribing...';
    submitButton.disabled = true;

    // Store email in localStorage (for demo purposes)
    // In production, you would send this to your backend
    const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
    
    if (subscribers.includes(email)) {
        showNotification('You are already subscribed to our newsletter!', 'info');
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        return;
    }

    // Add to subscribers list
    subscribers.push(email);
    localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));

    // Send to backend (uncomment to use actual backend integration)
    // sendNewsletterToBackend(email, form, submitButton, originalText);
    
    // For demo purposes - simulate API call
    setTimeout(() => {
        showNotification('Successfully subscribed to our newsletter!', 'success');
        form.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Track subscription (optional - for analytics)
        trackNewsletterSubscription(email);
    }, 1500);
}

// Contact form functionality
function handleContactFormSubmission(form) {
    const formData = new FormData(form);
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;

    // Validate required fields
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.style.borderColor = '#ff6b35';
            field.addEventListener('input', function() {
                this.style.borderColor = '#333';
            }, { once: true });
        }
    });

    if (!isValid) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }

    // Show loading state
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    // Simulate form submission (replace with actual form handling)
    setTimeout(() => {
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        form.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 2000);
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Newsletter analytics tracking
function trackNewsletterSubscription(email) {
    // You can integrate with Google Analytics, Facebook Pixel, etc.
    if (typeof gtag !== 'undefined') {
        gtag('event', 'newsletter_signup', {
            'event_category': 'engagement',
            'event_label': email
        });
    }
    
    // Log to console for debugging
    console.log('Newsletter subscription:', email);
}

// Newsletter management functions
function getNewsletterSubscribers() {
    return JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
}

function removeNewsletterSubscriber(email) {
    const subscribers = getNewsletterSubscribers();
    const filteredSubscribers = subscribers.filter(sub => sub !== email);
    localStorage.setItem('newsletterSubscribers', JSON.stringify(filteredSubscribers));
}

function exportNewsletterSubscribers() {
    const subscribers = getNewsletterSubscribers();
    const csvContent = 'data:text/csv;charset=utf-8,' + 
        'Email\n' + 
        subscribers.join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'newsletter_subscribers.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Backend integration function
async function sendNewsletterToBackend(email, form, submitButton, originalText) {
    try {
        const response = await fetch('newsletter-handler.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: email })
        });

        const data = await response.json();

        if (response.ok) {
            showNotification(data.message || 'Successfully subscribed to our newsletter!', 'success');
            form.reset();
            
            // Track subscription
            trackNewsletterSubscription(email);
        } else {
            showNotification(data.error || 'Failed to subscribe. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Newsletter subscription error:', error);
        showNotification('Network error. Please check your connection and try again.', 'error');
    } finally {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
}

// Alternative: Integration with popular email services
async function sendNewsletterToService(email, service = 'mailchimp') {
    const apiKeys = {
        mailchimp: 'your_mailchimp_api_key',
        sendgrid: 'your_sendgrid_api_key',
        mailgun: 'your_mailgun_api_key'
    };

    const apiKey = apiKeys[service];
    if (!apiKey) {
        console.error('API key not configured for', service);
        return false;
    }

    try {
        let response;
        
        switch(service) {
            case 'mailchimp':
                response = await fetch(`https://us1.api.mailchimp.com/3.0/lists/your_list_id/members`, {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${apiKey}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email_address: email,
                        status: 'subscribed'
                    })
                });
                break;
                
            case 'sendgrid':
                response = await fetch('https://api.sendgrid.com/v3/contactdb/recipients', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${apiKey}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify([{ email: email }])
                });
                break;
        }

        return response.ok;
    } catch (error) {
        console.error('Service integration error:', error);
        return false;
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Set background color based on type
    let bgColor, icon;
    switch(type) {
        case 'success':
            bgColor = '#4CAF50';
            icon = '✓';
            break;
        case 'error':
            bgColor = '#f44336';
            icon = '✕';
            break;
        case 'warning':
            bgColor = '#ff9800';
            icon = '⚠';
            break;
        default:
            bgColor = '#ff6b35';
            icon = 'ℹ';
    }
    
    notification.innerHTML = `
        <span class="notification-icon">${icon}</span>
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 350px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 10px;
        font-family: 'Inter', sans-serif;
    `;

    // Style notification elements
    const iconEl = notification.querySelector('.notification-icon');
    iconEl.style.cssText = `
        font-weight: bold;
        font-size: 16px;
        flex-shrink: 0;
    `;

    const messageEl = notification.querySelector('.notification-message');
    messageEl.style.cssText = `
        flex: 1;
        line-height: 1.4;
    `;

    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        margin-left: 10px;
        opacity: 0.8;
        transition: opacity 0.2s ease;
    `;

    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.opacity = '1';
    });

    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.opacity = '0.8';
    });

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Close functionality
    function closeNotification() {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }

    closeBtn.addEventListener('click', closeNotification);

    // Auto remove after 5 seconds
    const autoRemove = setTimeout(closeNotification, 5000);

    // Pause auto-remove on hover
    notification.addEventListener('mouseenter', () => {
        clearTimeout(autoRemove);
    });

    notification.addEventListener('mouseleave', () => {
        setTimeout(closeNotification, 5000);
    });
}

// Language toggle functionality
function initLanguageToggle() {
    let currentLanguage = 'en';
    
    window.toggleLanguage = function() {
        currentLanguage = currentLanguage === 'en' ? 'es' : 'en';
        updateLanguage();
    }
    
    function updateLanguage() {
        const elements = document.querySelectorAll('[data-en]');
        
        elements.forEach(element => {
            const enText = element.getAttribute('data-en');
            const esText = element.getAttribute('data-es');
            
            if (currentLanguage === 'en') {
                element.textContent = enText;
            } else {
                element.textContent = esText;
            }
        });
        
        // Update placeholders
        const inputs = document.querySelectorAll('input[placeholder*="/"]');
        inputs.forEach(input => {
            const placeholder = input.getAttribute('placeholder');
            if (placeholder && placeholder.includes('/')) {
                const parts = placeholder.split(' / ');
                input.placeholder = currentLanguage === 'en' ? parts[0] : parts[1];
            }
        });
    }
}

// Merchandise filtering
function initMerchFilter() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const merchItems = document.querySelectorAll('.merch-item');

    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const category = this.getAttribute('data-category');

            merchItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Media tabs functionality
function initMediaTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Show corresponding content
            const tabId = this.getAttribute('data-tab');
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Photo gallery functionality
function initPhotoGallery() {
    const photoItems = document.querySelectorAll('.photo-item');
    
    photoItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                openLightbox(img.src, img.alt);
            }
        });
    });
}

function openLightbox(src, alt) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <img src="${src}" alt="${alt}">
            <button class="lightbox-close">&times;</button>
        </div>
    `;

    // Add styles
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    const content = lightbox.querySelector('.lightbox-content');
    content.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
    `;

    const img = lightbox.querySelector('img');
    img.style.cssText = `
        width: 100%;
        height: auto;
        border-radius: 10px;
    `;

    const closeBtn = lightbox.querySelector('.lightbox-close');
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        padding: 10px;
    `;

    document.body.appendChild(lightbox);

    // Animate in
    setTimeout(() => {
        lightbox.style.opacity = '1';
    }, 10);

    // Close functionality
    function closeLightbox() {
        lightbox.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(lightbox);
        }, 300);
    }

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox();
        }
    });
}

// Add to cart functionality
function initAddToCart() {
    const addToCartButtons = document.querySelectorAll('.merch-item .btn');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const itemName = this.closest('.merch-item').querySelector('h3').textContent;
            showNotification(`${itemName} added to cart!`, 'success');
        });
    });
}

// Initialize add to cart when DOM is loaded
document.addEventListener('DOMContentLoaded', initAddToCart);

// Parallax effect for hero section
function initParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Initialize parallax
document.addEventListener('DOMContentLoaded', initParallax);

// Utility functions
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(function() {
    // Any scroll-based functionality can go here
}, 10);

window.addEventListener('scroll', optimizedScrollHandler);
