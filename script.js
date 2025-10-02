// Portfolio Website JavaScript
// Author: Manoj Kalal
// Features: Navigation, Dark Mode, Animations, Project Filtering

(function() {
    'use strict';

    // DOM Elements
    const themeToggle = document.getElementById('theme-toggle');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('a[href^="#"]');
    const projectFilters = document.querySelectorAll('.project-filter');
    const projectCards = document.querySelectorAll('.project-card');
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    // Theme Management
    class ThemeManager {
        constructor() {
            this.init();
        }

        init() {
            // Check for saved theme preference or default to 'light'
            const savedTheme = localStorage.getItem('theme');
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            
            if (savedTheme) {
                this.setTheme(savedTheme);
            } else if (systemPrefersDark) {
                this.setTheme('dark');
            } else {
                this.setTheme('light');
            }

            // Listen for system theme changes
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem('theme')) {
                    this.setTheme(e.matches ? 'dark' : 'light');
                }
            });
        }

        setTheme(theme) {
            if (theme === 'dark') {
                document.documentElement.classList.add('dark');
                this.updateToggleIcon('dark');
            } else {
                document.documentElement.classList.remove('dark');
                this.updateToggleIcon('light');
            }
            localStorage.setItem('theme', theme);
        }

        updateToggleIcon(theme) {
            const sunIcon = document.getElementById('theme-toggle-light-icon');
            const moonIcon = document.getElementById('theme-toggle-dark-icon');
            
            if (sunIcon && moonIcon) {
                if (theme === 'dark') {
                    sunIcon.classList.remove('hidden');
                    moonIcon.classList.add('hidden');
                } else {
                    sunIcon.classList.add('hidden');
                    moonIcon.classList.remove('hidden');
                }
            }
        }

        toggle() {
            const isDark = document.documentElement.classList.contains('dark');
            this.setTheme(isDark ? 'light' : 'dark');
        }
    }

    // Navigation Manager
    class NavigationManager {
        constructor() {
            this.init();
        }

        init() {
            this.setupSmoothScrolling();
            this.setupMobileMenu();
            this.setupActiveNavigation();
        }

        setupSmoothScrolling() {
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        const headerOffset = 80; // Account for fixed header
                        const elementPosition = targetElement.offsetTop;
                        const offsetPosition = elementPosition - headerOffset;

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });

                        // Close mobile menu if open
                        this.closeMobileMenu();
                    }
                });
            });
        }

        setupMobileMenu() {
            if (mobileMenuButton && mobileMenu) {
                mobileMenuButton.addEventListener('click', () => {
                    this.toggleMobileMenu();
                });

                // Close menu when clicking outside
                document.addEventListener('click', (e) => {
                    if (!mobileMenuButton.contains(e.target) && !mobileMenu.contains(e.target)) {
                        this.closeMobileMenu();
                    }
                });

                // Close menu on escape key
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') {
                        this.closeMobileMenu();
                    }
                });
            }
        }

        toggleMobileMenu() {
            const isOpen = !mobileMenu.classList.contains('hidden');
            if (isOpen) {
                this.closeMobileMenu();
            } else {
                this.openMobileMenu();
            }
        }

        openMobileMenu() {
            mobileMenu.classList.remove('hidden');
            mobileMenuButton.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }

        closeMobileMenu() {
            mobileMenu.classList.add('hidden');
            mobileMenuButton.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = ''; // Restore scrolling
        }

        setupActiveNavigation() {
            const sections = document.querySelectorAll('section[id]');
            const navItems = document.querySelectorAll('nav a[href^="#"]');

            const observerOptions = {
                root: null,
                rootMargin: '-20% 0px -80% 0px',
                threshold: 0
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const activeId = entry.target.getAttribute('id');
                        
                        // Remove active class from all nav items
                        navItems.forEach(item => {
                            item.classList.remove('text-blue-600', 'dark:text-blue-400');
                            item.classList.add('text-gray-700', 'dark:text-gray-300');
                        });

                        // Add active class to current nav item
                        const activeNavItem = document.querySelector(`nav a[href="#${activeId}"]`);
                        if (activeNavItem) {
                            activeNavItem.classList.remove('text-gray-700', 'dark:text-gray-300');
                            activeNavItem.classList.add('text-blue-600', 'dark:text-blue-400');
                        }
                    }
                });
            }, observerOptions);

            sections.forEach(section => {
                observer.observe(section);
            });
        }
    }

    // Animation Manager
    class AnimationManager {
        constructor() {
            this.init();
        }

        init() {
            this.setupScrollAnimations();
        }

        setupScrollAnimations() {
            const observerOptions = {
                root: null,
                rootMargin: '0px 0px -100px 0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in-up');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            animateElements.forEach(element => {
                observer.observe(element);
            });
        }
    }

    // Project Filter Manager
    class ProjectFilterManager {
        constructor() {
            this.init();
        }

        init() {
            this.setupFilters();
        }

        setupFilters() {
            projectFilters.forEach(filter => {
                filter.addEventListener('click', (e) => {
                    e.preventDefault();
                    const filterValue = filter.getAttribute('data-filter');
                    
                    // Update active filter button
                    this.updateActiveFilter(filter);
                    
                    // Filter projects
                    this.filterProjects(filterValue);
                });
            });
        }

        updateActiveFilter(activeFilter) {
            projectFilters.forEach(filter => {
                filter.classList.remove('bg-blue-600', 'text-white');
                filter.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
            });

            activeFilter.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
            activeFilter.classList.add('bg-blue-600', 'text-white');
        }

        filterProjects(filterValue) {
            projectCards.forEach(card => {
                const cardCategories = card.getAttribute('data-category')?.split(' ') || [];
                
                if (filterValue === 'all' || cardCategories.includes(filterValue)) {
                    card.style.display = 'block';
                    card.classList.remove('animate-fade-out');
                    card.classList.add('animate-fade-in');
                } else {
                    card.classList.remove('animate-fade-in');
                    card.classList.add('animate-fade-out');
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        }
    }

    // Utility Functions
    class Utils {
        static debounce(func, wait) {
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

        static throttle(func, limit) {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            }
        }
    }

    // Performance Optimizations
    class PerformanceManager {
        constructor() {
            this.init();
        }

        init() {
            this.setupLazyLoading();
            this.setupScrollOptimization();
        }

        setupLazyLoading() {
            const images = document.querySelectorAll('img[data-src]');
            
            if ('IntersectionObserver' in window) {
                const imageObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            img.src = img.dataset.src;
                            img.classList.remove('lazy');
                            imageObserver.unobserve(img);
                        }
                    });
                });

                images.forEach(img => imageObserver.observe(img));
            } else {
                // Fallback for browsers without IntersectionObserver
                images.forEach(img => {
                    img.src = img.dataset.src;
                });
            }
        }

        setupScrollOptimization() {
            let ticking = false;

            const updateScrollPosition = () => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                
                // Parallax effect for hero section
                const hero = document.querySelector('#hero');
                if (hero && scrolled < hero.offsetHeight) {
                    hero.style.transform = `translateY(${rate}px)`;
                }
                
                ticking = false;
            };

            const requestTick = () => {
                if (!ticking) {
                    requestAnimationFrame(updateScrollPosition);
                    ticking = true;
                }
            };

            window.addEventListener('scroll', requestTick, { passive: true });
        }
    }

    // Initialize Application
    class App {
        constructor() {
            this.init();
        }

        init() {
            // Wait for DOM to be fully loaded
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.start());
            } else {
                this.start();
            }
        }

        start() {
            try {
                // Initialize all managers
                this.themeManager = new ThemeManager();
                this.navigationManager = new NavigationManager();
                this.animationManager = new AnimationManager();
                this.projectFilterManager = new ProjectFilterManager();
                this.performanceManager = new PerformanceManager();

                // Setup event listeners
                this.setupEventListeners();

                // Add loaded class to body for CSS transitions
                document.body.classList.add('loaded');

                console.log('Portfolio website initialized successfully');
            } catch (error) {
                console.error('Error initializing portfolio website:', error);
            }
        }

        setupEventListeners() {
            // Theme toggle
            if (themeToggle) {
                themeToggle.addEventListener('click', () => {
                    this.themeManager.toggle();
                });
            }

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Tab') {
                    document.body.classList.add('keyboard-navigation');
                }
            });

            document.addEventListener('mousedown', () => {
                document.body.classList.remove('keyboard-navigation');
            });

            // Handle resize events
            window.addEventListener('resize', Utils.debounce(() => {
                // Close mobile menu on resize to desktop
                if (window.innerWidth >= 768) {
                    this.navigationManager.closeMobileMenu();
                }
            }, 250));
        }
    }

    // Start the application
    new App();

})();