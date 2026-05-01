// GLOBAL DATA - ALL SET TO 0% & PENDING
const SUBJECTS_DATA = {
    "PATHFIT": { prelim: { progress: 0, status: "Pending" }, midterm: { progress: 0, status: "Pending" }, finals: { progress: 0, status: "Pending" } },
    "Web Systems and Technologies": { prelim: { progress: 0, status: "Pending" }, midterm: { progress: 0, status: "Pending" }, finals: { progress: 0, status: "Pending" } },
    "Human-Computer Interaction": { prelim: { progress: 0, status: "Pending" }, midterm: { progress: 0, status: "Pending" }, finals: { progress: 0, status: "Pending" } },
    "Digital Logic Design": { prelim: { progress: 0, status: "Pending" }, midterm: { progress: 0, status: "Pending" }, finals: { progress: 0, status: "Pending" } },
    "Networking": { prelim: { progress: 0, status: "Pending" }, midterm: { progress: 0, status: "Pending" }, finals: { progress: 0, status: "Pending" } },
    "The Entrepreneurial Mind": { prelim: { progress: 0, status: "Pending" }, midterm: { progress: 0, status: "Pending" }, finals: { progress: 0, status: "Pending" } },
    "Object-Oriented Programming": { prelim: { progress: 0, status: "Pending" }, midterm: { progress: 0, status: "Pending" }, finals: { progress: 0, status: "Pending" } },
    "Advanced Database Management System": { prelim: { progress: 0, status: "Pending" }, midterm: { progress: 0, status: "Pending" }, finals: { progress: 0, status: "Pending" } },
    "Platform Technologies": { prelim: { progress: 0, status: "Pending" }, midterm: { progress: 0, status: "Pending" }, finals: { progress: 0, status: "Pending" } }
};

let currentUser = localStorage.getItem('pap_currentUser') || null;
let isRegisterMode = false;

// APP INITIALIZATION
document.addEventListener('DOMContentLoaded', function() {
    // Loading animation
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
        document.getElementById('appContainer').style.display = 'block';
        
        if (currentUser) {
            loginUser(currentUser);
        }
    }, 3200);

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboard);
});

// AUTHENTICATION FUNCTIONS
function showRegister() {
    isRegisterMode = true;
    document.getElementById('loginForm').classList.add('form-hidden');
    document.getElementById('registerForm').classList.remove('form-hidden');
    document.getElementById('authTitle').textContent = '🎓 Create Your Academic Account';
}

function showLogin() {
    isRegisterMode = false;
    document.getElementById('registerForm').classList.add('form-hidden');
    document.getElementById('loginForm').classList.remove('form-hidden');
    document.getElementById('authTitle').textContent = 'Welcome to Personal Academic Portal';
}

function handleRegister() {
    const username = document.getElementById('registerUsername').value.trim();
    const password = document.getElementById('registerPassword').value.trim();

    if (!username || !password || username.length < 3) {
        showNotification('Username must be 3+ characters and password required!', 'error');
        shakeElement('registerForm');
        return;
    }

    const userKey = `pap_user_${username}`;
    if (localStorage.getItem(userKey)) {
        showNotification('Username already exists! Choose another.', 'error');
        return;
    }

    localStorage.setItem(userKey, btoa(password));
    showNotification('✅ Account created successfully! All your subjects are ready with 0% progress.', 'success');
    showLogin();
    clearForm('register');
}

function handleLogin() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!username || !password) {
        showNotification('Please enter username and password!', 'error');
        shakeElement('loginForm');
        return;
    }

    const userKey = `pap_user_${username}`;
    const storedPassword = localStorage.getItem(userKey);
    
    if (storedPassword && storedPassword === btoa(password)) {
        currentUser = username;
        localStorage.setItem('pap_currentUser', username);
        loginUser(username);
    } else {
        showNotification('Invalid username or password!', 'error');
        shakeElement('loginForm');
    }
}

function loginUser(username) {
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    document.getElementById('currentUser').textContent = username;
    
    updateDashboardStats();
    renderSubjectsGrid();
    showNotification(`Welcome back, ${username}! All subjects at 0% - Time to study! 📚`, 'success');
}

function logoutApp() {
    if (confirm('Logout and return to login screen?')) {
        currentUser = null;
        localStorage.removeItem('pap_currentUser');
        document.getElementById('dashboard').classList.add('hidden');
        document.getElementById('authScreen').classList.remove('hidden');
        showLogin();
        clearForm('login');
        showNotification('Logged out successfully', 'info');
    }
}

// DASHBOARD FUNCTIONS
function showSection(sectionName) {
    // Update active nav button
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Show active section
    document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
    document.getElementById(sectionName + 'Section').classList.add('active');
    
    // Render content if needed
    if (sectionName === 'subjects') {
        renderSubjectsGrid();
    }
}

function updateDashboardStats() {
    const totalSubjects = Object.keys(SUBJECTS_DATA).length;
    const completedPrelims = 0; // All pending
    const totalProgress = 0; // All 0%

    document.getElementById('totalSubjects').textContent = totalSubjects;
    document.getElementById('completedPrelims').textContent = completedPrelims;
    document.getElementById('avgProgress').textContent = '0%';
}

function renderSubjectsGrid() {
    const container = document.getElementById('subjectsGrid');
    container.innerHTML = '';

    Object.entries(SUBJECTS_DATA).forEach(([subjectName, terms], index) => {
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        let termsHTML = '';
        const termOrder = ['prelim', 'midterm', 'finals'];
        
        termOrder.forEach(termName => {
            const term = terms[termName];
            const termLabel = termName.charAt(0).toUpperCase() + termName.slice(1);
            const statusClass = `status-${term.status.toLowerCase().replace(' ', '-')}`;
            
            termsHTML += `
                <div class="term-section">
                    <div class="term-header">
                        <div class="term-name">${termLabel}</div>
                        <div class="term-status ${statusClass}">PENDING</div>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" data-progress="${term.progress}"></div>
                    </div>
                </div>
            `;
        });

        card.innerHTML = `
            <div class="subject-name">${subjectName}</div>
            ${termsHTML}
        `;
        
        container.appendChild(card);
    });

    // Animate progress bars (all stay at 0%)
    setTimeout(() => {
        document.querySelectorAll('.progress-bar').forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress + '%'; // All 0%
        });
    }, 500);
}

// UTILITY FUNCTIONS
function clearForm(formId) {
    const form = document.getElementById(formId);
    form.querySelectorAll('input').forEach(input => input.value = '');
}

function shakeElement(elementId) {
    const element = document.getElementById(elementId);
    element.style.animation = 'shake 0.6s cubic-bezier(0.36, 0.07, 0.19, 0.97)';
    setTimeout(() => {
        element.style.animation = '';
    }, 600);
}

function showNotification(message, type = 'info') {
    const icon = type === 'success' ? '✅' : 
                type === 'error' ? '❌' : 'ℹ️';
    
    // Enhanced notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        padding: 1.5rem 2rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        max-width: 400px;
        font-weight: 600;
        animation: slideInRight 0.4s ease-out;
    `;
    notification.textContent = `${icon} ${message}`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease-out forwards';
        setTimeout(() => notification.remove(), 400);
    }, 4000);
}

// Add notification animations to CSS via JS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
`;
document.head.appendChild(style);

function handleKeyboard(e) {
    if (e.key === 'Enter') {
        if (isRegisterMode) handleRegister();
        else handleLogin();
    }
    if (e.key === 'Escape') {
        showLogin();
    }
}

// Service Worker Registration (Optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {
            // Ignore if no sw.js
        });
    });
}

// PWA INSTALL PROMPT
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Show install button after 3 seconds
    setTimeout(() => {
        if (confirm('📱 Install Personal Academic Portal on your home screen?\n\nWorks offline!')) {
            deferredPrompt.prompt();
        }
    }, 3000);
});

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js');
}

const CACHE_NAME = 'pap-app-v1';
const urlsToCache = [
    './',
    './index.html',
    './styles.css',
    './script.js',
    './manifest.json'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});