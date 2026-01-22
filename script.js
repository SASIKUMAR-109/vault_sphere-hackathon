// District data for each state
const districtData = {
    andhra_pradesh: [
        'Alluri Sitharama Raju',
        'Anakapalli',
        'Anantapuramu (Anantapur)',
        'Annamayya',
        'Bapatla',
        'Chittoor',
        'Dr. B.R. Ambedkar Konaseema',
        'East Godavari',
        'Eluru',
        'Guntur',
        'Kakinada',
        'Krishna',
        'Kurnool',
        'Nandyal',
        'NTR District',
        'Palnadu',
        'Parvathipuram Manyam',
        'Prakasam',
        'Sri Potti Sriramulu Nellore',
        'Sri Sathya Sai',
        'Srikakulam',
        'Tirupati',
        'Visakhapatnam',
        'Vizianagaram',
        'West Godavari',
        'Y.S.R. Kadapa (YSR District)',
        'Markapuram (New)',
        'Madanapalle (New)',
        'Polavaram (New)'
    ],
    telangana: [
        'Adilabad',
        'Bhadradri Kothagudem',
        'Hanamkonda',
        'Hyderabad',
        'Jagtial',
        'Jangaon',
        'Jayashankar Bhupalpally',
        'Jogulamba Gadwal',
        'Kamareddy',
        'Karimnagar',
        'Khammam',
        'Kumuram Bheem Asifabad',
        'Mahabubabad',
        'Mahabubnagar',
        'Medchal–Malkajgiri',
        'Medak',
        'Mulugu',
        'Nagarkurnool',
        'Nalgonda',
        'Narayanpet',
        'Peddapalli',
        'Rajanna Sircilla',
        'Ranga Reddy',
        'Sangareddy',
        'Siddipet',
        'Suryapet',
        'Vikarabad',
        'Wanaparthy',
        'Warangal',
        'Yadadri Bhuvanagiri'
    ]
};

// State names in English and Telugu
const stateNames = {
    en: {
        andhra_pradesh: 'Andhra Pradesh',
        telangana: 'Telangana'
    },
    te: {
        andhra_pradesh: 'ఆంధ్ర ప్రదేశ్',
        telangana: 'తెలంగాణ'
    }
};

// District names in Telugu
const districtNamesTE = {
    andhra_pradesh: {
        'Alluri Sitharama Raju': 'అల్లూరి సీతారామ రాజు',
        'Anakapalli': 'అనకాపల్లి',
        'Anantapuramu (Anantapur)': 'అనంతపురం',
        'Annamayya': 'అన్నమయ్య',
        'Bapatla': 'బాపట్ల',
        'Chittoor': 'చిత్తూర్',
        'Dr. B.R. Ambedkar Konaseema': 'డాక్టర్ బి.ఆర్. అంబేడ్కర్ కోనసీమ',
        'East Godavari': 'తూర్పు గోదావరి',
        'Eluru': 'ఎలూరు',
        'Guntur': 'గుంటూర్',
        'Kakinada': 'కాకినాడ',
        'Krishna': 'కృష్ణ',
        'Kurnool': 'కర్నూల్',
        'Nandyal': 'నందyal',
        'NTR District': 'ఎన్.టి.ఆర్ జిల్లా',
        'Palnadu': 'పాలనాడు',
        'Parvathipuram Manyam': 'పర్వతీపురం మన్యం',
        'Prakasam': 'ప్రకాశం',
        'Sri Potti Sriramulu Nellore': 'శ్రీ పోట్టి శ్రీరాముల్ నెల్లూరు',
        'Sri Sathya Sai': 'శ్రీ సత్య సాయి',
        'Srikakulam': 'శ్రీకాకుళం',
        'Tirupati': 'తిరుపతి',
        'Visakhapatnam': 'విశాఖపట్నం',
        'Vizianagaram': 'విజయనగరం',
        'West Godavari': 'పశ్చిమ గోదావరి',
        'Y.S.R. Kadapa (YSR District)': 'వై.ఎస్.ఆర్. కడప',
        'Markapuram (New)': 'మార్కపురం',
        'Madanapalle (New)': 'మదనపల్లె',
        'Polavaram (New)': 'పోలవరం'
    },
    telangana: {
        'Adilabad': 'అదిలాబాద్',
        'Bhadradri Kothagudem': 'భద్రాద్రి కోథాగుడెం',
        'Hanamkonda': 'హనుమకొండ',
        'Hyderabad': 'హైదరాబాద్',
        'Jagtial': 'జగ్టియల్',
        'Jangaon': 'జంగాం',
        'Jayashankar Bhupalpally': 'జయశంకర్ భూపల్పల్లి',
        'Jogulamba Gadwal': 'జోగులాంబ గడ్వాల్',
        'Kamareddy': 'కమారెడ్డి',
        'Karimnagar': 'కారిమ్నగర్',
        'Khammam': 'ఖమ్మం',
        'Kumuram Bheem Asifabad': 'కుమారం భీమ్ అసిఫాబాద్',
        'Mahabubabad': 'మహబూబాబాద్',
        'Mahabubnagar': 'మహాబూబ్నగర్',
        'Medchal–Malkajgiri': 'మెడ్చల్-మల్కాజ్ఘిరి',
        'Medak': 'మెడక్',
        'Mulugu': 'ముళుగు',
        'Nagarkurnool': 'నాగార్కర్నూల్',
        'Nalgonda': 'నల్గొండ',
        'Narayanpet': 'నారాయణపేట్',
        'Peddapalli': 'పెద్దపల్లి',
        'Rajanna Sircilla': 'రాజన్న సిర్సిల్ల',
        'Ranga Reddy': 'రంగారెడ్డి',
        'Sangareddy': 'సంగారెడ్డి',
        'Siddipet': 'సిద్దిపేట్',
        'Suryapet': 'సూర్యపేట్',
        'Vikarabad': 'వికారాబాద్',
        'Wanaparthy': 'వనపర్థి',
        'Warangal': 'వరంగల్',
        'Yadadri Bhuvanagiri': 'యాదాద్రి భువనగిరి'
    }
};

// Store form data
let formData = {
    name: '',
    state: '',
    district: ''
};

// Get DOM elements
const modal = document.getElementById('startModal');
const ctaButton = document.querySelector('.cta-button');
const closeBtn = document.querySelector('.close');
const startForm = document.getElementById('startForm');
const districtForm = document.getElementById('districtForm');
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const backBtn = document.getElementById('backBtn');
const districtSelect = document.getElementById('district');

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded');
    
    // Open modal
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            console.log('Opening modal...');
            modal.style.display = 'block';
        });
    }

    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            console.log('Closing modal...');
            modal.style.display = 'none';
            resetForm();
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
            resetForm();
        }
    });

    // Handle step 1 form submission
    if (startForm) {
        startForm.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('Step 1 form submitted');
            
            formData.name = document.getElementById('name').value;
            formData.state = document.getElementById('state').value;
            
            console.log('Form data:', formData);
            
            // Get districts for selected state
            const stateKey = formData.state;
            const districts = districtData[stateKey] || [];
            
            console.log('Districts for state:', districts);
            
            // Get current language
            const currentLang = document.querySelector('.lang-btn.active').dataset.lang;
            
            // Populate district dropdown
            districtSelect.innerHTML = '<option value="">Choose a district...</option>';
            districts.forEach(district => {
                const option = document.createElement('option');
                option.value = district.toLowerCase().replace(/\s+/g, '_');
                
                // Display district in the selected language
                if (currentLang === 'te' && districtNamesTE[stateKey] && districtNamesTE[stateKey][district]) {
                    option.textContent = districtNamesTE[stateKey][district];
                } else {
                    option.textContent = district;
                }
                option.dataset.enName = district;
                districtSelect.appendChild(option);
            });
            
            // Show step 2, hide step 1
            step1.style.display = 'none';
            step2.style.display = 'block';
        });
    }

    // Handle step 2 form submission
    if (districtForm) {
        districtForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get the English name of the district
            const selectedOption = districtSelect.options[districtSelect.selectedIndex];
            const enName = selectedOption.dataset.enName || selectedOption.text;
            formData.district = enName;
            
            // Log complete form data
            console.log('Complete form data:', formData);
            
            // Show success message
            alert(`Welcome ${formData.name}! Your district: ${selectedOption.text}. Proceeding to soil selection...`);
            
            // Save data to localStorage
            let farmProgress = JSON.parse(localStorage.getItem('farmerFormProgress') || '{}');
            farmProgress.name = formData.name;
            farmProgress.district = formData.district;
            localStorage.setItem('farmerFormProgress', JSON.stringify(farmProgress));
            
            console.log('Data saved to localStorage:', farmProgress);
            
            // Redirect to soil selection page
            setTimeout(() => {
                window.location.href = 'soil-selection.html';
            }, 1000);
            
            // Reset form and close modal
            resetForm();
            modal.style.display = 'none';
        });
    }

    // Handle back button
    if (backBtn) {
        backBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Back button clicked');
            step2.style.display = 'none';
            step1.style.display = 'block';
        });
    }
});

// Reset form function
function resetForm() {
    startForm.reset();
    districtForm.reset();
    step1.style.display = 'block';
    step2.style.display = 'none';
    formData = {
        name: '',
        state: '',
        district: ''
    };
}

// Language toggle
document.addEventListener('DOMContentLoaded', function() {
    const langButtons = document.querySelectorAll('.lang-btn');
    const translations = {
        en: {
            'logo': 'Crop Advisor',
            'title': 'Smart Farming Starts Here',
            'description': 'Get personalized crop recommendations based on your soil, season, and weather conditions',
            'cta': 'Get Started',
            'modalTitle': 'Get Started with Crop Advisor',
            'nameLabel': 'Your Name',
            'namePlaceholder': 'Enter your full name',
            'stateLabel': 'Select Your State',
            'stateDefault': 'Choose a state...',
            'nextBtn': 'Next',
            'districtTitle': 'Select Your District',
            'districtLabel': 'Choose District',
            'districtDefault': 'Choose a district...',
            'backBtn': '← Back',
            'recommendBtn': 'Get Recommendations'
        },
        te: {
            'logo': 'పంట సలహదారుడు',
            'title': 'స్మార్ట్ ఫార్మింగ్ ఇక్కడ ప్రారంభమవుతుంది',
            'description': 'మీ మట్టి, సీజన్ మరియు వాతావరణ పరిస్థితుల ఆధారంగా ব్యక్తిగతకృత పంట సిఫారసులను పొందండి',
            'cta': 'ప్రారంభించండి',
            'modalTitle': 'పంట సలహదారుడుతో ప్రారంభించండి',
            'nameLabel': 'మీ పేరు',
            'namePlaceholder': 'మీ పూర్తి పేరు నమోదు చేయండి',
            'stateLabel': 'మీ రాష్ట్రం ఎంచుకోండి',
            'stateDefault': 'రాష్ట్రం ఎంచుకోండి...',
            'nextBtn': 'తరువాత',
            'districtTitle': 'మీ జిల్లాను ఎంచుకోండి',
            'districtLabel': 'జిల్లాను ఎంచుకోండి',
            'districtDefault': 'జిల్లాను ఎంచుకోండి...',
            'backBtn': '← వెనుకకు',
            'recommendBtn': 'సిఫారసులను పొందండి'
        }
    };

    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            langButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Get selected language
            const lang = btn.dataset.lang;
            
            // Update page content
            console.log(`Language changed to: ${lang}`);
            
            const t = translations[lang];
            
            // Update hero section
            document.querySelector('.hero-title').textContent = t.title;
            document.querySelector('.hero-subtitle').textContent = t.description;
            document.querySelector('.cta-button').innerHTML = `${t.cta} <i class="fas fa-arrow-right"></i>`;
            
            // Update step 1 modal
            const step1 = document.getElementById('step1');
            const step1Title = step1.querySelector('h2');
            if (step1Title) step1Title.textContent = t.modalTitle;
            
            const nameLabel = document.querySelector('label[for="name"]');
            if (nameLabel) nameLabel.textContent = t.nameLabel;
            
            const nameInput = document.getElementById('name');
            if (nameInput) nameInput.placeholder = t.namePlaceholder;
            
            const stateLabel = document.querySelector('label[for="state"]');
            if (stateLabel) stateLabel.textContent = t.stateLabel;
            
            const stateSelect = document.getElementById('state');
            if (stateSelect && stateSelect.options[0]) {
                stateSelect.options[0].textContent = t.stateDefault;
            }
            
            const nextBtn = step1.querySelector('button[type="submit"]');
            if (nextBtn) nextBtn.textContent = t.nextBtn;
            
            // Update step 2 modal
            const step2 = document.getElementById('step2');
            const step2Title = step2.querySelector('h2');
            if (step2Title) step2Title.textContent = t.districtTitle;
            
            const districtLabel = document.querySelector('label[for="district"]');
            if (districtLabel) districtLabel.textContent = t.districtLabel;
            
            const districtSelectElem = document.getElementById('district');
            if (districtSelectElem && districtSelectElem.options[0]) {
                districtSelectElem.options[0].textContent = t.districtDefault;
            }
            
            const backBtnElem = document.getElementById('backBtn');
            if (backBtnElem) backBtnElem.textContent = t.backBtn;
            
            const recommendBtn = step2.querySelector('button[type="submit"]');
            if (recommendBtn) recommendBtn.textContent = t.recommendBtn;
            
            // Update state options
            if (stateSelect) {
                for (let i = 1; i < stateSelect.options.length; i++) {
                    const optionValue = stateSelect.options[i].value;
                    stateSelect.options[i].textContent = stateNames[lang][optionValue];
                }
            }
            
            // Update district options if they exist
            if (districtSelectElem && districtSelectElem.options.length > 1) {
                const formData = {
                    state: stateSelect.value
                };
                for (let i = 1; i < districtSelectElem.options.length; i++) {
                    const districtText = districtSelectElem.options[i].text;
                    const stateKey = formData.state;
                    const teNameMap = districtNamesTE[stateKey];
                    if (lang === 'te' && teNameMap && teNameMap[districtText]) {
                        districtSelectElem.options[i].textContent = teNameMap[districtText];
                    }
                }
            }
        });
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
