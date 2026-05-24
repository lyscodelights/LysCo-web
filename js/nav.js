/* ==========================================
   NAVEGACIÓN LYSCO
   Menú mobile y smooth scroll
   ========================================== */

const Navigation = {
    init() {
        this.bindMobileToggle();
        this.closeOnLinkClick();
        this.markActiveLink();
    },
    
    bindMobileToggle() {
        const toggle = document.getElementById('navToggle');
        const links = document.getElementById('navLinks');
        
        if (!toggle || !links) return;
        
        toggle.addEventListener('click', () => {
            links.classList.toggle('open');
            toggle.classList.toggle('open');
        });
    },
    
    closeOnLinkClick() {
        const links = document.getElementById('navLinks');
        if (!links) return;
        
        links.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                links.classList.remove('open');
            });
        });
    },
    
    markActiveLink() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const links = document.querySelectorAll('.nav-links a');
        
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPath || (currentPath === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }
};

// Reveal animations on scroll (reutilizable)
const Reveal = {
    init() {
        const observerOptions = {
            threshold: 0.12,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Navigation.init();
    Reveal.init();
});
