// JavaScript Logic for Ajai S Portfolio - Inspired by achanandhi.com

document.addEventListener('DOMContentLoaded', () => {
    initCursorGlow();
    initThemeToggle();
    initTerminal();
    initStackFilters();
    initCommandPalette();
    initCounterObserver();
    initModals();
    initCertViewerModal();
});

/* ==========================================================================
   1. AMBIENT CURSOR GLOW
   ========================================================================== */
function initCursorGlow() {
    const glow = document.getElementById('cursor-glow');
    if (!glow) return;

    window.addEventListener('mousemove', (e) => {
        glow.style.setProperty('--mouse-x', `${e.clientX}px`);
        glow.style.setProperty('--mouse-y', `${e.clientY}px`);
    });
}

/* ==========================================================================
   2. DARK / LIGHT THEME TOGGLE
   ========================================================================== */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle-btn');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    const htmlEl = document.documentElement;

    const storedTheme = localStorage.getItem('ajai-portfolio-theme') || 'dark';
    setTheme(storedTheme);

    themeBtn?.addEventListener('click', () => {
        const currentTheme = htmlEl.classList.contains('dark') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        if (theme === 'dark') {
            htmlEl.classList.add('dark');
            htmlEl.classList.remove('light');
            sunIcon?.classList.remove('hidden');
            moonIcon?.classList.add('hidden');
        } else {
            htmlEl.classList.add('light');
            htmlEl.classList.remove('dark');
            sunIcon?.classList.add('hidden');
            moonIcon?.classList.remove('hidden');
        }
        localStorage.setItem('ajai-portfolio-theme', theme);
    }
}

/* ==========================================================================
   3. INTERACTIVE TERMINAL SHELL WITH AUTO-TYPE DEMO
   ========================================================================== */
function initTerminal() {
    const form = document.getElementById('terminal-form');
    const input = document.getElementById('terminal-input');
    const outputContainer = document.getElementById('terminal-output-container');
    const terminalLog = document.getElementById('terminal-log');
    const terminalBox = document.getElementById('terminal-box');

    // Focus input on clicking anywhere in terminal box
    terminalBox?.addEventListener('click', () => {
        input?.focus();
    });

    const commands = {
        'help': `Available commands:
  • <span class="text-accent">whoami</span>          - Print actual bio & education
  • <span class="text-accent">resume</span>          - Open Ajai S Resume PDF in new tab
  • <span class="text-accent">skills</span>          - List programming languages & tech stack
  • <span class="text-accent">projects</span>        - View production projects (KB Enterprises, etc.)
  • <span class="text-accent">leetcode</span>        - Show LeetCode statistics & badges
  • <span class="text-accent">certifications</span>  - Show certificates (IBM AI, Udemy Spring Masterclass)
  • <span class="text-accent">competitions</span>    - View competitions won & debugging awards
  • <span class="text-accent">internship</span>      - Show internship experience (CodeSoft)
  • <span class="text-accent">education</span>       - Show degree details & CGPA (8.0)
  • <span class="text-accent">contact</span>         - Display email, phone & social handles
  • <span class="text-accent">theme</span>           - Toggle dark & light mode
  • <span class="text-accent">clear</span>           - Clear terminal output
  • <span class="text-accent">sudo</span>            - Admin privileges? Try it!`,

        'whoami': `<strong class="text-foreground">Ajai S</strong> — Computer Science & Engineering Undergraduate @ University College of Engineering, Villupuram (CGPA 8.0).
Creator of KB Enterprises supply-chain platform & competitive programmer (350+ LeetCode problems solved).`,

        'resume': `Opening Ajai S Resume PDF... <a href="assets/Ajai_S_Resume.pdf" target="_blank" class="text-accent underline font-bold">Click here if tab does not open automatically ↗</a>`,

        'about': `<strong class="text-foreground">Ajai S</strong> — Computer Science & Engineering Undergraduate @ University College of Engineering, Villupuram (CGPA 8.0).
Creator of KB Enterprises supply-chain platform & competitive programmer (350+ LeetCode problems solved).`,

        'skills': `<strong class="text-foreground">Technical Skill Set:</strong>
  • <span class="text-accent">Programming:</span> Java, Python, JavaScript, DSA
  • <span class="text-accent">Backend:</span> Spring Boot, Spring Security (JWT/OAuth2), REST APIs, Microservices, Node.js
  • <span class="text-accent">Frontend:</span> React, HTML5, CSS3, JavaScript (ES6+)
  • <span class="text-accent">Databases & AI:</span> PostgreSQL, MySQL, Neon DB, Spring AI
  • <span class="text-accent">Deployment:</span> Docker, Vercel, Netlify, Render, GitHub Pages`,

        'tools': `<strong class="text-foreground">Technical Skill Set:</strong>
  • <span class="text-accent">Programming:</span> Java, Python, JavaScript, DSA
  • <span class="text-accent">Backend:</span> Spring Boot, Spring Security (JWT/OAuth2), REST APIs, Microservices, Node.js
  • <span class="text-accent">Frontend:</span> React, HTML5, CSS3, JavaScript (ES6+)
  • <span class="text-accent">Databases & AI:</span> PostgreSQL, MySQL, Neon DB, Spring AI
  • <span class="text-accent">Deployment:</span> Docker, Vercel, Netlify, Render, GitHub Pages`,

        'projects': `<strong class="text-foreground">Featured Projects:</strong>
  1. <span class="text-accent font-bold">KB Enterprises (kbenterprises.shop)</span>
     Railway Pantry & Stall Supply Platform across railway routes.
  2. <span class="text-accent font-bold">E-Commerce Website with Spring AI</span>
     Full-stack platform with intelligent search & personalized recommendations.
  3. <span class="text-accent font-bold">U-Net Retinal Blood Vessel Segmentation</span>
     Deep learning image segmentation model in Python.`,

        'leetcode': `<strong class="text-foreground">LeetCode Profile analytics:</strong>
  • <span class="text-accent font-bold">Username:</span> ajaisivakumar
  • <span class="text-accent font-bold">Global Rank:</span> #362,772
  • <span class="text-accent font-bold">Total Solved:</span> 361 problems (207 Easy, 146 Med, 8 Hard)
  • <span class="text-accent font-bold">Active Streak:</span> 77 Days (Max Streak) | 230 Active Days
  • <span class="text-accent font-bold">Badges:</span> 50 Days Badge 2026, 100+ Solved Milestone
  • <span class="text-accent font-bold">Top Language:</span> Java (292 solved)`,

        'certifications': `<strong class="text-foreground">Certifications & Badges:</strong>
  1. <span class="text-accent font-bold">Getting Started with Artificial Intelligence</span> — IBM SkillsBuild (Jul 22, 2026)
  2. <span class="text-accent font-bold">Java Spring Framework, Spring Boot, Spring AI - Gen AI</span> — Udemy 55-Hour Masterclass (Jan 18, 2026)`,

        'certs': `<strong class="text-foreground">Certifications & Badges:</strong>
  1. <span class="text-accent font-bold">Getting Started with Artificial Intelligence</span> — IBM SkillsBuild (Jul 22, 2026)
  2. <span class="text-accent font-bold">Java Spring Framework, Spring Boot, Spring AI - Gen AI</span> — Udemy 55-Hour Masterclass (Jan 18, 2026)`,

        'competitions': `<strong class="text-foreground">Competitions & Paper Presentations:</strong>
  1. <span class="text-accent font-bold">1st Prize Winner — Bug Buster</span> (Infonix 2.0, UCE Villupuram)
  2. <span class="text-accent font-bold">Winner — Debugging Competition</span> (CETA v6.0, UCE Tindivanam)
  3. <span class="text-accent font-bold">Paper Presentation Winner</span> (6th Int'l Conference ICA6NT 2026, Velammal Inst. of Technology)`,

        'internship': `<strong class="text-foreground">Internship Experience:</strong>
  • <span class="text-accent font-bold">Python Development Intern @ CodeSoft</span>
    Completed task-based Python software development projects focused on scripting, modular OOP, and algorithm optimization.`,

        'education': `<strong class="text-foreground">Education Details:</strong>
  • <span class="text-accent font-bold">B.E. Computer Science & Engineering</span>
    University College of Engineering, Villupuram (CGPA: 8.0 / 10.0)`,

        'contact': `<strong class="text-foreground">Contact & Social Links:</strong>
  • <span class="text-accent">Email:</span> ajaipc405@gmail.com
  • <span class="text-accent">Phone:</span> +91 8608437930
  • <span class="text-accent">LinkedIn:</span> linkedin.com/in/ajaisivakumar
  • <span class="text-accent">GitHub:</span> github.com/ajaisivakumar
  • <span class="text-accent">LeetCode:</span> leetcode.com/u/ajaisivakumar/`,

        'sudo': `<span class="text-rose-400">Permission denied:</span> Nice try! You are not in the sudoers file. This incident will be reported to Ajai. 😉`,

        'socials': `LinkedIn: linkedin.com/in/ajaisivakumar
GitHub: github.com/ajaisivakumar
LeetCode: leetcode.com/u/ajaisivakumar/`
    };

    function runCmd(rawCmd) {
        if (!rawCmd) return;
        const cmd = rawCmd.trim().toLowerCase();
        
        const cmdEntry = document.createElement('div');
        cmdEntry.className = 'mt-2 text-foreground';
        cmdEntry.innerHTML = `<span class="text-accent font-bold">visitor@ajaisivakumar.com:~$</span> ${escapeHTML(rawCmd)}`;
        outputContainer.appendChild(cmdEntry);

        if (cmd === 'clear' || cmd === 'cls') {
            outputContainer.innerHTML = '';
        } else if (cmd === 'resume') {
            window.open('assets/Ajai_S_Resume.pdf', '_blank');
            const output = document.createElement('div');
            output.className = 'text-foreground-muted mt-1 whitespace-pre-wrap';
            output.innerHTML = commands['resume'];
            outputContainer.appendChild(output);
        } else if (cmd === 'theme') {
            document.getElementById('theme-toggle-btn')?.click();
            const output = document.createElement('div');
            output.className = 'text-accent mt-1';
            output.textContent = `Theme switched successfully.`;
            outputContainer.appendChild(output);
        } else if (commands[cmd]) {
            const output = document.createElement('div');
            output.className = 'text-foreground-muted mt-1 whitespace-pre-wrap';
            output.innerHTML = commands[cmd];
            outputContainer.appendChild(output);
        } else {
            const output = document.createElement('div');
            output.className = 'text-rose-400 mt-1';
            output.innerHTML = `command not found: <span class="font-bold">${escapeHTML(rawCmd)}</span>. Type <span class="text-accent font-bold">'help'</span> for available commands.`;
            outputContainer.appendChild(output);
        }

        if (input) input.value = '';
        if (terminalLog) terminalLog.scrollTop = terminalLog.scrollHeight;
    }

    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        runCmd(input.value);
    });

    document.querySelectorAll('.term-quick-cmd').forEach(btn => {
        btn.addEventListener('click', () => {
            runCmd(btn.textContent);
        });
    });

    // Auto-Type Welcome Demo
    setTimeout(() => {
        if (input && input.value === '') {
            const demoCmd = 'whoami';
            let i = 0;
            const typeInterval = setInterval(() => {
                if (i < demoCmd.length) {
                    input.value += demoCmd.charAt(i);
                    i++;
                } else {
                    clearInterval(typeInterval);
                    setTimeout(() => {
                        if (input.value === 'whoami') {
                            runCmd('whoami');
                        }
                    }, 600);
                }
            }, 120);
        }
    }, 1000);

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }
}

/* ==========================================================================
   4. TECH STACK FILTERING
   ========================================================================== */
function initStackFilters() {
    const filterBtns = document.querySelectorAll('.stack-filter-btn');
    const stackCards = document.querySelectorAll('.stack-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');

            filterBtns.forEach(b => {
                b.classList.remove('active-filter', 'border-accent', 'bg-accent/10', 'text-accent', 'font-semibold');
                b.classList.add('border-border', 'bg-surface', 'text-foreground-muted');
            });

            btn.classList.add('active-filter', 'border-accent', 'bg-accent/10', 'text-accent', 'font-semibold');
            btn.classList.remove('border-border', 'bg-surface', 'text-foreground-muted');

            stackCards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                if (category === 'all' || cardCat === category) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

/* ==========================================================================
   5. COMMAND PALETTE (⌘K / CTRL+K)
   ========================================================================== */
function initCommandPalette() {
    const cmdBtn = document.getElementById('cmd-palette-btn');
    const modal = document.getElementById('cmd-modal');
    const closeBtn = document.getElementById('cmd-close-btn');
    const input = document.getElementById('cmd-input');
    const list = document.getElementById('cmd-list');

    const options = [
        { label: 'View / Open Ajai S Resume PDF', url: 'assets/Ajai_S_Resume.pdf', type: 'Document' },
        { label: 'Go to Home', section: '#home', type: 'Navigation' },
        { label: 'Go to About Me', section: '#about', type: 'Navigation' },
        { label: 'Go to LeetCode Analytics', section: '#leetcode', type: 'Navigation' },
        { label: 'Go to Tech Stack', section: '#stack', type: 'Navigation' },
        { label: 'Go to Featured Projects', section: '#projects', type: 'Navigation' },
        { label: 'Go to Certifications', section: '#certifications', type: 'Navigation' },
        { label: 'Go to Competitions & Paper Presentations', section: '#competitions', type: 'Navigation' },
        { label: 'Go to Internship Experience', section: '#experience', type: 'Navigation' },
        { label: 'Go to Education', section: '#education', type: 'Navigation' },
        { label: 'Go to Contact', section: '#contact', type: 'Navigation' },
        { label: 'Verify IBM Artificial Intelligence Badge', url: 'https://www.credly.com/badges/026170f2-52d5-46e2-9e2e-39bc70231c20', type: 'Credential' },
        { label: 'Verify Udemy Java Spring AI Masterclass', url: 'https://ude.my/UC-c86dcf82-fe95-4883-bc74-9770cab67470', type: 'Credential' },
        { label: 'Visit KB Enterprises (Live App)', url: 'https://kbenterprises.shop', type: 'External Link' },
        { label: 'Visit LinkedIn Profile', url: 'https://www.linkedin.com/in/ajaisivakumar', type: 'Social' },
        { label: 'Visit LeetCode Profile', url: 'https://leetcode.com/u/ajaisivakumar/', type: 'Social' },
        { label: 'Visit GitHub Profile', url: 'https://github.com/ajaisivakumar', type: 'Social' },
        { label: 'Send Email to Ajai S', url: 'mailto:ajaipc405@gmail.com', type: 'Contact' }
    ];

    window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            openModal();
        }
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    cmdBtn?.addEventListener('click', openModal);
    closeBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    function openModal() {
        modal?.classList.remove('hidden');
        modal?.classList.add('flex');
        input?.focus();
        renderList('');
    }

    function closeModal() {
        modal?.classList.add('hidden');
        modal?.classList.remove('flex');
        if (input) input.value = '';
    }

    input?.addEventListener('input', (e) => {
        renderList(e.target.value.toLowerCase());
    });

    function renderList(query) {
        if (!list) return;
        list.innerHTML = '';

        const filtered = options.filter(opt => opt.label.toLowerCase().includes(query));

        if (filtered.length === 0) {
            list.innerHTML = `<div class="p-3 text-center text-foreground-muted">No matching results found.</div>`;
            return;
        }

        filtered.forEach(opt => {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'w-full flex items-center justify-between p-3 rounded hover:bg-background/80 hover:text-accent text-foreground text-left transition-colors font-mono text-xs cursor-pointer';
            item.innerHTML = `
                <span>${opt.label}</span>
                <span class="text-[10px] text-foreground-muted uppercase border border-border px-1.5 py-0.5 rounded">${opt.type}</span>
            `;

            item.addEventListener('click', () => {
                closeModal();
                if (opt.section) {
                    document.querySelector(opt.section)?.scrollIntoView({ behavior: 'smooth' });
                } else if (opt.url) {
                    window.open(opt.url, '_blank');
                }
            });

            list.appendChild(item);
        });
    }
}

/* ==========================================================================
   6. INTERACTIVE CERTIFICATE LIGHTBOX MODAL WITH VERCEL & MOBILE FALLBACK
   ========================================================================== */
function initCertViewerModal() {
    const modal = document.getElementById('cert-viewer-modal');
    const modalTitle = document.getElementById('cert-modal-title');
    const modalImg = document.getElementById('cert-modal-img');
    const modalPdf = document.getElementById('cert-modal-pdf');
    const modalFallback = document.getElementById('cert-modal-fallback');
    const closeBtn = document.getElementById('cert-modal-close');

    document.querySelectorAll('.view-cert-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title') || 'Certificate Viewer';
            const imgPath = btn.getAttribute('data-img');
            const pdfPath = btn.getAttribute('data-pdf');

            if (modalTitle) modalTitle.textContent = title;

            // Reset views
            if (modalImg) { modalImg.src = ''; modalImg.classList.add('hidden'); }
            if (modalPdf) { modalPdf.src = ''; modalPdf.classList.add('hidden'); }
            if (modalFallback) { modalFallback.classList.add('hidden'); modalFallback.innerHTML = ''; }

            if (imgPath) {
                if (modalImg) {
                    modalImg.src = imgPath;
                    modalImg.classList.remove('hidden');
                }
            } else if (pdfPath) {
                // PDF display with fallback button for Vercel/mobile iframe limitations
                if (modalPdf) {
                    modalPdf.src = pdfPath;
                    modalPdf.classList.remove('hidden');
                }
                if (modalFallback) {
                    modalFallback.classList.remove('hidden');
                    modalFallback.innerHTML = `
                        <div class="flex flex-col items-center gap-3 p-4 text-center">
                            <p class="font-mono text-xs text-foreground-muted">Mobile or PDF preview issue on Vercel?</p>
                            <a href="${pdfPath}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded bg-accent px-4 py-2 font-mono text-xs font-semibold text-background hover:bg-accent-hover shadow-lg">
                                Open PDF Certificate in New Tab ↗
                            </a>
                        </div>
                    `;
                }
            }

            modal?.classList.remove('hidden');
            modal?.classList.add('flex');
        });
    });

    closeBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    function closeModal() {
        modal?.classList.add('hidden');
        modal?.classList.remove('flex');
        if (modalImg) modalImg.src = '';
        if (modalPdf) modalPdf.src = '';
        if (modalFallback) { modalFallback.classList.add('hidden'); modalFallback.innerHTML = ''; }
    }
}

/* ==========================================================================
   7. STAT COUNTERS ANIMATION
   ========================================================================== */
function initCounterObserver() {
    const counters = document.querySelectorAll('.counter');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-target') || '0', 10);
                    let count = 0;
                    const speed = Math.max(1, Math.floor(target / 40));

                    const updateCount = () => {
                        count += speed;
                        if (count < target) {
                            counter.innerText = count;
                            setTimeout(updateCount, 30);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCount();
                });
            }
        });
    }, { threshold: 0.5 });

    const aboutSection = document.getElementById('about');
    if (aboutSection) observer.observe(aboutSection);
}

/* ==========================================================================
   8. MODALS MANAGEMENT & CONTACT FORM
   ========================================================================== */
function initModals() {
    // Story Modal
    const storyTrigger = document.getElementById('story-modal-trigger');
    const storyModal = document.getElementById('story-modal');
    const storyClose = document.getElementById('story-close-btn');

    storyTrigger?.addEventListener('click', () => {
        storyModal?.classList.remove('hidden');
        storyModal?.classList.add('flex');
    });

    storyClose?.addEventListener('click', () => {
        storyModal?.classList.add('hidden');
        storyModal?.classList.remove('flex');
    });

    storyModal?.addEventListener('click', (e) => {
        if (e.target === storyModal) {
            storyModal.classList.add('hidden');
            storyModal.classList.remove('flex');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    mobileMenuBtn?.addEventListener('click', () => {
        mobileMenu?.classList.toggle('hidden');
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu?.classList.add('hidden');
        });
    });

    // Contact Form Handler
    const contactForm = document.getElementById('contact-form');
    const contactStatus = document.getElementById('contact-status');

    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (contactStatus) {
            contactStatus.textContent = '✓ Message prepared! Opening email client...';
            contactStatus.classList.remove('hidden');
            
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const msg = document.getElementById('contact-message').value;

            setTimeout(() => {
                window.location.href = `mailto:ajaipc405@gmail.com?subject=Portfolio%20Contact%20from%20${encodeURIComponent(name)}&body=From:%20${encodeURIComponent(name)}%20(${encodeURIComponent(email)})%0A%0A${encodeURIComponent(msg)}`;
                contactForm.reset();
            }, 600);
        }
    });
}
