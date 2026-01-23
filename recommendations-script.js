// ============================================
// RECOMMENDATIONS PAGE - Crop Suggestions Logic
// ============================================

/**
 * CROP DATABASE BY SOIL TYPE & SEASON
 * Recommendations based on agricultural best practices for Indian farming
 */

const cropDatabase = {
    black_soil: {
        kharif: [
            { name: 'Cotton', telugu: 'పత్తి', duration: '120-180 days', yield: 'High', benefits: 'Disease resistant' },
            { name: 'Sugarcane', telugu: 'చెరకు', duration: '12-18 months', yield: 'Very High', benefits: 'Best soil match' },
            { name: 'Maize', telugu: 'మక్కజSS', duration: '100-120 days', yield: 'High', benefits: 'Quick harvest' },
            { name: 'Soybean', telugu: 'సోయాబీన్', duration: '90-110 days', yield: 'Medium', benefits: 'Nitrogen fixing' }
        ],
        rabi: [
            { name: 'Chickpea', telugu: 'చెక్కెర పండు', duration: '100-120 days', yield: 'Medium', benefits: 'Winter crop' },
            { name: 'Wheat', telugu: 'గమ్మ', duration: '120-140 days', yield: 'High', benefits: 'Staple crop' },
            { name: 'Linseed', telugu: 'జనవు', duration: '100-110 days', yield: 'Medium', benefits: 'Oil seed' },
            { name: 'Safflower', telugu: 'కుసుమ్ బూప్', duration: '110-130 days', yield: 'Medium', benefits: 'Oil rich' }
        ],
        summer: [
            { name: 'Mungbean', telugu: 'లుడ్డు', duration: '60-75 days', yield: 'Low', benefits: 'Quick crop' },
            { name: 'Maize', telugu: 'మక్కజSS', duration: '90-100 days', yield: 'Medium', benefits: 'With irrigation' },
            { name: 'Vegetables', telugu: 'కూరగాయలు', duration: '40-90 days', yield: 'High', benefits: 'Cash crop' }
        ],
        zaid: [
            { name: 'Mungbean', telugu: 'లుడ్డు', duration: '60-75 days', yield: 'Medium', benefits: 'Short season' },
            { name: 'Vegetables', telugu: 'కూరగాయలు', duration: '50-80 days', yield: 'High', benefits: 'High price' },
            { name: 'Maize', telugu: 'మక్కజSS', duration: '85-100 days', yield: 'Medium', benefits: 'With irrigation' }
        ]
    },
    red_soil: {
        kharif: [
            { name: 'Millets (Jowar)', telugu: 'జొన్న', duration: '90-120 days', yield: 'Medium', benefits: 'Drought resistant' },
            { name: 'Pulses (Arhar)', telugu: 'రెడ్డి', duration: '120-150 days', yield: 'Medium', benefits: 'Nitrogen rich' },
            { name: 'Maize', telugu: 'మక్కజSS', duration: '100-120 days', yield: 'Medium', benefits: 'Good yield' },
            { name: 'Groundnut', telugu: 'వేరుశనగ', duration: '90-140 days', yield: 'Medium', benefits: 'Oil seed' }
        ],
        rabi: [
            { name: 'Chickpea', telugu: 'చెక్కెర పండు', duration: '100-120 days', yield: 'Medium', benefits: 'Winter crop' },
            { name: 'Millets', telugu: 'చిన్న పండు', duration: '90-110 days', yield: 'Low', benefits: 'Nutrient rich' },
            { name: 'Sunflower', telugu: 'సూర్యకాంతి', duration: '80-100 days', yield: 'Medium', benefits: 'Oil seed' },
            { name: 'Linseed', telugu: 'జనవు', duration: '100-110 days', yield: 'Low', benefits: 'Oil rich' }
        ],
        summer: [
            { name: 'Mungbean', telugu: 'లుడ్డు', duration: '60-75 days', yield: 'Low', benefits: 'Quick harvest' },
            { name: 'Vegetables', telugu: 'కూరగాయలు', duration: '50-80 days', yield: 'Medium', benefits: 'With irrigation' }
        ],
        zaid: [
            { name: 'Groundnut', telugu: 'వేరుశనగ', duration: '75-90 days', yield: 'Low', benefits: 'Short season' },
            { name: 'Mungbean', telugu: 'లుడ్డు', duration: '60-75 days', yield: 'Medium', benefits: 'Short duration' },
            { name: 'Vegetables', telugu: 'కూరగాయలు', duration: '50-80 days', yield: 'High', benefits: 'Profitable' }
        ]
    },
    sandy_soil: {
        kharif: [
            { name: 'Groundnut', telugu: 'వేరుశనగ', duration: '90-140 days', yield: 'Good', benefits: 'Best soil match' },
            { name: 'Watermelon', telugu: 'పుష్పకలం', duration: '70-90 days', yield: 'High', benefits: 'Cash crop' },
            { name: 'Muskmelon', telugu: 'ఖర్బూజా', duration: '80-100 days', yield: 'High', benefits: 'Premium price' },
            { name: 'Vegetables', telugu: 'కూరగాయలు', duration: '60-90 days', yield: 'Medium', benefits: 'Diverse options' }
        ],
        rabi: [
            { name: 'Sunflower', telugu: 'సూర్యకాంతి', duration: '80-100 days', yield: 'Medium', benefits: 'Oil seed' },
            { name: 'Gram', telugu: 'చెక్కెర', duration: '100-120 days', yield: 'Low', benefits: 'Winter crop' },
            { name: 'Vegetables', telugu: 'కూరగాయలు', duration: '50-80 days', yield: 'Medium', benefits: 'With manure' }
        ],
        summer: [
            { name: 'Watermelon', telugu: 'పుష్పకలం', duration: '70-90 days', yield: 'High', benefits: 'Cash crop' },
            { name: 'Vegetables', telugu: 'కూరగాయలు', duration: '50-70 days', yield: 'Medium', benefits: 'Frequent irrigation' }
        ],
        zaid: [
            { name: 'Muskmelon', telugu: 'ఖర్బూజా', duration: '70-85 days', yield: 'High', benefits: 'Premium crop' },
            { name: 'Vegetables', telugu: 'కూరగాయలు', duration: '50-80 days', yield: 'High', benefits: 'Quick return' }
        ]
    },
    clay_soil: {
        kharif: [
            { name: 'Rice', telugu: 'వరి', duration: '120-150 days', yield: 'Very High', benefits: 'Water retentive' },
            { name: 'Sugarcane', telugu: 'చెరకు', duration: '12-18 months', yield: 'Very High', benefits: 'Best soil match' },
            { name: 'Cotton', telugu: 'పత్తి', duration: '120-180 days', yield: 'High', benefits: 'Good yield' },
            { name: 'Jute', telugu: 'సనుసర', duration: '120-180 days', yield: 'High', benefits: 'Fiber crop' }
        ],
        rabi: [
            { name: 'Wheat', telugu: 'గమ్మ', duration: '120-140 days', yield: 'Very High', benefits: 'Staple crop' },
            { name: 'Rice', telugu: 'వరి', duration: '100-120 days', yield: 'Very High', benefits: 'Winter rice' },
            { name: 'Gram', telugu: 'చెక్కెర', duration: '100-120 days', yield: 'Medium', benefits: 'Pulse crop' },
            { name: 'Linseed', telugu: 'జనవు', duration: '100-110 days', yield: 'Medium', benefits: 'Oil seed' }
        ],
        summer: [
            { name: 'Rice', telugu: 'వరి', duration: '90-110 days', yield: 'High', benefits: 'With irrigation' },
            { name: 'Vegetables', telugu: 'కూరగాయలు', duration: '50-80 days', yield: 'High', benefits: 'Cash crop' }
        ],
        zaid: [
            { name: 'Rice', telugu: 'వరి', duration: '80-100 days', yield: 'Medium', benefits: 'Short season' },
            { name: 'Vegetables', telugu: 'కూరగాయలు', duration: '50-80 days', yield: 'High', benefits: 'Good market' }
        ]
    }
};

// ============================================
// STATE MANAGEMENT & INITIALIZATION
// ============================================

let recommendationData = {};
let currentLanguage = 'en';

document.addEventListener('DOMContentLoaded', function() {
    console.log('Recommendations Page Loaded');

    // Initialize mobile menu functionality
    initializeMobileMenu();

    // Load data from localStorage
    loadRecommendationData();

    // Initialize page
    initializePage();
    setupEventListeners();
    displayRecommendations();
});

// Initialize mobile menu functionality
function initializeMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target) || hamburger.contains(event.target);

            if (!isClickInsideNav && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
}

function loadRecommendationData() {
    const stored = localStorage.getItem('recommendationData');
    if (stored) {
        recommendationData = JSON.parse(stored);
        console.log('Recommendation data loaded:', recommendationData);
    } else {
        console.warn('No recommendation data found. Redirecting to start...');
        alert('Please complete the form first.');
        window.location.href = 'index.html';
    }
}

function initializePage() {
    // Load and apply saved language
    const formProgress = JSON.parse(localStorage.getItem('farmerFormProgress') || '{"language":"en"}');
    currentLanguage = formProgress.language || 'en';
    applyLanguage(currentLanguage);
}

function setupEventListeners() {
    // Language toggle
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', handleLanguageChange);
    });

    // Back button
    const backBtn = document.getElementById('backBtnRecommendations');
    if (backBtn) {
        backBtn.addEventListener('click', handleBackClick);
    }

    // Start Over button
    const startOverBtn = document.getElementById('startOverBtn');
    if (startOverBtn) {
        startOverBtn.addEventListener('click', handleStartOver);
    }
}

// ============================================
// DISPLAY FUNCTIONS
// ============================================

function displayRecommendations() {
    // Display summary info
    displaySummaryInfo();

    // Get crop recommendations
    const crops = getCropRecommendations();

    // Render crop cards
    renderCropCards(crops);
}

function displaySummaryInfo() {
    document.getElementById('summaryDistrict').textContent = recommendationData.district || '-';

    const soilTranslations = {
        en: {
            'black_soil': 'Black Soil',
            'red_soil': 'Red Soil',
            'sandy_soil': 'Sandy Soil',
            'clay_soil': 'Clay Soil'
        },
        te: {
            'black_soil': 'నల్ల మట్టి',
            'red_soil': 'ఎరుక మట్టి',
            'sandy_soil': 'ఇసుకల మట్టి',
            'clay_soil': 'మట్టి మట్టి'
        }
    };

    const seasonTranslations = {
        en: {
            'kharif': 'Kharif (Monsoon)',
            'rabi': 'Rabi (Winter)',
            'summer': 'Summer',
            'zaid': 'Zaid (Short Season)'
        },
        te: {
            'kharif': 'ఖరీఫ్',
            'rabi': 'రబీ',
            'summer': 'వేసవి',
            'zaid': 'జైద్'
        }
    };

    const soilName = soilTranslations[currentLanguage][recommendationData.soil] || recommendationData.soil;
    const seasonName = seasonTranslations[currentLanguage][recommendationData.season] || recommendationData.season;

    document.getElementById('summarySoil').textContent = soilName;
    document.getElementById('summarySeason').textContent = seasonName;
}

function getCropRecommendations() {
    const soil = recommendationData.soil;
    const season = recommendationData.season;

    if (cropDatabase[soil] && cropDatabase[soil][season]) {
        return cropDatabase[soil][season];
    }

    return [];
}

function renderCropCards(crops) {
    const cropsGrid = document.getElementById('cropsGrid');
    cropsGrid.innerHTML = '';

    if (crops.length === 0) {
        cropsGrid.innerHTML = '<p class="no-crops" data-en="No recommendations available" data-te="సిఫారసులు లేవు">No recommendations available</p>';
        return;
    }

    crops.forEach((crop, index) => {
        const card = document.createElement('div');
        card.className = 'crop-card';
        card.innerHTML = `
            <div class="crop-card-header">
                <div class="crop-icon">
                    <i class="fas fa-leaf"></i>
                </div>
                <h3 class="crop-name">${currentLanguage === 'te' ? crop.telugu : crop.name}</h3>
            </div>
            <div class="crop-details">
                <div class="detail-item">
                    <span class="detail-label" data-en="Duration" data-te="వ్యవధి">Duration</span>
                    <span class="detail-value">${crop.duration}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label" data-en="Expected Yield" data-te="expected">Yield</span>
                    <span class="detail-value yield-${crop.yield.toLowerCase()}">${crop.yield}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label" data-en="Benefits" data-te="benefits">Benefits</span>
                    <span class="detail-value">${crop.benefits}</span>
                </div>
            </div>
            <div class="crop-actions">
                <button class="crop-btn" data-en="Learn More" data-te="మరిన్ని" onclick="showCropDetails('${crop.name}', '${crop.telugu}')">
                    Learn More
                </button>
            </div>
        `;
        cropsGrid.appendChild(card);
    });

    // Apply language to newly created elements
    applyLanguage(currentLanguage);
}

// ============================================
// EVENT HANDLERS
// ============================================

function handleLanguageChange(e) {
    const lang = e.target.dataset.lang;
    console.log('Changing language to:', lang);

    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');

    // Save language preference
    currentLanguage = lang;
    const formProgress = JSON.parse(localStorage.getItem('farmerFormProgress') || '{}');
    formProgress.language = lang;
    localStorage.setItem('farmerFormProgress', JSON.stringify(formProgress));

    // Re-render with new language
    displayRecommendations();
}

function handleBackClick() {
    console.log('Back button clicked');
    window.location.href = 'season-selection.html';
}

function handleStartOver() {
    console.log('Starting over...');
    localStorage.removeItem('farmerFormProgress');
    localStorage.removeItem('recommendationData');
    window.location.href = 'index.html';
}

function showCropDetails(cropName, telugu) {
    const displayName = currentLanguage === 'te' ? telugu : cropName;
    alert(`${displayName}\n\nMore details coming soon!`);
}

// ============================================
// TRANSLATION MANAGEMENT
// ============================================

function applyLanguage(lang) {
    console.log('Applying language:', lang);

    // Update all elements with data-en and data-te attributes
    const elements = document.querySelectorAll('[data-en][data-te]');
    elements.forEach(element => {
        const text = lang === 'en' ? element.dataset.en : element.dataset.te;
        if (element.textContent && !element.querySelector('[data-en]')) {
            element.textContent = text;
        }
    });

    // Update button text with icons
    updateButtonText(lang);
}

function updateButtonText(lang) {
    const backBtn = document.getElementById('backBtnRecommendations');
    const startOverBtn = document.getElementById('startOverBtn');

    if (backBtn) {
        const icon = '<i class="fas fa-arrow-left"></i>';
        const text = lang === 'en' ? 'Back' : 'వెనుకకు';
        backBtn.innerHTML = `${icon}<span>${text}</span>`;
    }

    if (startOverBtn) {
        const icon = '<i class="fas fa-redo"></i>';
        const text = lang === 'en' ? 'Start Over' : 'మరలా ప్రారంభించండి';
        startOverBtn.innerHTML = `${icon}<span>${text}</span>`;
    }
}

// ============================================
// DEBUG HELPERS
// ============================================

window.debugRecommendations = {
    getData: () => recommendationData,
    getCrops: () => getCropRecommendations(),
    logState: () => {
        console.log('=== Recommendations State ===');
        console.log('District:', recommendationData.district);
        console.log('Soil:', recommendationData.soil);
        console.log('Season:', recommendationData.season);
        console.log('Language:', currentLanguage);
        console.log('Crops:', getCropRecommendations());
    }
};

console.log('Debug commands available - use window.debugRecommendations.logState()');
