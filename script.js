document.addEventListener('DOMContentLoaded', () => {
    // ----- 1. TRANSLATIONS OBJECT (EN, UZ, RU) -----
    const translations = {
        en: {
            home: "Home",
            findJobs: "Find Jobs",
            findWorkers: "Find Workers",
            about: "About"
        },
        uz: {
            home: "Bosh sahifa",
            findJobs: "Ish topish",
            findWorkers: "Ishchi topish",
            about: "Biz haqimizda"
        },
        ru: {
            home: "Главная",
            findJobs: "Найти работу",
            findWorkers: "Найти работников",
            about: "О нас"
        }
    };

    // Current active language (default EN)
    let currentLanguage = 'en';

    // Select all elements that need translation (using data-key attribute)
    const translatableElements = document.querySelectorAll('[data-key]');

    // Function to update UI text based on selected language
    function updateLanguage(lang) {
        if (!translations[lang]) return;
        
        // Loop through all elements with data-key and update innerText
        translatableElements.forEach(el => {
            const key = el.getAttribute('data-key');
            if (translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });
        
        // Also update potential dynamic elements (extra safe for mobile nav links)
        // Some nav links might be missing data-key? but we added them in HTML.
        // Double-check: All desktop and mobile nav links have data-key attribute.
        currentLanguage = lang;
        
        // Update active language button highlight (desktop + mobile)
        // Desktop language buttons
        const desktopLangBtns = document.querySelectorAll('.language-switcher .lang-option');
        desktopLangBtns.forEach(btn => {
            const btnLang = btn.getAttribute('data-lang');
            if (btnLang === lang) {
                btn.classList.add('active-lang');
            } else {
                btn.classList.remove('active-lang');
            }
        });
        
        // Mobile language buttons
        const mobileLangBtns = document.querySelectorAll('.mobile-lang-btn');
        mobileLangBtns.forEach(btn => {
            const btnLang = btn.getAttribute('data-lang');
            if (btnLang === lang) {
                btn.classList.add('active-mobile-lang');
            } else {
                btn.classList.remove('active-mobile-lang');
            }
        });
        
        // Optional: Save preference to localStorage (UX enhancement)
        localStorage.setItem('gigflow_language', lang);
        console.log(`[GigFlow.uz] Language switched to: ${lang.toUpperCase()}`);
    }

    // ----- 2. LANGUAGE SWITCHER EVENT LISTENERS (Desktop & Mobile) -----
    const allLangTriggers = document.querySelectorAll('.lang-option, .mobile-lang-btn');
    
    allLangTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedLang = trigger.getAttribute('data-lang');
            if (selectedLang && translations[selectedLang]) {
                updateLanguage(selectedLang);
            }
        });
    });
    
    // ----- 3. MOBILE MENU TOGGLE (Burger) -----
    const burgerBtn = document.getElementById('burgerMenuBtn');
    const mobilePanel = document.getElementById('mobileNavPanel');
    
    if (burgerBtn && mobilePanel) {
        burgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            mobilePanel.classList.toggle('open');
            // Change burger icon (bars <-> times)
            const icon = burgerBtn.querySelector('i');
            if (mobilePanel.classList.contains('open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close mobile menu when clicking outside of header (better UX)
        document.addEventListener('click', (event) => {
            const isClickInsideHeader = event.target.closest('.gigflow-navbar');
            if (!isClickInsideHeader && mobilePanel.classList.contains('open')) {
                mobilePanel.classList.remove('open');
                const icon = burgerBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
        
        // Also close mobile menu when a navigation link is clicked (smooth)
        const mobileLinks = document.querySelectorAll('.mobile-nav-list li a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (mobilePanel.classList.contains('open')) {
                    mobilePanel.classList.remove('open');
                    const icon = burgerBtn.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            });
        });
    }
    
    // ----- 4. RESTORE SAVED LANGUAGE PREFERENCE (if any) -----
    const savedLanguage = localStorage.getItem('gigflow_language');
    if (savedLanguage && translations[savedLanguage]) {
        updateLanguage(savedLanguage);
    } else {
        // Ensure default EN is active (active classes already set in HTML, but synchronize)
        updateLanguage('en');
    }
    
    // ----- 5. RESPONSIVE RESIZE HANDLER: close mobile menu if window resizes to desktop -----
    window.addEventListener('resize', function() {
        if (window.innerWidth > 950) {
            if (mobilePanel && mobilePanel.classList.contains('open')) {
                mobilePanel.classList.remove('open');
                const icon = burgerBtn?.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        }
    });
    
    // Additional: Ensure that Login/Register buttons show an alert (just for demo, not required but harmless)
    const allLoginBtns = document.querySelectorAll('.btn-login, .mobile-login-btn');
    const allRegisterBtns = document.querySelectorAll('.btn-register, .mobile-register-btn');
    
    allLoginBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            console.log('[GigFlow.uz] Login clicked — Auth modal can be integrated later.');
            // You can replace with actual auth flow later.
        });
    });
    
    allRegisterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            console.log('[GigFlow.uz] Register clicked — Signup workflow.');
        });
    });
    
    // Perfect: language switching works, mobile toggle works, all good.
});

document.addEventListener('DOMContentLoaded', () => {
    // ----- 1. HERO FADE-IN ANIMATION (smooth entrance) -----
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        // Add a slight delay to make entrance elegant
        heroSection.style.animation = 'fadeInUp 0.8s ease forwards';
    }

    // Animate search bar on focus (glow effect already in CSS, but add extra micro-interaction)
    const searchInput = document.querySelector('.search-input');
    const searchWrapper = document.querySelector('.search-wrapper');
    
    if (searchInput && searchWrapper) {
        searchInput.addEventListener('focus', () => {
            searchWrapper.style.transform = 'scale(1.01)';
        });
        searchInput.addEventListener('blur', () => {
            searchWrapper.style.transform = 'scale(1)';
        });
    }

    // ----- 2. EXTEND TRANSLATIONS FOR HERO SECTION -----
    // These translations will merge with the existing header translations.
    // The header script already has a translations object. We need to extend it
    // without breaking existing functionality. We'll check if window has access
    // to the header's translation system or we'll add our own hero translations
    // to the existing object if possible.
    
    // Hero-specific translation dictionary
    const heroTranslations = {
        en: {
            hero_badge: "Freelance Marketplace",
            hero_title: "Find Workers or Jobs Easily",
            hero_sub: "GigFlow connects developers and workers with people who need help",
            btn_jobs: "Find Jobs",
            btn_workers: "Hire Workers",
            search_placeholder: "Search for jobs or workers...",
            trending: "Trending:"
        },
        uz: {
            hero_badge: "Freelance bozori",
            hero_title: "Ish yoki ishchi topish oson",
            hero_sub: "GigFlow ishlab chiquvchilar va ishchilarni yordamga muhtoj odamlar bilan bog'laydi",
            btn_jobs: "Ish topish",
            btn_workers: "Ishchi yollash",
            search_placeholder: "Ish yoki ishchilarni qidirish...",
            trending: "Ommabop:"
        },
        ru: {
            hero_badge: "Фриланс-биржа",
            hero_title: "Легко найти работу или работников",
            hero_sub: "GigFlow соединяет разработчиков и работников с теми, кто нуждается в помощи",
            btn_jobs: "Найти работу",
            btn_workers: "Нанять работников",
            search_placeholder: "Поиск работы или сотрудников...",
            trending: "Популярное:"
        }
    };
    
    // Function to merge hero translations with existing header translations
    // We'll try to access the global translations object from header script.
    // Since header script runs first, we can extend its translations object safely.
    function extendGlobalTranslations() {
        // Check if window has a reference to the header's translations object.
        // The header script defined 'translations' in its scope but not globally.
        // However, we can create a new global event or directly update DOM elements with data-lang.
        // Alternative approach: Listen for language changes via a custom event.
        // But simpler: we'll create a MutationObserver or we can manually update hero texts
        // whenever language buttons are clicked.
        
        // Since we cannot directly access header's 'translations' variable due to scope,
        // we'll attach a listener to language buttons and update hero texts accordingly.
        // This ensures compatibility without rewriting header JS.
        
        const allLangBtns = document.querySelectorAll('.lang-option, .mobile-lang-btn');
        
        // Function to update hero texts based on selected language
        function updateHeroLanguage(lang) {
            const heroTrans = heroTranslations[lang];
            if (!heroTrans) return;
            
            // Get all hero elements with data-lang attribute
            const heroElements = document.querySelectorAll('.hero-section [data-lang]');
            heroElements.forEach(el => {
                const key = el.getAttribute('data-lang');
                if (heroTrans[key]) {
                    // For input placeholder
                    if (el.tagName === 'INPUT' && el.classList.contains('search-input')) {
                        el.placeholder = heroTrans[key];
                    } else {
                        el.innerText = heroTrans[key];
                    }
                }
            });
        }
        
        // Get current active language by checking which language button has active class
        function getCurrentLanguage() {
            const activeDesktop = document.querySelector('.language-switcher .lang-option.active-lang');
            if (activeDesktop) {
                return activeDesktop.getAttribute('data-lang');
            }
            const activeMobile = document.querySelector('.mobile-lang-btn.active-mobile-lang');
            if (activeMobile) {
                return activeMobile.getAttribute('data-lang');
            }
            return 'en'; // default
        }
        
        // Initial update
        const initialLang = getCurrentLanguage();
        updateHeroLanguage(initialLang);
        
        // Listen for clicks on language buttons (both desktop and mobile)
        allLangBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Small delay to ensure header language has updated (but we update instantly)
                const newLang = btn.getAttribute('data-lang');
                if (newLang) {
                    updateHeroLanguage(newLang);
                }
            });
        });
        
        // Also watch for any dynamic language changes from header (just in case)
        // Use MutationObserver to detect active class changes on language buttons
        const langContainer = document.querySelector('.language-switcher');
        if (langContainer) {
            const observer = new MutationObserver(() => {
                const currentLang = getCurrentLanguage();
                updateHeroLanguage(currentLang);
            });
            observer.observe(langContainer, { attributes: true, childList: true, subtree: true });
        }
    }
    
    // Initialize hero language integration after a short delay to ensure header is ready
    setTimeout(() => {
        extendGlobalTranslations();
    }, 100);
    
    // ----- 3. ADD HOVER SOUND EFFECT (subtle, optional but premium) -----
    // Just a nice micro-interaction: button hover scale is already in CSS
    const heroButtons = document.querySelectorAll('.hero-btn, .search-btn');
    heroButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            // Simple ripple effect simulation (optional)
            btn.style.transition = 'all 0.2s ease';
        });
    });
    
    // ----- 4. SEARCH BAR FUNCTIONALITY (demo) -----
    const searchButton = document.querySelector('.search-btn');
    if (searchButton && searchInput) {
        searchButton.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                console.log(`[GigFlow.uz] Searching for: ${query}`);
                // You can implement actual search later
                alert(`🔍 Searching for "${query}" - Feature coming soon!`);
            } else {
                alert('Please enter a search term');
            }
        });
        
        // Allow Enter key to trigger search
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchButton.click();
            }
        });
    }
    
    // Floating elements hover effect enhancement
    const floatElements = document.querySelectorAll('.floating-element');
    floatElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.transform = 'scale(1.1)';
            el.style.transition = 'transform 0.3s';
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'scale(1)';
        });
    });
    
    // Additional scroll reveal (optional but adds polish)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe hero content and image for individual fade-in
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    if (heroContent) revealObserver.observe(heroContent);
    if (heroImage) revealObserver.observe(heroImage);
    
    // Pre-set initial styles for observed elements
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(20px)';
        heroContent.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    }
    if (heroImage) {
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'translateY(20px)';
        heroImage.style.transition = 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s';
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // ----- 1. FILTER FUNCTIONALITY -----
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.worker-card');
    
    // Function to filter cards based on category
    function filterCards(category) {
        let visibleCount = 0;
        
        cards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (category === 'all' || cardCategory === category) {
                // Show card with animation
                card.classList.remove('hide-card');
                card.style.display = 'block';
                visibleCount++;
                // Add a small delay for smooth appearance
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                // Hide card
                card.classList.add('hide-card');
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    if (card.classList.contains('hide-card')) {
                        card.style.display = 'none';
                    }
                }, 300);
            }
        });
        
        // Optional: Show message if no cards (for UX)
        const grid = document.querySelector('.cards-grid');
        const existingMsg = document.querySelector('.no-results-msg');
        
        if (visibleCount === 0) {
            if (!existingMsg) {
                const noResultsMsg = document.createElement('div');
                noResultsMsg.className = 'no-results-msg';
                noResultsMsg.style.textAlign = 'center';
                noResultsMsg.style.color = '#94a3b8';
                noResultsMsg.style.padding = '3rem';
                noResultsMsg.style.fontSize = '1rem';
                noResultsMsg.setAttribute('data-lang', 'no_results');
                noResultsMsg.textContent = 'No workers found in this category';
                grid.appendChild(noResultsMsg);
            }
        } else {
            if (existingMsg) {
                existingMsg.remove();
            }
        }
    }
    
    // Add click event to filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active class on buttons
            filterButtons.forEach(b => b.classList.remove('active-filter'));
            btn.classList.add('active-filter');
            
            // Get filter value
            const filterValue = btn.getAttribute('data-filter');
            filterCards(filterValue);
        });
    });
    
    // ----- 2. LANGUAGE SUPPORT (Extend translations for this section) -----
    // Translations for worker section (compatible with existing header/hero system)
    const workerTranslations = {
        en: {
            title_workers: "Available Workers",
            subtitle_workers: "Find the right person for your job",
            filter_all: "All",
            filter_developers: "Developers",
            filter_workers: "Workers",
            btn_hire: "Hire",
            no_results: "No workers found in this category"
        },
        uz: {
            title_workers: "Mavjud ishchilar",
            subtitle_workers: "O'zingizga mos ishchini toping",
            filter_all: "Hammasi",
            filter_developers: "Dasturchilar",
            filter_workers: "Ishchilar",
            btn_hire: "Yollash",
            no_results: "Bu toifada ishchilar topilmadi"
        },
        ru: {
            title_workers: "Доступные работники",
            subtitle_workers: "Найдите подходящего работника",
            filter_all: "Все",
            filter_developers: "Разработчики",
            filter_workers: "Работники",
            btn_hire: "Нанять",
            no_results: "В этой категории нет работников"
        }
    };
    
    // Function to update worker section texts based on selected language
    function updateWorkerLanguage(lang) {
        const trans = workerTranslations[lang];
        if (!trans) return;
        
        // Update all elements with data-lang attributes inside workers section
        const workerElements = document.querySelectorAll('.workers-section [data-lang]');
        workerElements.forEach(el => {
            const key = el.getAttribute('data-lang');
            if (trans[key]) {
                // For buttons, update text content
                if (el.tagName === 'BUTTON' && el.classList.contains('hire-btn')) {
                    el.textContent = trans[key];
                } else if (el.classList.contains('no-results-msg')) {
                    el.textContent = trans[key];
                } else {
                    el.textContent = trans[key];
                }
            }
        });
        
        // Update filter buttons specifically (they have data-lang attributes)
        const filterAllBtn = document.querySelector('.filter-btn[data-filter="all"]');
        const filterDevBtn = document.querySelector('.filter-btn[data-filter="developer"]');
        const filterWorkerBtn = document.querySelector('.filter-btn[data-filter="worker"]');
        
        if (filterAllBtn && trans.filter_all) filterAllBtn.textContent = trans.filter_all;
        if (filterDevBtn && trans.filter_developers) filterDevBtn.textContent = trans.filter_developers;
        if (filterWorkerBtn && trans.filter_workers) filterWorkerBtn.textContent = trans.filter_workers;
        
        // Update hire buttons (all cards)
        const hireBtns = document.querySelectorAll('.hire-btn');
        hireBtns.forEach(btn => {
            if (trans.btn_hire) btn.textContent = trans.btn_hire;
        });
        
        // Update no results message if exists
        const noResultsMsg = document.querySelector('.no-results-msg');
        if (noResultsMsg && trans.no_results) {
            noResultsMsg.textContent = trans.no_results;
        }
    }
    
    // Get current active language by checking header language buttons
    function getCurrentLanguageFromHeader() {
        // Check desktop language active button
        const activeDesktop = document.querySelector('.language-switcher .lang-option.active-lang');
        if (activeDesktop) {
            return activeDesktop.getAttribute('data-lang');
        }
        // Check mobile language active button
        const activeMobile = document.querySelector('.mobile-lang-btn.active-mobile-lang');
        if (activeMobile) {
            return activeMobile.getAttribute('data-lang');
        }
        return 'en'; // default
    }
    
    // Initial update
    const initialLang = getCurrentLanguageFromHeader();
    updateWorkerLanguage(initialLang);
    
    // Listen for language changes from header buttons
    const allLangTriggers = document.querySelectorAll('.lang-option, .mobile-lang-btn');
    allLangTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            // Small delay to ensure header language updates first
            setTimeout(() => {
                const newLang = getCurrentLanguageFromHeader();
                updateWorkerLanguage(newLang);
            }, 50);
        });
    });
    
    // Also observe changes on language buttons (in case of dynamic updates)
    const langContainer = document.querySelector('.language-switcher');
    if (langContainer) {
        const observer = new MutationObserver(() => {
            const currentLang = getCurrentLanguageFromHeader();
            updateWorkerLanguage(currentLang);
        });
        observer.observe(langContainer, { attributes: true, childList: true, subtree: true });
    }
    
    // ----- 3. HIRE BUTTON INTERACTION (demo) -----
    const hireButtons = document.querySelectorAll('.hire-btn');
    hireButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.worker-card');
            const workerName = card.querySelector('.worker-name')?.textContent || 'this worker';
            
            // Get current language for alert message
            const currentLang = getCurrentLanguageFromHeader();
            let message = '';
            if (currentLang === 'uz') {
                message = `${workerName} ishga yollash so'rovi yuborildi!`;
            } else if (currentLang === 'ru') {
                message = `Запрос на найм ${workerName} отправлен!`;
            } else {
                message = `Hire request sent to ${workerName}!`;
            }
            
            // Show toast-style alert (non-intrusive)
            console.log(`[GigFlow.uz] ${message}`);
            alert(message);
        });
    });
    
    // ----- 4. SMOOTH SCROLL REVEAL ANIMATION (optional) -----
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe each card for fade-in on scroll
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        revealObserver.observe(card);
    });
    
    // Observe section header
    const sectionHeader = document.querySelector('.section-header');
    if (sectionHeader) {
        sectionHeader.style.opacity = '0';
        sectionHeader.style.transform = 'translateY(20px)';
        sectionHeader.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        revealObserver.observe(sectionHeader);
    }
    
    // Observe filter buttons container
    const filterContainer = document.querySelector('.filter-buttons');
    if (filterContainer) {
        filterContainer.style.opacity = '0';
        filterContainer.style.transform = 'translateY(20px)';
        filterContainer.style.transition = 'opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s';
        revealObserver.observe(filterContainer);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const chatToggleBtn = document.getElementById('chatToggleBtn');
    const chatWindow = document.getElementById('chatWindow');
    const chatCloseBtn = document.getElementById('chatCloseBtn');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatTyping = document.getElementById('chatTyping');
    
    // Chat state
    let isOpen = false;
    
    // Bot responses database (keyword-based)
    const botResponses = {
        en: {
            welcome: "👋 Hello! I'm GigFlow AI assistant. How can I help you today?",
            job: "💼 You can find jobs in the **'Find Jobs'** section. We have many opportunities for developers, designers, and more!",
            worker: "👷 You can hire workers from the **'Find Workers'** page. Browse through our verified professionals.",
            hire: "✨ To hire someone, simply go to their profile and click the **'Hire'** button. It's that easy!",
            developer: "👨‍💻 We have talented developers skilled in React, Python, Node.js, and many more technologies.",
            price: "💰 Pricing varies by worker. You can discuss rates directly after sending a hire request.",
            help: "🤝 I'm here to help you navigate GigFlow! Try asking about 'jobs', 'workers', or 'hire'.",
            default: "🤔 I'm here to help you find jobs or workers! Try asking about 'jobs', 'workers', or 'hire'."
        },
        uz: {
            welcome: "👋 Salom! Men GigFlow AI yordamchisiman. Bugun sizga qanday yordam bera olaman?",
            job: "💼 **'Ish topish'** bo'limida ish topishingiz mumkin. Bizda dasturchilar, dizaynerlar va boshqalar uchun ko'plab imkoniyatlar mavjud!",
            worker: "👷 **'Ishchi topish'** sahifasidan ishchilarni yollashingiz mumkin. Bizning tasdiqlangan professionallarimizni ko'rib chiqing.",
            hire: "✨ Kimnidir yollash uchun, ularning profiliga o'ting va **'Yollash'** tugmasini bosing. Bu juda oson!",
            developer: "👨‍💻 Bizda React, Python, Node.js va boshqa ko'plab texnologiyalarni biladigan iqtidorli dasturchilar mavjud.",
            price: "💰 Narxlar ishchiga qarab farq qiladi. Yollash so'rovini yuborganingizdan so'ng to'g'ridan-to'g'ri muhokama qilishingiz mumkin.",
            help: "🤝 Men GigFlow'da sizga yordam berish uchun shu yerdaman! 'ish', 'ishchi' yoki 'yollash' haqida so'rang.",
            default: "🤔 Men sizga ish yoki ishchi topishda yordam beraman! 'ish', 'ishchi' yoki 'yollash' haqida so'rang."
        },
        ru: {
            welcome: "👋 Привет! Я помощник GigFlow AI. Чем могу помочь сегодня?",
            job: "💼 Вы можете найти работу в разделе **'Найти работу'**. У нас есть много возможностей для разработчиков, дизайнеров и других!",
            worker: "👷 Вы можете нанять работников на странице **'Найти работников'**. Просмотрите наших проверенных профессионалов.",
            hire: "✨ Чтобы нанять кого-то, перейдите в их профиль и нажмите кнопку **'Нанять'**. Это просто!",
            developer: "👨‍💻 У нас есть талантливые разработчики, владеющие React, Python, Node.js и многими другими технологиями.",
            price: "💰 Цены зависят от работника. Вы можете обсудить ставки напрямую после отправки запроса на найм.",
            help: "🤝 Я здесь, чтобы помочь вам ориентироваться в GigFlow! Попробуйте спросить о 'работе', 'работниках' или 'найме'.",
            default: "🤔 Я здесь, чтобы помочь вам найти работу или работников! Попробуйте спросить о 'работе', 'работниках' или 'найме'."
        }
    };
    
    // Get current language from header
    function getCurrentLanguage() {
        const activeDesktop = document.querySelector('.language-switcher .lang-option.active-lang');
        if (activeDesktop) {
            return activeDesktop.getAttribute('data-lang');
        }
        const activeMobile = document.querySelector('.mobile-lang-btn.active-mobile-lang');
        if (activeMobile) {
            return activeMobile.getAttribute('data-lang');
        }
        return 'en';
    }
    
    // Generate bot reply based on user message
    function getBotReply(message, lang) {
        const lowerMsg = message.toLowerCase();
        const responses = botResponses[lang] || botResponses.en;
        
        // Keyword matching
        if (lowerMsg.includes('job') || lowerMsg.includes('ish') || lowerMsg.includes('работа') || lowerMsg.includes('find job')) {
            return responses.job;
        }
        if (lowerMsg.includes('worker') || lowerMsg.includes('ishchi') || lowerMsg.includes('работник') || lowerMsg.includes('hire worker')) {
            return responses.worker;
        }
        if (lowerMsg.includes('hire') || lowerMsg.includes('yollash') || lowerMsg.includes('нанять')) {
            return responses.hire;
        }
        if (lowerMsg.includes('developer') || lowerMsg.includes('dasturchi') || lowerMsg.includes('разработчик')) {
            return responses.developer;
        }
        if (lowerMsg.includes('price') || lowerMsg.includes('narx') || lowerMsg.includes('цена') || lowerMsg.includes('cost')) {
            return responses.price;
        }
        if (lowerMsg.includes('help') || lowerMsg.includes('yordam') || lowerMsg.includes('помощь')) {
            return responses.help;
        }
        
        return responses.default;
    }
    
    // Add message to chat
    function addMessage(text, sender, isHtml = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        if (isHtml) {
            contentDiv.innerHTML = text;
        } else {
            contentDiv.textContent = text;
        }
        
        const timeSpan = document.createElement('span');
        timeSpan.className = 'message-time';
        timeSpan.textContent = time;
        contentDiv.appendChild(timeSpan);
        
        messageDiv.appendChild(contentDiv);
        chatMessages.appendChild(messageDiv);
        
        // Auto scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Show typing indicator
    function showTyping() {
        chatTyping.classList.add('show');
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Hide typing indicator
    function hideTyping() {
        chatTyping.classList.remove('show');
    }
    
    // Send user message and get bot reply
    async function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Show typing indicator
        showTyping();
        
        // Get current language
        const currentLang = getCurrentLanguage();
        
        // Simulate bot thinking (400-800ms delay)
        setTimeout(() => {
            hideTyping();
            const botReply = getBotReply(message, currentLang);
            addMessage(botReply, 'bot', true);
            
            // Auto scroll again
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 600 + Math.random() * 400);
    }
    
    // Initialize chat with welcome message
    function initChat() {
        const currentLang = getCurrentLanguage();
        const welcomeMsg = botResponses[currentLang]?.welcome || botResponses.en.welcome;
        addMessage(welcomeMsg, 'bot', true);
    }
    
    // Toggle chat window
    function toggleChat() {
        isOpen = !isOpen;
        if (isOpen) {
            chatWindow.classList.add('open');
            // Focus input when opened
            setTimeout(() => chatInput.focus(), 300);
            // If messages are empty, add welcome message
            if (chatMessages.children.length === 0) {
                initChat();
            }
            // Hide notification dot when opened
            const notificationDot = document.querySelector('.notification-dot');
            if (notificationDot) {
                notificationDot.style.opacity = '0';
            }
        } else {
            chatWindow.classList.remove('open');
        }
    }
    
    // Close chat
    function closeChat() {
        isOpen = false;
        chatWindow.classList.remove('open');
    }
    
    // Update chat language when header language changes
    function updateChatLanguage() {
        // Only update if there are messages and the first message is welcome
        if (chatMessages.children.length > 0) {
            const currentLang = getCurrentLanguage();
            const welcomeMsg = botResponses[currentLang]?.welcome || botResponses.en.welcome;
            
            // Check if first message is welcome message
            const firstMessage = chatMessages.children[0];
            if (firstMessage && firstMessage.classList.contains('message') && firstMessage.classList.contains('bot')) {
                const contentDiv = firstMessage.querySelector('.message-content');
                if (contentDiv && !contentDiv.innerHTML.includes('💼') && !contentDiv.innerHTML.includes('👷')) {
                    // Update welcome message
                    contentDiv.innerHTML = welcomeMsg;
                    const timeSpan = contentDiv.querySelector('.message-time');
                    if (timeSpan) {
                        contentDiv.appendChild(timeSpan);
                    }
                }
            }
        }
    }
    
    // Event Listeners
    chatToggleBtn.addEventListener('click', toggleChat);
    chatCloseBtn.addEventListener('click', closeChat);
    chatSendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Close chat when clicking outside (optional)
    document.addEventListener('click', (e) => {
        if (isOpen && !chatWindow.contains(e.target) && !chatToggleBtn.contains(e.target)) {
            closeChat();
        }
    });
    
    // Listen for language changes from header
    const allLangTriggers = document.querySelectorAll('.lang-option, .mobile-lang-btn');
    allLangTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            setTimeout(() => {
                updateChatLanguage();
                // Update placeholder text
                const currentLang = getCurrentLanguage();
                const placeholders = {
                    en: "Type your message...",
                    uz: "Xabaringizni yozing...",
                    ru: "Введите сообщение..."
                };
                chatInput.placeholder = placeholders[currentLang] || placeholders.en;
                
                // Update chat title
                const chatTitle = document.querySelector('.chat-header-text h3');
                const titles = {
                    en: "GigFlow AI",
                    uz: "GigFlow yordamchi",
                    ru: "GigFlow помощник"
                };
                if (chatTitle) {
                    chatTitle.textContent = titles[currentLang] || titles.en;
                }
            }, 50);
        });
    });
    
    // Set initial placeholder
    const initialLang = getCurrentLanguage();
    const placeholders = {
        en: "Type your message...",
        uz: "Xabaringizni yozing...",
        ru: "Введите сообщение..."
    };
    chatInput.placeholder = placeholders[initialLang] || placeholders.en;
    
    // Optional: Auto-open chat after 3 seconds for first-time visitors (enhances engagement)
    let hasOpened = false;
    setTimeout(() => {
        if (!hasOpened && chatMessages.children.length === 0) {
            hasOpened = true;
            toggleChat();
        }
    }, 3000);
    
    // Hide notification dot when chat is opened
    const observer = new MutationObserver(() => {
        if (chatWindow.classList.contains('open')) {
            const notificationDot = document.querySelector('.notification-dot');
            if (notificationDot) notificationDot.style.opacity = '0';
        } else {
            const notificationDot = document.querySelector('.notification-dot');
            if (notificationDot && chatMessages.children.length > 0) {
                notificationDot.style.opacity = '1';
            }
        }
    });
    observer.observe(chatWindow, { attributes: true });
});

document.addEventListener('DOMContentLoaded', () => {
    // ----- 1. ADVERTISEMENT CLOSE FUNCTIONALITY -----
    const adBanner = document.getElementById('adBanner');
    const closeAdBtn = document.getElementById('closeAdBtn');
    
    // Check if ad was previously closed (using localStorage)
    const isAdClosed = localStorage.getItem('gigflow_ad_closed');
    
    if (isAdClosed === 'true' && adBanner) {
        adBanner.style.display = 'none';
        adBanner.classList.add('hidden');
    }
    
    // Close ad when X button is clicked
    if (closeAdBtn && adBanner) {
        closeAdBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering parent click events
            
            // Add fade-out animation class
            adBanner.classList.add('fade-out');
            
            // After animation completes, hide the ad
            setTimeout(() => {
                adBanner.style.display = 'none';
                adBanner.classList.add('hidden');
                // Save to localStorage so ad stays closed on page refresh
                localStorage.setItem('gigflow_ad_closed', 'true');
            }, 400);
        });
    }
    
    // Optional: Click on ad banner (redirect or show info)
    if (adBanner) {
        adBanner.addEventListener('click', (e) => {
            // Don't trigger if clicking the close button
            if (e.target.closest('.ad-close-btn')) return;
            
            // Demo action - can be replaced with actual promotion link
            console.log('[GigFlow.uz] Ad clicked - Promotion page');
            alert('🎉 Special offer: Get 20% off your first hire! Visit our promotions page.');
        });
    }
    
    // ----- 2. LANGUAGE SUPPORT FOR FOOTER -----
    // Footer translations (extends existing system)
    const footerTranslations = {
        en: {
            footer_desc: "GigFlow connects workers and clients easily",
            footer_links: "Links",
            footer_contact: "Contact",
            link_home: "Home",
            link_jobs: "Find Jobs",
            link_workers: "Find Workers",
            link_about: "About",
            copyright: "All rights reserved."
        },
        uz: {
            footer_desc: "GigFlow ishchilar va mijozlarni oson bog'laydi",
            footer_links: "Havolalar",
            footer_contact: "Aloqa",
            link_home: "Bosh sahifa",
            link_jobs: "Ish topish",
            link_workers: "Ishchi topish",
            link_about: "Biz haqimizda",
            copyright: "Barcha huquqlar himoyalangan."
        },
        ru: {
            footer_desc: "GigFlow легко соединяет работников и клиентов",
            footer_links: "Ссылки",
            footer_contact: "Контакты",
            link_home: "Главная",
            link_jobs: "Найти работу",
            link_workers: "Найти работников",
            link_about: "О нас",
            copyright: "Все права защищены."
        }
    };
    
    // Function to get current language from header (if exists)
    function getCurrentLanguage() {
        // Check for active language button in header
        const activeDesktop = document.querySelector('.language-switcher .lang-option.active-lang');
        if (activeDesktop) {
            return activeDesktop.getAttribute('data-lang');
        }
        const activeMobile = document.querySelector('.mobile-lang-btn.active-mobile-lang');
        if (activeMobile) {
            return activeMobile.getAttribute('data-lang');
        }
        return 'en'; // default
    }
    
    // Function to update footer texts based on selected language
    function updateFooterLanguage(lang) {
        const trans = footerTranslations[lang];
        if (!trans) return;
        
        // Update all elements with data-lang attributes inside footer
        const footerElements = document.querySelectorAll('.gigflow-footer [data-lang]');
        footerElements.forEach(el => {
            const key = el.getAttribute('data-lang');
            if (trans[key]) {
                el.textContent = trans[key];
            }
        });
        
        // Update footer description specifically (handles the paragraph)
        const footerDesc = document.querySelector('.footer-description');
        if (footerDesc && trans.footer_desc) {
            footerDesc.textContent = trans.footer_desc;
        }
        
        // Update footer titles
        const footerTitles = document.querySelectorAll('.footer-title');
        if (footerTitles.length >= 2) {
            const linksTitle = footerTitles[0];
            const contactTitle = footerTitles[1];
            if (linksTitle && trans.footer_links) linksTitle.textContent = trans.footer_links;
            if (contactTitle && trans.footer_contact) contactTitle.textContent = trans.footer_contact;
        }
        
        // Update copyright text
        const copyrightSpan = document.querySelector('.footer-bottom span[data-lang="copyright"]');
        if (copyrightSpan && trans.copyright) {
            copyrightSpan.textContent = trans.copyright;
        }
    }
    
    // Initial update (get current language from header)
    const initialLang = getCurrentLanguage();
    updateFooterLanguage(initialLang);
    
    // Listen for language changes from header buttons
    const allLangTriggers = document.querySelectorAll('.lang-option, .mobile-lang-btn');
    allLangTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            // Small delay to ensure header language has updated
            setTimeout(() => {
                const newLang = getCurrentLanguage();
                updateFooterLanguage(newLang);
            }, 50);
        });
    });
    
    // Observe language changes via MutationObserver (for dynamic updates)
    const langContainer = document.querySelector('.language-switcher');
    if (langContainer) {
        const observer = new MutationObserver(() => {
            const currentLang = getCurrentLanguage();
            updateFooterLanguage(currentLang);
        });
        observer.observe(langContainer, { attributes: true, childList: true, subtree: true });
    }
    
    // ----- 3. ADDITIONAL FOOTER INTERACTIONS -----
    // Smooth scroll for footer links (optional, enhances UX)
    const footerLinks = document.querySelectorAll('.footer-links a, .footer-contact-list a');
    footerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Only handle internal hash links (if any)
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
    
    // Optional: Add year to copyright dynamically
    const copyrightElement = document.querySelector('.footer-bottom p');
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        const copyrightText = copyrightElement.innerHTML;
        if (copyrightText.includes('2025')) {
            copyrightElement.innerHTML = copyrightText.replace('2025', currentYear);
        }
    }
    
    // ----- 4. AD BANNER RESIZE HANDLER (maintains position on window resize) -----
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Ensure ad banner stays within viewport boundaries
            if (adBanner && adBanner.style.display !== 'none') {
                const rect = adBanner.getBoundingClientRect();
                const viewportWidth = window.innerWidth;
                const viewportHeight = window.innerHeight;
                
                // Adjust position if ad goes out of bounds
                if (rect.right > viewportWidth) {
                    adBanner.style.right = '16px';
                }
                if (rect.bottom > viewportHeight) {
                    adBanner.style.bottom = '16px';
                }
            }
        }, 150);
    });
    
    // Log that footer and ad system are ready
    console.log('[GigFlow.uz] Footer and advertisement system initialized');
});