// === Mobile Menu Toggle ===
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
    menu.classList.toggle('active');
    burger.classList.toggle('active');
});

// Close menu on link click
menu.querySelectorAll('.header__link').forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('active');
        burger.classList.remove('active');
    });
});

// === Header Scroll Effect ===
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
    }
    lastScroll = currentScroll;
});

// === Phone Mask ===
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.startsWith('8')) value = '7' + value.slice(1);
        if (value.startsWith('7')) {
            let formatted = '+7';
            if (value.length > 1) formatted += ' (' + value.slice(1, 4);
            if (value.length > 4) formatted += ') ' + value.slice(4, 7);
            if (value.length > 7) formatted += '-' + value.slice(7, 9);
            if (value.length > 9) formatted += '-' + value.slice(9, 11);
            e.target.value = formatted;
        }
    });
}

// === Form Submission ===
const orderForm = document.getElementById('orderForm');
const successModal = document.getElementById('successModal');
const modalClose = document.getElementById('modalClose');
const modalBtn = document.getElementById('modalBtn');

if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate form submission
        const formData = new FormData(orderForm);
        const data = Object.fromEntries(formData);
        
        // Show success modal
        successModal.classList.add('active');
        orderForm.reset();
    });
}

// Close modal
if (modalClose) {
    modalClose.addEventListener('click', () => {
        successModal.classList.remove('active');
    });
}

if (modalBtn) {
    modalBtn.addEventListener('click', () => {
        successModal.classList.remove('active');
    });
}

// Close modal on outside click
if (successModal) {
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });
}

// === Smooth Scroll for Anchor Links ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// === Intersection Observer for Animations ===
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Apply animation to cards
document.querySelectorAll('.service-card, .advantage-card, .portfolio__item').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
});

// === UTM Parameter Tracking ===
(function() {
    const urlParams = new URLSearchParams(window.location.search);
    const utmParams = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    const utmData = {};
    
    utmParams.forEach(param => {
        const value = urlParams.get(param);
        if (value) utmData[param] = value;
    });
    
    if (Object.keys(utmData).length > 0) {
        sessionStorage.setItem('utm_data', JSON.stringify(utmData));
    }
})();
