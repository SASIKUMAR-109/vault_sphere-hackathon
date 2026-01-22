// Modal functionality
const modal = document.getElementById('startModal');
const ctaButton = document.querySelector('.cta-button');
const closeBtn = document.querySelector('.close');
const startForm = document.getElementById('startForm');

// Open modal
ctaButton.addEventListener('click', () => {
    modal.style.display = 'block';
});

// Close modal
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Handle form submission
startForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        state: document.getElementById('state').value,
        email: document.getElementById('email').value,
        timestamp: new Date().toISOString()
    };
    
    // Log form data (in production, send to server)
    console.log('Form submitted:', formData);
    
    // Show success message
    alert(`Welcome ${formData.name}! Check your email for personalized recommendations.`);
    
    // Reset form and close modal
    startForm.reset();
    modal.style.display = 'none';
});

// Language toggle
const langButtons = document.querySelectorAll('.lang-btn');
const translations = {
    en: {
        'logo': 'Crop Advisor',
        'subtitle': 'AI-Powered Crop Recommendations for Indian Farmers',
        'title': 'Smart Farming Starts Here',
        'description': 'Get personalized crop recommendations based on your soil, season, and weather conditions',
        'cta': 'Get Started',
        'crop': '25+ Crops',
        'states': 'All Indian States',
        'ai': 'AI-Powered',
        'lang': 'Telugu + English'
    },
    te: {
        'logo': 'పంట సలహదారుడు',
        'subtitle': 'భారతీయ రైతుల కోసం AI-ఆధారిత పంట సిఫారసులు',
        'title': 'స్మార్ట్ ఫార్మింగ్ ఇక్కడ ప్రారంభమవుతుంది',
        'description': 'మీ మట్టి, సీజన్ మరియు వాతావరణ పరిస్థితుల ఆధారంగా ব్యక్తిగతకృత పంట సిఫారసులను పొందండి',
        'cta': 'ప్రారంభించండి',
        'crop': '25+ పంటలు',
        'states': 'అన్ని భారతీయ రాష్ట్రాలు',
        'ai': 'AI-ఆధారిత',
        'lang': 'తెలుగు + ఇంగ్లీష్'
    }
};

langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active state
        langButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Get selected language
        const lang = btn.dataset.lang;
        
        // Update page content (basic implementation)
        console.log(`Language changed to: ${lang}`);
        
        // You can add more comprehensive translations here
        if (lang === 'te') {
            document.querySelector('.hero-title').textContent = translations.te.title;
            document.querySelector('.hero-subtitle').textContent = translations.te.description;
            document.querySelector('.cta-button').innerHTML = 
                `${translations.te.cta} <i class="fas fa-arrow-right"></i>`;
        } else {
            document.querySelector('.hero-title').textContent = translations.en.title;
            document.querySelector('.hero-subtitle').textContent = translations.en.description;
            document.querySelector('.cta-button').innerHTML = 
                `${translations.en.cta} <i class="fas fa-arrow-right"></i>`;
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation for feature badges
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe feature badges
document.querySelectorAll('.feature-badge').forEach(badge => {
    badge.style.opacity = '0';
    badge.style.transform = 'translateY(20px)';
    badge.style.transition = 'all 0.6s ease-out';
    observer.observe(badge);
});

// Track user interactions for analytics
document.addEventListener('click', (e) => {
    if (e.target.matches('.feature-badge')) {
        console.log('Feature badge clicked:', e.target.textContent);
    }
});

// Prevent double submission
let isSubmitting = false;
startForm.addEventListener('submit', (e) => {
    if (isSubmitting) {
        e.preventDefault();
        return;
    }
    isSubmitting = true;
    setTimeout(() => {
        isSubmitting = false;
    }, 2000);
});
