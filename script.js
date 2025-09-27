function initThemeToggle() {
    const toggleBtn = document.getElementById('themeToggle');
    const iconEl = document.getElementById('themeIcon');
    if (!toggleBtn || !iconEl) return;

    function setTheme(theme) {
        // Set theme attribute
        document.documentElement.setAttribute('data-theme', theme);
        // Update icon
        iconEl.textContent = theme === 'dark' ? '🌙' : '🌞';
        // Save to localStorage
        localStorage.setItem('theme', theme);
        // Update meta theme-color
        document.querySelector('meta[name="theme-color"]')?.setAttribute(
            'content',
            theme === 'dark' ? '#121212' : '#ffffff'
        );
        // Force charts to update if they exist
        if (window.Chart) {
            Chart.instances.forEach(chart => {
                if (chart.config.options.responsive) {
                    chart.update('none');
                }
            });
        }
    }

    // Initial theme setup
    const saved = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const defaultTheme = saved || (prefersDark ? 'dark' : 'light');
    setTheme(defaultTheme);

    // Theme toggle click handler
    toggleBtn.addEventListener('click', () => {
        const curr = document.documentElement.getAttribute('data-theme');
        const next = curr === 'dark' ? 'light' : 'dark';
        setTheme(next);
    });

    // System theme change handler
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

function initSlideshow() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const nextBtn = document.querySelector('.slideshow-next');
    const prevBtn = document.querySelector('.slideshow-prev');
    
    if (!slides.length) return;

    let index = 0;
    let timer;

    function showSlide(idx) {
        // Remove active class from all slides and dots
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.replace('bg-white', 'bg-white/50'));

        // Calculate new index
        index = (idx + slides.length) % slides.length;
        
        // Add active class to new slide and dot
        slides[index].classList.add('active');
        dots[index].classList.replace('bg-white/50', 'bg-white');
    }

    function nextSlide() {
        showSlide(index + 1);
    }

    function prevSlide() {
        showSlide(index - 1);
    }

    // Auto advance slides every 2 seconds
    function startAutoSlide() {
        timer = setInterval(nextSlide, 2000);
    }

    // Event Listeners for arrows
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            nextSlide();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            prevSlide();
        });
    }

    // Initialize
    showSlide(0);
    startAutoSlide();
}

function initLanguageSwitcher() {
    const switcher = document.getElementById('langSwitch');
    const switcherMobile = document.getElementById('langSwitchMobile');
    const targets = document.querySelectorAll('[data-en]');
    if (!switcher) return;

    function setLang(lang) {
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        targets.forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) el.textContent = text;
        });
        [switcher, switcherMobile].forEach(btn => {
            if (btn) btn.setAttribute('data-lang', lang);
        });
        localStorage.setItem('preferred-lang', lang);
    }

    const stored = localStorage.getItem('preferred-lang') || 'en';
    setLang(stored);

    [switcher, switcherMobile].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                const curr = btn.getAttribute('data-lang');
                setLang(curr === 'en' ? 'ar' : 'en');
            });
        }
    });
}

function initMobileMenu() {
    const btn = document.getElementById('menuButton');
    const menu = document.getElementById('mobileMenu');
    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                if (menu && !menu.classList.contains('hidden')) {
                    menu.classList.add('hidden');
                }
            }
        });
    });
}

function initFadeInSection() {
    const opts = { root: null, rootMargin: '0px', threshold: 0.1 };
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, opts);
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

function initAgricultureChart() {
    const canvas = document.getElementById('agricultureChart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Agriculture-themed color palette
    const colors = {
        green: {
            primary: '#4a6741',     // Natural green
            hover: '#5b7e50',       // Lighter green
            light: 'rgba(74, 103, 65, 0.2)'
        },
        earth: {
            primary: '#8b7355',     // Warm brown
            hover: '#9c8466',       // Lighter brown
            light: 'rgba(139, 115, 85, 0.2)'
        },
        harvest: {
            primary: '#d4a373',     // Wheat
            hover: '#deb285',       // Lighter wheat
            light: 'rgba(212, 163, 115, 0.2)'
        }
    };

    // Create gradient for bars
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, colors.green.primary);
    gradient.addColorStop(1, colors.green.hover);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['2020', '2021', '2022', '2023', '2024'],
            datasets: [
                {
                    label: document.documentElement.lang === 'ar' ? 'المحاصيل الزراعية' : 'Crop Production',
                    data: [12000, 14500, 13800, 15200, 16500],
                    backgroundColor: gradient,
                    borderColor: colors.green.primary,
                    borderWidth: 2,
                    borderRadius: 6,
                    // Remove hover color changes to keep consistent colors
                    hoverBackgroundColor: gradient,
                    hoverBorderColor: colors.green.primary,
                    barPercentage: 0.7,
                    categoryPercentage: 0.8
                },
                {
                    label: document.documentElement.lang === 'ar' ? 'الصادرات الزراعية' : 'Agricultural Exports',
                    data: [8000, 9500, 11000, 12800, 14200],
                    backgroundColor: colors.earth.light,
                    borderColor: colors.earth.primary,
                    borderWidth: 2,
                    borderRadius: 6,
                    // Remove hover color changes to keep consistent colors
                    hoverBackgroundColor: colors.earth.light,
                    hoverBorderColor: colors.earth.primary,
                    barPercentage: 0.7,
                    categoryPercentage: 0.8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            animations: {
                numbers: {
                    type: 'number',
                    duration: 1000,
                    easing: 'easeInOutQuart'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'var(--border-color)',
                        drawBorder: false,
                    },
                    ticks: {
                        color: 'var(--text-secondary)',
                        padding: 10,
                        font: {
                            family: 'Tajawal',
                            size: 12
                        },
                        callback: function(value) {
                            return value.toLocaleString() + ' tons';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: 'var(--text-secondary)',
                        padding: 10,
                        font: {
                            family: 'Tajawal',
                            size: 12
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                    align: 'center',
                    labels: {
                        color: 'var(--text-primary)',
                        padding: 20,
                        font: {
                            family: 'Tajawal',
                            size: 13
                        },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'var(--bg-primary)',
                    titleColor: 'var(--text-primary)',
                    bodyColor: 'var(--text-secondary)',
                    borderColor: 'var(--border-color)',
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 8,
                    titleFont: {
                        family: 'Tajawal',
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        family: 'Tajawal',
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += context.parsed.y.toLocaleString() + ' tons';
                            return label;
                        }
                    }
                }
            }
        }
    });
}

function initDiseasesAccordion() {
    const acc = document.getElementById('diseases-accordion');
    if (!acc) return;
    const list = [
        { name: 'Gray Mold', description: 'A fungal disease that affects plants and appears as gray spots on leaves and fruits.', prevention: 'Good ventilation, avoid overwatering, use preventive fungicides.', image: 'img/Gray Mold.jpg' },
        { name: 'Powdery Mildew', description: 'A white powdery layer on leaves that leads to plant weakness.', prevention: 'Sulfur spraying, improving ventilation, removing infected leaves.', image: 'img/powdery-mildew.jpg' },
        { name: 'Fusarium Wilt', description: 'A soil-borne disease causing plant wilting and leaf yellowing.', prevention: 'Use resistant seeds, soil sterilization, crop rotation.', image: 'img/fusarium-wilt.jpg' }
    ];
    acc.innerHTML = '';
    list.forEach(d => {
        const item = document.createElement('div');
        item.className = 'accordion-item bg-stone-50 rounded-lg overflow-hidden';
        item.innerHTML = `
            <button class="w-full flex justify-between items-center p-4 text-right">
                <span class="font-medium">${d.name}</span>
                <svg class="w-5 h-5 transform transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
            </button>
            <div class="accordion-content px-4 pb-4" style="display: none;"></div>
        `;
        acc.appendChild(item);
        const btn = item.querySelector('button');
        const content = item.querySelector('.accordion-content');
        const icon = btn.querySelector('svg');
        btn.addEventListener('click', () => {
            const active = item.classList.contains('active');
            document.querySelectorAll('#diseases-accordion .accordion-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.accordion-content').style.display = 'none';
                i.querySelector('.accordion-content').innerHTML = '';
                i.querySelector('svg').style.transform = 'rotate(0deg)';
            });
            if (!active) {
                content.innerHTML = `
                    <div class="flex flex-col sm:flex-row items-start gap-4">
                        <img src="${d.image}" alt="${d.name}" class="w-full sm:w-1/3 h-32 object-cover rounded-lg">
                        <div class="flex-1">
                            <p class="text-gray-600 mb-2">${d.description}</p>
                            <p class="text-gray-600"><strong>Prevention:</strong> ${d.prevention}</p>
                        </div>
                    </div>`;
                content.style.display = 'block';
                item.classList.add('active');
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });
}

function initPlantsFilter() {
    const container = document.getElementById('plants-filter-container');
    if (!container) return;
    const input = document.getElementById('plant-search');
    const typeSelect = document.getElementById('type-filter');
    const tagBtns = container.querySelectorAll('[data-filter]');
    const grid = document.getElementById('plants-grid');
    const plants = grid.querySelectorAll('.plant-item');
    const countEl = document.getElementById('results-count');
    let active = new Set(['all']);

    function filter() {
        const q = input.value.toLowerCase();
        const type = typeSelect.value;
        let visible = 0;
        plants.forEach(p => {
            const name = p.querySelector('h3')?.textContent.toLowerCase() || '';
            const desc = p.querySelector('p')?.textContent.toLowerCase() || '';
            const pType = p.dataset.type || 'all';
            const rarity = p.dataset.rarity || 'common';
            const tags = new Set((p.dataset.tags || '').split(' '));
            if (rarity === 'rare') tags.add('rare');
            const okSearch = name.includes(q) || desc.includes(q);
            const okType = type === 'all' || pType === type;
            let okTags = false;
            if (active.has('all')) {
                okTags = true;
            } else {
                okTags = [...active].every(tag => tags.has(tag));
            }
            if (okSearch && okType && okTags) {
                p.style.display = '';
                visible++;
            } else {
                p.style.display = 'none';
            }
        });
        if (countEl) countEl.textContent = visible;
    }

    [input, typeSelect].forEach(el => {
        if (el) {
            const evt = el.tagName === 'SELECT' ? 'change' : 'input';
            el.addEventListener(evt, filter);
        }
    });

    tagBtns.forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            const tag = btn.getAttribute('data-filter');
            if (tag === 'all') {
                active.clear();
                active.add('all');
            } else {
                active.delete('all');
                if (active.has(tag)) {
                    active.delete(tag);
                    if (!active.size) active.add('all');
                } else {
                    active.add(tag);
                }
            }
            tagBtns.forEach(b => {
                const t = b.getAttribute('data-filter');
                const on = active.has(t);
                b.classList.toggle('bg-natural-green', on);
                b.classList.toggle('text-white', on);
                b.classList.toggle('text-gray-500', !on);
                b.classList.toggle('bg-white', !on);
            });
            filter();
        });
    });

    filter();
}

function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress-bar');
    const txt = document.querySelector('.scroll-percentage');
    if (!bar || !txt) return;

    // Add ARIA attributes for accessibility
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
    
    let ticking = false;
    let lastScrollPercent = 0;

    function update() {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        const roundedPercent = Math.round(percent);

        // Only update if the percentage has changed significantly (reduce DOM updates)
        if (Math.abs(lastScrollPercent - roundedPercent) >= 1) {
            // Update progress bar width with hardware acceleration
            bar.style.transform = `scaleX(${percent / 100})`;
            
            // Update ARIA attributes for screen readers
            bar.setAttribute('aria-valuenow', roundedPercent);
            bar.setAttribute('aria-label', `Page scrolled ${roundedPercent}%`);

            // Update percentage text based on language
            const lang = document.documentElement.lang;
            txt.textContent = lang === 'ar' ? 
                `تم استكشاف ${roundedPercent}٪` : 
                `${roundedPercent}% explored`;

            lastScrollPercent = roundedPercent;
        }

        // Show/hide percentage text with smooth transition
        txt.classList.toggle('visible', window.scrollY > 50);
        ticking = false;
    }

    // Use passive scroll listener for better performance
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });

    // Initial update
    update();

    // Handle window resize to recalculate scrollable area
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(update, 100);
    }, { passive: true });

    // Hide progress bar when content is too short
    function checkContentLength() {
        const isContentShort = document.documentElement.scrollHeight <= window.innerHeight;
        bar.parentElement.style.display = isContentShort ? 'none' : 'block';
        txt.style.display = isContentShort ? 'none' : 'block';
    }

    checkContentLength();
    window.addEventListener('resize', checkContentLength, { passive: true });
}

function initVirtualTour() {
    const door = document.getElementById('door-panel');
    const overlay = document.getElementById('skybox-overlay');
    const close = document.getElementById('close-btn');
    if (!door || !overlay || !close) return;

    door.addEventListener('click', () => {
        door.classList.add('open');
        setTimeout(() => {
            overlay.classList.remove('hidden');
            document.body.classList.add('no-scroll');
        }, 500);
    });

    close.addEventListener('click', () => {
        overlay.classList.add('hidden');
        door.classList.remove('open');
        document.body.classList.remove('no-scroll');
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
            close.click();
        }
    });
}

function initSplashScreen() {
    const splash = document.getElementById('splash-screen');
    if (!splash) return;

    // Prevent scroll while splash screen is visible
    document.body.style.overflow = 'hidden';

    // Safety timeout - force remove splash screen after 4 seconds maximum
    const safetyTimeout = setTimeout(() => {
        removeSplashScreen();
    }, 4000);

    // Track if resources are loaded
    let resourcesLoaded = false;
    let animationsStarted = false;

    // Function to remove splash screen
    function removeSplashScreen() {
        if (splash.classList.contains('removing')) return;
        splash.classList.add('removing');
        
        // Add hide class for fade out
        splash.classList.add('hide');
        
        // Re-enable scrolling
        document.body.style.overflow = '';
        
        // Remove from DOM after transition
        setTimeout(() => {
            splash.remove();
            clearTimeout(safetyTimeout);
        }, 300); // Reduced transition duration
    }

    // Listen for load event
    window.addEventListener('load', () => {
        resourcesLoaded = true;
        if (animationsStarted) {
            // If animations have already started, remove after a short delay
            setTimeout(removeSplashScreen, 500);
        }
    });

    // Start animations and set minimum display time
    requestAnimationFrame(() => {
        animationsStarted = true;
        
        // If resources are already loaded, schedule removal
        if (resourcesLoaded) {
            setTimeout(removeSplashScreen, 500);
        } else {
            // If resources aren't loaded yet, wait a minimum time then check again
            setTimeout(() => {
                if (resourcesLoaded) {
                    removeSplashScreen();
                } else {
                    // If still not loaded, wait for load event
                    window.addEventListener('load', removeSplashScreen);
                }
            }, 1500); // Reduced minimum time
        }
    });

    // Handle errors - remove splash screen if there's an error
    window.addEventListener('error', removeSplashScreen);
}

function initDiscoverButton() {
    const btn = document.getElementById('discoverBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
        const cards = document.querySelectorAll('.stat-card');
        const stats = document.querySelector('#statistics');
        if (stats) {
            window.scrollTo({
                top: stats.offsetTop - 100,
                behavior: 'smooth'
            });
            setTimeout(() => {
                cards.forEach((card, i) => {
                    setTimeout(() => {
                        card.style.transform = 'scale(1.1)';
                        card.style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)';
                        setTimeout(() => {
                            card.style.transform = '';
                            card.style.boxShadow = '';
                        }, 500);
                    }, i * 200);
                });
            }, 1000);
        }
    });
}

function scrollToSection(id) {
    const section = document.getElementById(id);
    const header = document.querySelector('nav');
    if (section && header) {
        const offset = header.offsetHeight + 20;
        const pos = section.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: pos, behavior: 'smooth' });
        setTimeout(() => {
            const cards = document.querySelectorAll('.stat-card');
            cards.forEach((c, i) => {
                setTimeout(() => {
                    c.classList.add('animate-bounce');
                    setTimeout(() => c.classList.remove('animate-bounce'), 1000);
                }, i * 200);
            });
        }, 800);
    }
}

document.addEventListener('click', e => {
    if (e.target.closest('.discover-more-btn')) {
        e.preventDefault();
        scrollToSection('statistics');
    }
});

function initSuggestionForm() {
    const form = document.getElementById('suggestionForm');
    if (!form) return;

    const emailInput = document.getElementById('suggestionEmail');
    const messageInput = document.getElementById('suggestionMessage');
    const emailError = document.getElementById('emailError');
    const msgError = document.getElementById('msgError');
    const statusMsg = document.getElementById('suggestionStatus');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Reset error states
        emailError.classList.add('hidden');
        msgError.classList.add('hidden');
        statusMsg.textContent = '';

        const name = document.getElementById('suggestionName').value.trim();
        const email = emailInput.value.trim();
        const message = messageInput.value.trim();

        // Validate email if provided
        if (email && !/^\S+@\S+\.\S+$/.test(email)) {
            emailError.classList.remove('hidden');
            return;
        }

        // Validate message
        if (!message) {
            msgError.classList.remove('hidden');
            return;
        }

        // Reset form and show success message
        form.reset();
        const lang = document.documentElement.lang;
        statusMsg.textContent = lang === 'ar' ? 
            '✅ تم حفظ اقتراحك بنجاح' : 
            '✅ Your suggestion has been saved successfully';
        
        // Clear success message after 3 seconds
        setTimeout(() => {
            statusMsg.textContent = '';
        }, 3000);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initSplashScreen();
    initThemeToggle();
    initSlideshow();
    initLanguageSwitcher();
    initMobileMenu();
    initFadeInSection();
    initAgricultureChart();
    initDiseasesAccordion();
    initPlantsFilter();
    initScrollProgress();
    initVirtualTour();
    initSuggestionForm();
    loadCategories();
    initializeAllCharts();
});
