// Global state
let currentStep = 1;
const campaignData = {
    name: '',
    objective: '',
    budget: '',
    startDate: '',
    endDate: '',
    audience: '',
    creatives: [],
    adCopy: {
        primaryText: '',
        headline: '',
        description: '',
        cta: 'Learn More',
        url: ''
    }
};

document.addEventListener('DOMContentLoaded', function() {
    initializeObjectiveCards();
    initializeTabs();
    initializeFormListeners();
    initializeDeviceSelector();
    initializeFileUpload();
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('startDate').value = today;
});

function initializeObjectiveCards() {
    const cards = document.querySelectorAll('.objective-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            cards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            campaignData.objective = this.dataset.objective;
        });
    });
}

function initializeTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const parent = this.closest('.audience-tabs') || this.closest('.creative-tabs');
            parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const tabName = this.dataset.tab;
            const container = parent.nextElementSibling;
            let currentElement = container;
            while (currentElement) {
                if (currentElement.classList && currentElement.classList.contains('tab-content')) {
                    currentElement.classList.remove('active');
                    if (currentElement.id === tabName + '-tab') {
                        currentElement.classList.add('active');
                    }
                }
                currentElement = currentElement.nextElementSibling;
            }
        });
    });
}

function initializeFormListeners() {
    const nameInput = document.getElementById('campaignName');
    if (nameInput) {
        nameInput.addEventListener('input', function() {
            campaignData.name = this.value;
            updatePreview();
        });
    }
    const dailyBudget = document.getElementById('dailyAmount');
    if (dailyBudget) {
        dailyBudget.addEventListener('input', function() {
            if (document.getElementById('dailyBudget').checked) {
                campaignData.budget = '$' + this.value + '/day';
                updatePreview();
            }
        });
    }
    const primaryText = document.getElementById('primaryText');
    if (primaryText) {
        primaryText.addEventListener('input', function() {
            campaignData.adCopy.primaryText = this.value;
            updateCharCount(this, 125);
            updatePreview();
        });
    }
    const headline = document.getElementById('headline');
    if (headline) {
        headline.addEventListener('input', function() {
            campaignData.adCopy.headline = this.value;
            updateCharCount(this, 40);
            updatePreview();
        });
    }
}

function updateCharCount(input, maxLength) {
    const charCount = input.parentElement.querySelector('.char-count');
    if (charCount) {
        charCount.textContent = input.value.length + '/' + maxLength;
    }
}

function initializeDeviceSelector() {
    const deviceBtns = document.querySelectorAll('.device-btn');
    deviceBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            deviceBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function initializeFileUpload() {
    const fileInput = document.getElementById('fileInput');
    if (fileInput) {
        fileInput.addEventListener('change', function() {
            handleFiles(this.files);
        });
    }
}

function handleFiles(files) {
    Array.from(files).forEach(file => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                campaignData.creatives.push(e.target.result);
                updatePreview();
            };
            reader.readAsDataURL(file);
        }
    });
}

function nextStep() {
    if (!validateStep(currentStep)) return;
    const currentStepEl = document.querySelector('.progress-step[data-step="' + currentStep + '"]');
    if (currentStepEl) {
        currentStepEl.classList.add('completed');
        currentStepEl.classList.remove('active');
    }
    document.getElementById('step' + currentStep).classList.remove('active');
    currentStep++;
    const nextStepEl = document.querySelector('.progress-step[data-step="' + currentStep + '"]');
    if (nextStepEl) nextStepEl.classList.add('active');
    document.getElementById('step' + currentStep).classList.add('active');
    if (currentStep === 4) {
        updatePreview();
        document.getElementById('publishBtn').disabled = false;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevStep() {
    const currentStepEl = document.querySelector('.progress-step[data-step="' + currentStep + '"]');
    if (currentStepEl) currentStepEl.classList.remove('active');
    document.getElementById('step' + currentStep).classList.remove('active');
    currentStep--;
    const prevStepEl = document.querySelector('.progress-step[data-step="' + currentStep + '"]');
    if (prevStepEl) {
        prevStepEl.classList.add('active');
        prevStepEl.classList.remove('completed');
    }
    document.getElementById('step' + currentStep).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function validateStep(step) {
    if (step === 1) {
        const name = document.getElementById('campaignName').value;
        const objective = document.querySelector('.objective-card.selected');
        const budget = document.getElementById('dailyAmount').value;
        if (!name) { alert('Please enter a campaign name'); return false; }
        if (!objective) { alert('Please select a campaign objective'); return false; }
        if (!budget) { alert('Please enter a budget amount'); return false; }
        return true;
    }
    if (step === 3) {
        const primaryText = document.getElementById('primaryText').value;
        const headline = document.getElementById('headline').value;
        if (!primaryText) { alert('Please enter primary ad text'); return false; }
        if (!headline) { alert('Please enter a headline'); return false; }
        return true;
    }
    return true;
}

function updatePreview() {
    const previewName = document.getElementById('previewName');
    if (previewName) previewName.textContent = campaignData.name || '-';
    const previewObjective = document.getElementById('previewObjective');
    if (previewObjective) {
        previewObjective.textContent = campaignData.objective ?
            campaignData.objective.charAt(0).toUpperCase() + campaignData.objective.slice(1) : '-';
    }
    const previewBudget = document.getElementById('previewBudget');
    if (previewBudget) previewBudget.textContent = campaignData.budget || '-';

    const primaryText = campaignData.adCopy.primaryText || 'Your ad copy will appear here...';
    const headline = campaignData.adCopy.headline || 'Your Headline';
    const cta = campaignData.adCopy.cta || 'Learn More';

    const previewPrimaryText = document.getElementById('previewPrimaryText');
    if (previewPrimaryText) previewPrimaryText.textContent = primaryText;
    const previewHeadline1 = document.getElementById('previewHeadline1');
    if (previewHeadline1) previewHeadline1.textContent = headline;
    const previewCTA1 = document.getElementById('previewCTA1');
    if (previewCTA1) previewCTA1.textContent = cta;

    if (campaignData.creatives.length > 0) {
        const img1 = document.getElementById('previewImage1');
        if (img1) img1.src = campaignData.creatives[0];
    }
}

function launchCampaign() {
    const campaignId = Math.random().toString(36).substr(2, 9).toUpperCase();
    const campaignIdEl = document.getElementById('campaignId');
    if (campaignIdEl) campaignIdEl.textContent = campaignId;
    document.getElementById('successModal').classList.add('active');
    createConfetti();
}

function closeModal() {
    document.getElementById('successModal').classList.remove('active');
}

function createConfetti() {
    const colors = ['#1877F2', '#42B72A', '#FF6B6B', '#4ECDC4', '#FFD93D'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = 'position:fixed;width:10px;height:10px;background:' +
            colors[Math.floor(Math.random() * colors.length)] +
            ';left:' + Math.random() * 100 + '%;top:-10px;opacity:1;z-index:10000;pointer-events:none;transition:all 3s ease-out';
        document.body.appendChild(confetti);
        setTimeout(() => {
            confetti.style.top = '100vh';
            confetti.style.opacity = '0';
        }, 100);
        setTimeout(() => confetti.remove(), 3100);
    }
}
