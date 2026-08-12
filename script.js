// ========================================
// NEKSUS TEAM - ADVANCED INTERACTIONS
// Premium JavaScript with Advanced Animations
// ========================================

'use strict';

// ========================================
// CONFIGURATION
// ========================================
const CONFIG = {
    DEBUG: false,
    CURSOR_ENABLED: true,
    PARTICLES_COUNT: 50,
    TESTIMONIAL_INTERVAL: 5000,
    SCROLL_REVEAL_THRESHOLD: 0.15
};

// ========================================
// UTILITIES
// ========================================
const Utils = {
    log: (...args) => {
        if (CONFIG.DEBUG) console.log('[NeksusTeam]', ...args);
    },

    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    },

    lerp: (start, end, factor) => {
        return start + (end - start) * factor;
    },

    map: (value, inMin, inMax, outMin, outMax) => {
        return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
    }
};

// ========================================
// CUSTOM CURSOR
// ========================================
class CustomCursor {
    constructor() {
        if (!CONFIG.CURSOR_ENABLED || window.innerWidth < 768) return;
        
        this.cursor = document.querySelector('[data-cursor]');
        this.follower = document.querySelector('[data-cursor-follower]');
        
        if (!this.cursor || !this.follower) return;

        // The page is scaled with `zoom: 0.9` on <html>. That zoom also
        // scales this element's own `transform: translate()`, but the
        // mouse's clientX/clientY are reported in real, un-zoomed viewport
        // pixels. Without compensating, the cursor visually drifts further
        // from the real pointer the further it moves from the top-left
        // corner. Dividing by the zoom factor cancels that out.
        // Read it from CSS rather than hardcoding, so it stays correct if
        // the `zoom` value on <html> in style.css ever changes.
        const computedZoom = parseFloat(getComputedStyle(document.documentElement).zoom);
        this.zoom = computedZoom > 0 ? computedZoom : 1;
        
        this.cursorPos = { x: 0, y: 0 };
        this.followerPos = { x: 0, y: 0 };
        this.mousePos = { x: 0, y: 0 };
        
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.mousePos.x = e.clientX / this.zoom;
            this.mousePos.y = e.clientY / this.zoom;
        });

        // Magnetic effect on interactive elements
        const magneticElements = document.querySelectorAll('[data-magnetic]');
        magneticElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.follower.style.transform = 'scale(1.5)';
            });
            el.addEventListener('mouseleave', () => {
                this.follower.style.transform = 'scale(1)';
            });
        });

        this.animate();
    }

    animate() {
        // Cursor follows immediately
        this.cursorPos.x = this.mousePos.x;
        this.cursorPos.y = this.mousePos.y;
        
        // Follower with smooth lerp
        this.followerPos.x = Utils.lerp(this.followerPos.x, this.mousePos.x, 0.15);
        this.followerPos.y = Utils.lerp(this.followerPos.y, this.mousePos.y, 0.15);
        
        this.cursor.style.transform = `translate(${this.cursorPos.x}px, ${this.cursorPos.y}px)`;
        this.follower.style.transform = `translate(${this.followerPos.x}px, ${this.followerPos.y}px)`;
        
        requestAnimationFrame(() => this.animate());
    }


    
}
(function () {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    if (!cursor || !follower) return;

    const interactiveSelector = 'a, button, input, textarea, select, [data-magnetic], .filter-btn';

    document.querySelectorAll(interactiveSelector).forEach((el) => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
            follower.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
            follower.classList.remove('cursor-hover');
        });
    });

    document.addEventListener('mousedown', () => follower.classList.add('cursor-click'));
    document.addEventListener('mouseup', () => follower.classList.remove('cursor-click'));
})();

// ========================================
// LOADING SCREEN
// ========================================
class LoadingScreen {
    constructor() {
        this.screen = document.getElementById('loadingScreen');
        this.progress = document.getElementById('loadingProgress');
        this.text = document.getElementById('loadingText');
        
        if (!this.screen) return;
        
        this.messages = [
            'Initializing Experience...',
            'Loading Resources...',
            'Preparing Interface...',
            'Almost Ready...'
        ];
        
        this.init();
    }

    init() {
        this.createParticles();
        this.animate();
    }

    createParticles() {
        const container = document.getElementById('loadingParticles');
        if (!container) return;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: rgba(152, 62, 151, ${Math.random() * 0.5 + 0.3});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: particleFloat ${Math.random() * 3 + 2}s ease-in-out infinite;
            `;
            container.appendChild(particle);
        }
        
        // Add particle animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleFloat {
                0%, 100% { transform: translate(0, 0); opacity: 1; }
                50% { transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px); opacity: 0.3; }
            }
        `;
        document.head.appendChild(style);
    }

    animate() {
        let progress = 0;
        let messageIndex = 0;
        
        const interval = setInterval(() => {
            progress += Math.random() * 15 + 10;
            
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => this.hide(), 500);
            }
            
            this.progress.style.width = progress + '%';
            
            // Change message
            if (progress > (messageIndex + 1) * 25 && messageIndex < this.messages.length - 1) {
                messageIndex++;
                this.text.textContent = this.messages[messageIndex];
            }
        }, 300);
    }

    hide() {
        this.screen.classList.add('hidden');
        setTimeout(() => {
            this.screen.style.display = 'none';
        }, 500);
    }
}

// ========================================
// NAVIGATION
// ========================================
class Navigation {
    constructor() {
        this.nav = document.getElementById('nav');
        this.toggle = document.getElementById('navToggle');
        this.menu = document.getElementById('navMenu');
        this.progress = document.getElementById('navProgress');
        this.links = document.querySelectorAll('.nav-link');
        
        if (!this.nav) return;
        
        this.init();
    }

    init() {
        // Mobile toggle
        if (this.toggle && this.menu) {
            this.toggle.addEventListener('click', () => {
                this.menu.classList.toggle('active');
                this.toggle.classList.toggle('active');
            });
        }

        // Smooth scroll for navigation links
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        
                        // Close mobile menu
                        if (this.menu.classList.contains('active')) {
                            this.menu.classList.remove('active');
                            this.toggle.classList.remove('active');
                        }
                    }
                }
            });
        });

        // Scroll effects
        this.handleScroll();
        window.addEventListener('scroll', Utils.debounce(() => this.handleScroll(), 10));
    }

    handleScroll() {
        const scrollY = window.scrollY;
        
        // Add scrolled class
        if (scrollY > 50) {
            this.nav.classList.add('scrolled');
        } else {
            this.nav.classList.remove('scrolled');
        }
        
        // Update progress bar
        if (this.progress) {
            const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollY / windowHeight) * 100;
            this.progress.style.width = progress + '%';
        }
    }
}

// ========================================
// HERO PARTICLES
// ========================================
class HeroParticles {
    constructor() {
        this.container = document.getElementById('heroParticles');
        if (!this.container) return;
        
        this.particles = [];
        this.init();
    }

    init() {
        for (let i = 0; i < CONFIG.PARTICLES_COUNT; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 3 + 1;
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 5;
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: radial-gradient(circle, rgba(152, 62, 151, 0.8) 0%, transparent 70%);
                border-radius: 50%;
                left: ${x}%;
                top: ${y}%;
                animation: particleMove ${duration}s linear ${delay}s infinite;
                pointer-events: none;
            `;
            
            this.container.appendChild(particle);
            this.particles.push(particle);
        }
        
        // Add animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleMove {
                0% { transform: translate(0, 0); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ========================================
// COUNTER ANIMATION
// ========================================
class CounterAnimation {
    constructor() {
        this.counters = document.querySelectorAll('[data-count]');
        this.animated = new Set();
        
        if (this.counters.length === 0) return;
        
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animated.has(entry.target)) {
                    this.animateCounter(entry.target);
                    this.animated.add(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const start = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * target);
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.textContent = target;
            }
        };
        
        requestAnimationFrame(animate);
    }
}

// ========================================
// SCROLL REVEAL
// ========================================
class ScrollReveal {
    constructor() {
        this.elements = document.querySelectorAll('[data-scroll-reveal]');
        
        if (this.elements.length === 0) return;
        
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: CONFIG.SCROLL_REVEAL_THRESHOLD,
            rootMargin: '0px 0px -100px 0px'
        });

        this.elements.forEach(el => observer.observe(el));
    }
}

// ========================================
// TILT EFFECT
// ========================================
class TiltEffect {
    constructor() {
        this.elements = document.querySelectorAll('[data-tilt]');
        
        if (this.elements.length === 0) return;
        
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            element.addEventListener('mousemove', (e) => {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * 10;
                const rotateY = ((centerX - x) / centerX) * 10;
                
                element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });
    }
}

// ========================================
// PROJECT FILTERS
// ========================================
class ProjectFilters {
    constructor() {
        this.filters = document.querySelectorAll('.filter-btn');
        this.projects = document.querySelectorAll('.project-card');
        
        if (this.filters.length === 0) return;
        
        this.init();
    }

    init() {
        this.filters.forEach(filter => {
            filter.addEventListener('click', () => {
                const category = filter.getAttribute('data-filter');
                
                // Update active state
                this.filters.forEach(f => f.classList.remove('active'));
                filter.classList.add('active');
                
                // Filter projects
                this.filterProjects(category);
            });
        });
    }

    filterProjects(category) {
        this.projects.forEach((project, index) => {
            const projectCategory = project.getAttribute('data-category');
            const shouldShow = category === 'all' || projectCategory === category;
            
            if (shouldShow) {
                setTimeout(() => {
                    project.classList.remove('hidden');
                    project.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
                }, index * 50);
            } else {
                project.classList.add('hidden');
                project.style.animation = 'none';
            }
        });
    }
}

// ========================================
// TESTIMONIALS SLIDER
// ========================================
class TestimonialsSlider {
    constructor() {
        this.slider = document.getElementById('testimonialSlider');
        this.cards = document.querySelectorAll('.testimonial-card');
        this.dots = document.querySelectorAll('.testimonial-dots .dot');
        this.prevBtn = document.querySelector('.testimonial-prev');
        this.nextBtn = document.querySelector('.testimonial-next');
        
        if (!this.slider || this.cards.length === 0) return;
        
        this.currentIndex = 0;
        this.interval = null;
        
        this.init();
    }

    init() {
        // Navigation buttons
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prev());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.next());
        }
        
        // Dots
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goTo(index));
        });
        
        // Auto-play
        this.startAutoPlay();
        
        // Pause on hover
        this.slider.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.slider.addEventListener('mouseleave', () => this.startAutoPlay());
    }

    goTo(index) {
        // Remove active class from all
        this.cards.forEach(card => card.classList.remove('active'));
        this.dots.forEach(dot => dot.classList.remove('active'));
        
        // Add active class to current
        this.cards[index].classList.add('active');
        this.dots[index].classList.add('active');
        
        this.currentIndex = index;
    }

    next() {
        const nextIndex = (this.currentIndex + 1) % this.cards.length;
        this.goTo(nextIndex);
    }

    prev() {
        const prevIndex = (this.currentIndex - 1 + this.cards.length) % this.cards.length;
        this.goTo(prevIndex);
    }

    startAutoPlay() {
        this.interval = setInterval(() => this.next(), CONFIG.TESTIMONIAL_INTERVAL);
    }

    stopAutoPlay() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }
}

// ========================================
// CONTACT FORM
// ========================================
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        
        if (!this.form) return;
        
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }

    async handleSubmit() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());
        
        // Show loading state
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        try {
            // Send to Formspree
            const response = await fetch('https://formspree.io/f/mnnzdegq', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                this.showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
                this.form.reset();
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            this.showNotification('Sorry, there was an error. Please try again.', 'error');
            Utils.log('Form error:', error);
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    showNotification(message, type = 'success') {
        // Remove existing notifications
        document.querySelectorAll('.notification').forEach(n => n.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 2rem;
            background: ${type === 'success' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'};
            color: white;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-out 4.5s forwards;
            font-weight: 600;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Add animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(400px); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                to { opacity: 0; transform: translateX(400px); }
            }
        `;
        document.head.appendChild(style);
        
        setTimeout(() => notification.remove(), 5000);
    }
}

// ========================================
// BACK TO TOP
// ========================================
class BackToTop {
    constructor() {
        this.button = document.getElementById('backToTop');
        
        if (!this.button) return;
        
        this.init();
    }

    init() {
        // Show/hide on scroll
        window.addEventListener('scroll', Utils.debounce(() => {
            if (window.scrollY > 500) {
                this.button.classList.add('visible');
            } else {
                this.button.classList.remove('visible');
            }
        }, 100));
        
        // Scroll to top on click
        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ========================================
// MAGNETIC BUTTONS
// ========================================
class MagneticButtons {
    constructor() {
        this.buttons = document.querySelectorAll('[data-magnetic]');
        
        if (this.buttons.length === 0 || window.innerWidth < 768) return;
        
        this.init();
    }

    init() {
        this.buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0)';
            });
        });
    }
}

// ========================================
// INITIALIZATION
// ========================================
class App {
    constructor() {
        this.init();
    }

    init() {
        Utils.log('Initializing NeksusTeam website...');
        
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initComponents());
        } else {
            this.initComponents();
        }
    }

    initComponents() {
        // Initialize all components
        new LoadingScreen();
        new CustomCursor();
        new Navigation();
        new HeroParticles();
        new CounterAnimation();
        new ScrollReveal();
        new TiltEffect();
        new ProjectFilters();
        new TestimonialsSlider();
        new ContactForm();
        new BackToTop();
        new MagneticButtons();
        
        Utils.log('All components initialized successfully!');
    }
}


// Start the app
const app = new App();
// ==================== FAQ ACCORDION ====================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items (single-open accordion)
            faqItems.forEach(other => {
                other.classList.remove('active');
                other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initFAQ();
});

// ==================== LEGAL MODALS ====================
function initLegalModals() {
    const openTriggers = document.querySelectorAll('[data-modal-open]');
    const overlays = document.querySelectorAll('.legal-modal-overlay');

    function openModal(id) {
        const overlay = document.getElementById(id);
        if (!overlay) return;
        overlay.classList.add('active');
        document.body.classList.add('modal-open');
    }

    function closeModal(overlay) {
        overlay.classList.remove('active');
        document.body.classList.remove('modal-open');
    }

    openTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(trigger.getAttribute('data-modal-open'));
        });
    });

    overlays.forEach(overlay => {
        overlay.querySelectorAll('[data-modal-close]').forEach(btn => {
            btn.addEventListener('click', () => closeModal(overlay));
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal(overlay);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            overlays.forEach(overlay => {
                if (overlay.classList.contains('active')) closeModal(overlay);
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initLegalModals();
});

// ==================== NAV SERVICES DROPDOWN ====================
function initNavDropdown() {
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    if (!dropdowns.length) return;

    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.nav-dropdown-toggle');
        if (!toggle) return;

        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const isOpen = dropdown.classList.contains('open');

            dropdowns.forEach(d => {
                d.classList.remove('open');
                const t = d.querySelector('.nav-dropdown-toggle');
                if (t) t.setAttribute('aria-expanded', 'false');
            });

            if (!isOpen) {
                dropdown.classList.add('open');
                toggle.setAttribute('aria-expanded', 'true');
            }
        });
    });

    document.addEventListener('click', (e) => {
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('open');
                const t = dropdown.querySelector('.nav-dropdown-toggle');
                if (t) t.setAttribute('aria-expanded', 'false');
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('open');
                const t = dropdown.querySelector('.nav-dropdown-toggle');
                if (t) t.setAttribute('aria-expanded', 'false');
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initNavDropdown();
});