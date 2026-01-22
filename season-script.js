// ============================================
// SEASON SELECTION PAGE - State Management & Logic
// ============================================

/**
 * STATE MANAGEMENT USING LOCALSTORAGE
 * 
 * Structure:
 * - formProgress: {
 *     district: 'Hyderabad',
 *     soil: 'black_soil',
 *     season: 'kharif',
 *     language: 'en'
 *   }
 */

// ============================================
// 1. INITIALIZATION & STATE MANAGEMENT
// ============================================

// Get or initialize form progress from localStorage
function getFormProgress() {
    const stored = localStorage.getItem('farmerFormProgress');
    return stored ? JSON.parse(stored) : {
        district: null,
        soil: null,
        season: null,
        language: 'en'
    };
}

// Save form progress to localStorage
function saveFormProgress(data) {
    localStorage.setItem('farmerFormProgress', JSON.stringify(data));
    console.log('Form progress saved:', data);
}

// Get current form progress
let formProgress = getFormProgress();

// Season translations
const seasonTranslations = {
    en: {
        'kharif': 'Kharif (Monsoon)',
        'rabi': 'Rabi (Winter)',
        'summer': 'Summer',
        'zaid': 'Zaid (Short Season)'
    },
    te: {
        'kharif': 'ఖరీఫ్ (మానసూన్)',
        'rabi': 'రబీ (శీతకాలం)',
        'summer': 'వేసవి',
        'zaid': 'జైద్ (చిన్న సీజన్)'
    }
};

// Soil type translations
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

// ============================================
// 2. DOM ELEMENTS & EVENT LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('Season Selection Page Loaded');
    console.log('Current form progress:', formProgress);
    
    // Check if user reached this page correctly
    validateNavigation();
    
    // Initialize page
    initializePage();
    setupEventListeners();
    displaySelectedInfo();
});

// ============================================
// 3. NAVIGATION VALIDATION
// ============================================

function validateNavigation() {
    // Check if district and soil are selected
    if (!formProgress.district || !formProgress.soil) {
        console.warn('Missing required data. Redirecting to start...');
        alert('Please complete all previous steps first.');
        window.location.href = 'index.html';
    }
}

// ============================================
// 4. PAGE INITIALIZATION
// ============================================

function initializePage() {
    // Load and apply saved language
    applyLanguage(formProgress.language);
    
    // Restore previously selected season if exists
    if (formProgress.season) {
        const seasonRadio = document.querySelector(`input[value="${formProgress.season}"]`);
        if (seasonRadio) {
            seasonRadio.checked = true;
            console.log('Restored season selection:', formProgress.season);
        }
    }
}

function setupEventListeners() {
    // Language toggle
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', handleLanguageChange);
    });
    
    // Back button
    const backBtn = document.getElementById('backBtnSeason');
    if (backBtn) {
        backBtn.addEventListener('click', handleBackClick);
    }
    
    // Season form submission
    const seasonForm = document.getElementById('seasonForm');
    if (seasonForm) {
        seasonForm.addEventListener('submit', handleSeasonSubmit);
    }
    
    // Season radio change for visual feedback
    const seasonRadios = document.querySelectorAll('.season-radio');
    seasonRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            console.log('Season selected:', this.value);
        });
    });
}

// ============================================
// 5. DISPLAY FUNCTIONS
// ============================================

function displaySelectedInfo() {
    // Display selected district
    const districtElement = document.getElementById('selectedDistrict');
    if (districtElement && formProgress.district) {
        districtElement.textContent = formProgress.district;
    }
    
    // Display selected soil type
    const soilElement = document.getElementById('selectedSoil');
    if (soilElement && formProgress.soil) {
        const soilName = soilTranslations[formProgress.language][formProgress.soil] || formProgress.soil;
        soilElement.textContent = soilName;
    }
}

// ============================================
// 6. EVENT HANDLERS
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
    formProgress.language = lang;
    saveFormProgress(formProgress);
    
    // Apply translations
    applyLanguage(lang);
    
    // Update displayed soil name
    displaySelectedInfo();
}

function handleBackClick() {
    console.log('Back button clicked');
    window.location.href = 'soil-selection.html';
}

function handleSeasonSubmit(e) {
    e.preventDefault();
    console.log('Season form submitted');
    
    // Get selected season
    const selectedSeason = document.querySelector('input[name="season"]:checked');
    
    if (!selectedSeason) {
        alert('Please select a season');
        return;
    }
    
    // Save season selection
    formProgress.season = selectedSeason.value;
    saveFormProgress(formProgress);
    
    console.log('Season saved:', formProgress.season);
    console.log('Complete progress:', formProgress);
    
    // Prepare data for recommendations
    prepareRecommendationsData();
}

function prepareRecommendationsData() {
    const recommendationData = {
        name: formProgress.name || 'Farmer',
        district: formProgress.district,
        soil: formProgress.soil,
        season: formProgress.season,
        language: formProgress.language,
        timestamp: new Date().toISOString()
    };
    
    // Save recommendations data
    localStorage.setItem('recommendationData', JSON.stringify(recommendationData));
    
    console.log('=== FORM COMPLETE ===');
    console.log('Name:', recommendationData.name);
    console.log('District:', recommendationData.district);
    console.log('Soil Type:', recommendationData.soil);
    console.log('Season:', recommendationData.season);
    
    // Navigate to recommendations page
    navigateToRecommendations();
}

function navigateToRecommendations() {
    console.log('Navigating to recommendations page...');
    window.location.href = 'recommendations.html';
}

// ============================================
// 7. TRANSLATION MANAGEMENT
// ============================================

function applyLanguage(lang) {
    console.log('Applying language:', lang);
    
    // Update all elements with data-en and data-te attributes
    const elements = document.querySelectorAll('[data-en][data-te]');
    elements.forEach(element => {
        const text = lang === 'en' ? element.dataset.en : element.dataset.te;
        
        if (element.classList.contains('step-label') || 
            element.classList.contains('info-label') ||
            element.classList.contains('season-title') ||
            element.classList.contains('season-subtitle') ||
            element.classList.contains('season-name') ||
            element.classList.contains('season-dates') ||
            element.classList.contains('season-description')) {
            element.textContent = text;
        } else if (element.tagName === 'SPAN') {
            element.textContent = text;
        }
    });
    
    // Update button text with icons
    updateButtonText(lang);
}

function updateButtonText(lang) {
    const backBtn = document.getElementById('backBtnSeason');
    const submitBtn = document.querySelector('.submit-btn-season');
    
    if (backBtn) {
        const icon = '<i class="fas fa-arrow-left"></i>';
        const text = lang === 'en' ? 'Back' : 'వెనుకకు';
        backBtn.innerHTML = `${icon}<span>${text}</span>`;
    }
    
    if (submitBtn) {
        const text = lang === 'en' ? 'Get Recommendations' : 'సిఫారసులను పొందండి';
        const icon = '<i class="fas fa-arrow-right"></i>';
        submitBtn.innerHTML = `<span>${text}</span>${icon}`;
    }
}

// ============================================
// 8. UTILITY FUNCTIONS
// ============================================

/**
 * Export Complete Form State
 */
function exportFormState() {
    return {
        ...formProgress,
        timestamp: new Date().toISOString()
    };
}

/**
 * Clear All Form Data
 */
function clearFormData() {
    localStorage.removeItem('farmerFormProgress');
    localStorage.removeItem('recommendationData');
    formProgress = getFormProgress();
    console.log('All form data cleared');
}

/**
 * Validate Complete Form
 */
function validateForm() {
    const seasonSelected = document.querySelector('input[name="season"]:checked');
    return {
        isValid: formProgress.district && formProgress.soil && seasonSelected,
        errors: {
            district: !formProgress.district ? 'District not selected' : null,
            soil: !formProgress.soil ? 'Soil type not selected' : null,
            season: !seasonSelected ? 'Season not selected' : null
        }
    };
}

/**
 * Get Recommendation Summary
 */
function getRecommendationSummary() {
    return {
        district: formProgress.district,
        soil: soilTranslations.en[formProgress.soil],
        season: seasonTranslations.en[formProgress.season],
        language: formProgress.language
    };
}

// ============================================
// 9. DEBUG HELPERS (Remove in production)
// ============================================

window.debugFormProgress = {
    getState: getFormProgress,
    saveState: saveFormProgress,
    exportState: exportFormState,
    clearData: clearFormData,
    validate: validateForm,
    getSummary: getRecommendationSummary,
    logState: function() {
        console.log('=== Current State ===');
        console.log('District:', formProgress.district);
        console.log('Soil:', formProgress.soil);
        console.log('Season:', formProgress.season);
        console.log('Language:', formProgress.language);
        console.log('localStorage:', localStorage.getItem('farmerFormProgress'));
    }
};

console.log('Debug commands available - use window.debugFormProgress.logState() to inspect');
