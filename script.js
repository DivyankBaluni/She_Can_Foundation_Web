
/* ── Navbar scroll effect ──────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── Hamburger menu ──────────────────────────── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

/* ── Scroll Reveal ───────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── Smooth anchor links ─────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

/* ── Form validation & submission ────────────── */
const form = document.getElementById('contact-form');
const toast = document.getElementById('toast');

function showError(id, inputId) {
    document.getElementById(id).classList.add('show');
    document.getElementById(inputId).classList.add('invalid');
}
function clearError(id, inputId) {
    document.getElementById(id).classList.remove('show');
    document.getElementById(inputId).classList.remove('invalid');
}
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// Real-time clearing on input
['name', 'email', 'message'].forEach(field => {
    document.getElementById(field).addEventListener('input', () => {
        clearError(`${field}-error`, field);
    });
});

form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name) { showError('name-error', 'name'); valid = false; }
    else clearError('name-error', 'name');

    if (!email || !isValidEmail(email)) { showError('email-error', 'email'); valid = false; }
    else clearError('email-error', 'email');

    if (!message) { showError('message-error', 'message'); valid = false; }
    else clearError('message-error', 'message');

    if (!valid) return;

    // Simulate submit
    const btn = document.getElementById('submit-btn');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    btn.style.opacity = '0.65';

    setTimeout(() => {
        form.reset();
        btn.textContent = 'Send Message →';
        btn.disabled = false;
        btn.style.opacity = '';

        // Show toast
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4000);
    }, 1200);
});