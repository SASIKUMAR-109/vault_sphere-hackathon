// ============================================
// SOIL SELECTION PAGE - State Management & Logic
// ============================================

/**
 * STATE MANAGEMENT USING LOCALSTORAGE
 * 
 * Structure:
 * - formProgress: {
 *     district: 'Hyderabad',
 *     soil: 'black_soil',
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
    console.log('Soil Selection Page Loaded');
    console.log('Current form progress:', formProgress);
    
    // Initialize page
    initializePage();
    setupEventListeners();
    displaySelectedDistrict();
});

// ============================================
// 3. PAGE INITIALIZATION
// ============================================

function initializePage() {
    // Load and apply saved language
    applyLanguage(formProgress.language);
    
    // Restore previously selected soil type if exists
    if (formProgress.soil) {
        const soilRadio = document.querySelector(`input[value="${formProgress.soil}"]`);
        if (soilRadio) {
            soilRadio.checked = true;
            console.log('Restored soil selection:', formProgress.soil);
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
    const backBtn = document.getElementById('backBtnSoil');
    if (backBtn) {
        backBtn.addEventListener('click', handleBackClick);
    }
    
    // Soil form submission
    const soilForm = document.getElementById('soilForm');
    if (soilForm) {
        soilForm.addEventListener('submit', handleSoilSubmit);
    }
    
    // Soil radio change for visual feedback
    const soilRadios = document.querySelectorAll('.soil-radio');
    soilRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            console.log('Soil selected:', this.value);
        });
    });
}

// ============================================
// 4. DISPLAY FUNCTIONS
// ============================================

function displaySelectedDistrict() {
    const districtElement = document.getElementById('selectedDistrict');
    if (districtElement && formProgress.district) {
        districtElement.textContent = formProgress.district;
    } else if (districtElement) {
        districtElement.textContent = 'No district selected';
    }
}

// ============================================
// 5. EVENT HANDLERS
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
}

function handleBackClick() {
    console.log('Back button clicked');
    // Redirect to soil selection page
    // In a real app, you'd use routing. For now, we'll redirect to index.html
    window.location.href = 'index.html#soil-selection';
    // Or if using a single-page app, emit event or call router
}

function handleSoilSubmit(e) {
    e.preventDefault();
    console.log('Soil form submitted');
    
    // Get selected soil type
    const selectedSoil = document.querySelector('input[name="soil"]:checked');
    
    if (!selectedSoil) {
        alert('Please select a soil type');
        return;
    }
    
    // Save soil selection
    formProgress.soil = selectedSoil.value;
    saveFormProgress(formProgress);
    
    console.log('Soil saved:', formProgress.soil);
    console.log('Complete progress:', formProgress);
    
    // Navigate to season selection page
    window.location.href = 'season-selection.html';
}

// ============================================
// 6. TRANSLATION MANAGEMENT
// ============================================

function applyLanguage(lang) {
    console.log('Applying language:', lang);
    
    // Update all elements with data-en and data-te attributes
    const elements = document.querySelectorAll('[data-en][data-te]');
    elements.forEach(element => {
        const text = lang === 'en' ? element.dataset.en : element.dataset.te;
        
        // For labels and text nodes
        if (element.classList.contains('step-label') || 
            element.classList.contains('selected-label') ||
            element.classList.contains('soil-title') ||
            element.classList.contains('soil-subtitle') ||
            element.classList.contains('soil-name') ||
            element.classList.contains('soil-description')) {
            element.textContent = text;
        }
        // For buttons and elements with span children
        else if (element.tagName === 'BUTTON' || element.tagName === 'SPAN') {
            element.textContent = text;
        }
    });
    
    // Update button text with icons
    updateButtonText(lang);
}

function updateButtonText(lang) {
    const backBtn = document.getElementById('backBtnSoil');
    const nextBtn = document.querySelector('.next-btn-soil');
    
    if (backBtn) {
        const icon = '<i class="fas fa-arrow-left"></i>';
        const text = lang === 'en' ? 'Back' : 'వెనుకకు';
        backBtn.innerHTML = `${icon}<span>${text}</span>`;
    }
    
    if (nextBtn) {
        const text = lang === 'en' ? 'Next' : 'తరువాత';
        const icon = '<i class="fas fa-arrow-right"></i>';
        nextBtn.innerHTML = `<span>${text}</span>${icon}`;
    }
}

// ============================================
// 7. UTILITY FUNCTIONS
// ============================================

/**
 * Export Form State
 * Get current form progress data
 */
function exportFormState() {
    return {
        ...formProgress,
        timestamp: new Date().toISOString()
    };
}

/**
 * Clear Form Data
 * Reset all saved data in localStorage
 */
function clearFormData() {
    localStorage.removeItem('farmerFormProgress');
    formProgress = getFormProgress();
    console.log('Form data cleared');
}

/**
 * Validate Form
 * Check if required fields are filled
 */
function validateForm() {
    const soilSelected = document.querySelector('input[name="soil"]:checked');
    return {
        isValid: soilSelected && formProgress.district,
        errors: {
            district: !formProgress.district ? 'District not selected' : null,
            soil: !soilSelected ? 'Soil type not selected' : null
        }
    };
}

// ============================================
// 8. DEBUG HELPERS (Remove in production)
// ============================================

// Log current state
function logState() {
    console.log('=== Current State ===');
    console.log('District:', formProgress.district);
    console.log('Soil:', formProgress.soil);
    console.log('Language:', formProgress.language);
    console.log('localStorage:', localStorage.getItem('farmerFormProgress'));
}

// Make available globally for debugging
window.debugFormProgress = {
    getState: getFormProgress,
    saveState: saveFormProgress,
    exportState: exportFormState,
    clearData: clearFormData,
    validate: validateForm,
    logState: logState
};

console.log('Debug commands available - use window.debugFormProgress.logState() to inspect');
