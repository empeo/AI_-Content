// script.js
document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Navbar Scroll Effect
    // ==========================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 2. Mobile Menu Toggle
    // ==========================================
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navToggle.classList.toggle('open');
            mobileMenu.classList.toggle('open');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navToggle.classList.remove('open');
                mobileMenu.classList.remove('open');
            }
        });

        // Close menu when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('open');
                mobileMenu.classList.remove('open');
            });
        });
    }

    // ==========================================
    // 3. Episode Filtering System
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const episodeCards = document.querySelectorAll('.episode-card');
    const sectionDividers = document.querySelectorAll('.section-divider');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Set active class on buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Filter cards
            episodeCards.forEach(card => {
                const cardSection = card.getAttribute('data-section');
                if (filterValue === 'all' || cardSection === filterValue) {
                    card.style.display = 'flex';
                    // Re-trigger scroll reveal calculation
                    card.classList.add('active');
                } else {
                    card.style.display = 'none';
                }
            });

            // Filter section dividers (Only show them if "all" is selected)
            sectionDividers.forEach(divider => {
                if (filterValue === 'all') {
                    divider.style.display = 'block';
                } else {
                    divider.style.display = 'none';
                }
            });
        });
    });

    // ==========================================
    // 4. Dynamic Copy Code Buttons
    // ==========================================
    const codeBlocks = document.querySelectorAll('.ep-code');
    
    codeBlocks.forEach(block => {
        const pre = block.querySelector('pre');
        const code = block.querySelector('code');
        
        if (pre && code) {
            // Create copy button
            const copyBtn = document.createElement('button');
            copyBtn.className = 'copy-btn';
            copyBtn.textContent = 'نسخ الكود';
            
            // Absolute positioning inside pre container
            pre.style.position = 'relative';
            block.appendChild(copyBtn);
            
            copyBtn.addEventListener('click', () => {
                const textToCopy = code.innerText;
                
                navigator.clipboard.writeText(textToCopy).then(() => {
                    copyBtn.textContent = 'تم النسخ! ✓';
                    copyBtn.style.backgroundColor = 'var(--color-primary)';
                    copyBtn.style.color = '#080c14';
                    
                    setTimeout(() => {
                        copyBtn.textContent = 'نسخ الكود';
                        copyBtn.style.backgroundColor = '';
                        copyBtn.style.color = '';
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                    copyBtn.textContent = 'خطأ! ❌';
                });
            });
        }
    });

    // ==========================================
    // 5. Scroll Reveal Effect (IntersectionObserver)
    // ==========================================
    // Dynamically add reveal class to section elements to keep HTML clean
    const elementsToReveal = document.querySelectorAll(
        '.philosophy-card, .section-card, .episode-card, .reel-card, .project-card, .exam-q, .timeline-month, .section-header'
    );
    
    elementsToReveal.forEach(el => {
        el.classList.add('reveal');
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    elementsToReveal.forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================
    // 6. Navigation Link Active State on Scroll
    // ==========================================
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let currentSection = '';
        
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop;
            const sectionHeight = sec.clientHeight;
            // Highlight a bit earlier before entering section fully
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
});
