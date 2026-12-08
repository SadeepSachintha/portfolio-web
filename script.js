document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
        });
    }

    // Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.05,
        rootMargin: "0px 0px -20px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
    
    // Projects Filtering and Search Logic
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('project-search');
    const projectCards = document.querySelectorAll('.project-card');

    let activeFilter = 'all';
    let searchQuery = '';

    function filterProjects() {
        let visibleIndex = 0;
        projectCards.forEach((card) => {
            const cardCategory = card.getAttribute('data-category');
            const cardTitle = card.querySelector('h3').textContent.toLowerCase();
            const cardDesc = card.querySelector('p').textContent.toLowerCase();
            const techTags = Array.from(card.querySelectorAll('.project-tech span'))
                .map(tag => tag.textContent.toLowerCase());
            
            const matchesCategory = activeFilter === 'all' || 
                (cardCategory && cardCategory.split(' ').includes(activeFilter));
            const matchesSearch = searchQuery === '' || 
                cardTitle.includes(searchQuery) || 
                cardDesc.includes(searchQuery) ||
                techTags.some(tag => tag.includes(searchQuery));

            if (matchesCategory && matchesSearch) {
                card.classList.remove('hide', 'stagger-0', 'stagger-1', 'stagger-2');
                card.classList.add(`stagger-${visibleIndex % 3}`);
                visibleIndex++;

                // Ensure card is active/visible if already scrolled past
                setTimeout(() => {
                    card.classList.add('active');
                }, 50);
            } else {
                card.classList.remove('stagger-0', 'stagger-1', 'stagger-2');
                card.classList.add('hide');
            }
        });
    }

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeFilter = btn.getAttribute('data-filter');
                filterProjects();
            });
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            filterProjects();
        });
    }

    // Run filterProjects once initially to strip hardcoded inline delays and apply snappy stagger
    filterProjects();

    // Form submission handling (prevent default for demo)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        let resetTimer = null;
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalNodes = btn ? Array.from(btn.childNodes).map(node => node.cloneNode(true)) : [];

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!btn) return;
            if (resetTimer) {
                clearTimeout(resetTimer);
            }

            const checkIcon = document.createElement('i');
            checkIcon.className = 'fas fa-check';
            btn.replaceChildren(document.createTextNode('Message Sent! '), checkIcon);
            btn.classList.add('btn-sent');

            resetTimer = setTimeout(() => {
                contactForm.reset();
                btn.replaceChildren(...originalNodes.map(node => node.cloneNode(true)));
                btn.classList.remove('btn-sent');
                resetTimer = null;
            }, 3000);
        });
    }
});
