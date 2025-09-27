// --- Navigation Enhancements ---
document.addEventListener('DOMContentLoaded', function() {
    // SPA Navigation logic for menu sections
    function showSection(sectionId) {
        // Hide all spa sections
        document.querySelectorAll('.spa-section').forEach(section => {
            section.style.display = 'none';
        });
        // Show target section or dashboard by default
        const targetSection = document.getElementById(sectionId) || document.getElementById('dashboard-section');
        if (targetSection) {
            targetSection.style.display = 'block';
        }
    }
    
    // Initialize dashboard as default section
    showSection('dashboard-section');
    
    // Handle SPA menu navigation
    document.querySelectorAll('.dropdown-item').forEach(item => {
        item.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const sectionId = href.substring(1);
                showSection(sectionId);
                // Close dropdown
                const dropdownMenu = document.getElementById('dropdown-menu');
                const dropdownBtn = document.getElementById('dropdown-btn');
                if (dropdownMenu && dropdownBtn) {
                    dropdownMenu.style.display = 'none';
                    dropdownBtn.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });
    
    // Dropdown menu logic for nav - Enhanced for responsiveness
    const dropdownBtn = document.getElementById('dropdown-btn');
    const dropdownMenu = document.getElementById('dropdown-menu');
    if (dropdownBtn && dropdownMenu) {
        // Toggle dropdown on button click
        dropdownBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            e.preventDefault();
            
            const isOpen = dropdownMenu.classList.contains('show');
            
            if (isOpen) {
                closeDropdown();
            } else {
                openDropdown();
            }
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
                closeDropdown();
            }
        });
        
        // Close dropdown on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && dropdownMenu.classList.contains('show')) {
                closeDropdown();
                dropdownBtn.focus(); // Return focus to button
            }
        });
        
        // Handle dropdown item clicks
        dropdownMenu.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                closeDropdown();
                
                // Handle SPA navigation
                const href = this.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const sectionId = href.substring(1);
                    showSection(sectionId);
                }
            });
        });
        
        // Touch support for mobile
        dropdownBtn.addEventListener('touchend', function(e) {
            e.preventDefault();
            dropdownBtn.click();
        });
        
        function openDropdown() {
            dropdownMenu.classList.add('show');
            dropdownBtn.setAttribute('aria-expanded', 'true');
            
            // Add overlay for mobile
            if (window.innerWidth <= 768) {
                createMobileOverlay();
            }
        }
        
        function closeDropdown() {
            dropdownMenu.classList.remove('show');
            dropdownBtn.setAttribute('aria-expanded', 'false');
            removeMobileOverlay();
        }
        
        function createMobileOverlay() {
            let overlay = document.getElementById('dropdown-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.id = 'dropdown-overlay';
                overlay.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.3);
                    z-index: 2999;
                    opacity: 0;
                    transition: opacity 0.2s ease;
                `;
                document.body.appendChild(overlay);
                
                // Fade in overlay
                setTimeout(() => overlay.style.opacity = '1', 10);
                
                overlay.addEventListener('click', closeDropdown);
            }
        }
        
        function removeMobileOverlay() {
            const overlay = document.getElementById('dropdown-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
                setTimeout(() => overlay.remove(), 200);
            }
        }
        
        // Close dropdown on window resize
        window.addEventListener('resize', function() {
            if (dropdownMenu.classList.contains('show')) {
                closeDropdown();
            }
        });
    }
    // Highlight active nav link
    const navLinks = document.querySelectorAll('.nav-buttons a');
    const current = window.location.pathname.split('/').pop().replace('.html','');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.includes(current)) {
            link.classList.add('active-nav');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('active-nav');
            link.removeAttribute('aria-current');
        }
        // Add tooltips
        if (!link.title) {
            link.title = link.textContent.trim();
        }
    });

    // Keyboard navigation for hamburger menu
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
        navToggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navToggle.click();
            }
        });
    }

    // Keyboard navigation for nav links
    navLinks.forEach(link => {
        link.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                link.click();
            }
        });
    });

    // User avatar dropdown
    const avatar = document.getElementById('user-avatar');
    if (avatar) {
        let dropdown = document.getElementById('avatar-dropdown');
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.id = 'avatar-dropdown';
            dropdown.className = 'avatar-dropdown';
            dropdown.innerHTML = `
                <ul>
                    <li><a href="#" tabindex="0">Profile</a></li>
                    <li><a href="#" tabindex="0">Settings</a></li>
                    <li><a href="#" tabindex="0">Logout</a></li>
                </ul>
            `;
            dropdown.style.display = 'none';
            avatar.parentNode.appendChild(dropdown);
        }
        avatar.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
        });
        document.addEventListener('click', function(e) {
            if (dropdown.style.display === 'block' && !dropdown.contains(e.target) && e.target !== avatar) {
                dropdown.style.display = 'none';
            }
        });
    }

    // Notification badge example (add to Premium nav)
    // Add notification bell button to navigation bar
    const mainNav = document.getElementById('main-nav');
    if (mainNav && !document.getElementById('nav-notification')) {
        const notifBtn = document.createElement('button');
        notifBtn.id = 'nav-notification';
        notifBtn.className = 'btn btn-secondary notification-bell';
        notifBtn.setAttribute('aria-label', 'Notifications');
        notifBtn.style.position = 'relative';
        notifBtn.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">notifications</span>';
        // Add badge to bell
        const notifBadge = document.createElement('span');
        notifBadge.id = 'nav-notification-badge';
        notifBadge.className = 'nav-badge';
        notifBadge.textContent = '1';
        notifBadge.setAttribute('aria-label', '1 new notification');
        notifBadge.style.position = 'absolute';
        notifBadge.style.top = '2px';
        notifBadge.style.right = '2px';
        notifBtn.appendChild(notifBadge);

        // Notification dropdown
        const notifDropdown = document.createElement('div');
        notifDropdown.id = 'notification-dropdown';
        notifDropdown.className = 'notification-dropdown';
        notifDropdown.style.display = 'none';
        notifDropdown.style.position = 'absolute';
        notifDropdown.style.top = '40px';
        notifDropdown.style.right = '0';
        notifDropdown.style.background = '#fff';
        notifDropdown.style.boxShadow = '0 2px 8px rgba(0,0,0,0.12)';
        notifDropdown.style.borderRadius = '8px';
        notifDropdown.style.minWidth = '220px';
        notifDropdown.style.zIndex = '1000';
        notifDropdown.innerHTML = `
            <div class="notif-title" style="padding:10px 16px;font-weight:600;border-bottom:1px solid #eee;">Notifications</div>
            <ul class="notif-list" style="list-style:none;margin:0;padding:0;max-height:220px;overflow-y:auto;">
                <li style="padding:12px 16px; border-bottom:1px solid #f3f3f3;">Welcome to AfriMeal Planner!</li>
                <li style="padding:12px 16px;">Check out our new Premium features!</li>
            </ul>
            <div class="notif-footer" style="padding:8px 16px;text-align:right;">
                <button id="mark-notif-read" class="btn btn-secondary" style="font-size:0.95em;padding:4px 12px;">Mark all as read</button>
            </div>
        `;
        notifBtn.appendChild(notifDropdown);

        notifBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            notifDropdown.style.display = notifDropdown.style.display === 'block' ? 'none' : 'block';
        });
        document.addEventListener('click', function(e) {
            if (notifDropdown.style.display === 'block' && !notifBtn.contains(e.target)) {
                notifDropdown.style.display = 'none';
            }
        });
        notifDropdown.querySelector('#mark-notif-read').addEventListener('click', function() {
            notifBadge.style.display = 'none';
            notifDropdown.style.display = 'none';
        });

        mainNav.insertBefore(notifBtn, mainNav.firstChild);
    }
    
    // Initialize interactive functionality for new sections
    setTimeout(function() {
        initializeTabs();
        initializeMealCounter();
        initializeWeeklyPlanner();
        initializeFAQ();
        initializeContactForm();
        initializeDashboard();
        initializeRecipes();
    }, 100);
});
// --- Custom Form Validation for Meal Logging ---
document.addEventListener('DOMContentLoaded', function() {
    const mealForm = document.querySelector('form');
    if (mealForm) {
        mealForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let valid = true;
            let messages = [];
            const name = document.getElementById('meal-name');
            const calories = document.getElementById('meal-calories');
            const protein = document.getElementById('meal-protein');
            const carbs = document.getElementById('meal-carbs');
            const fats = document.getElementById('meal-fats');
            const type = document.getElementById('meal-type');
            // Reset previous errors
            [name, calories, protein, carbs, fats, type].forEach(input => {
                if (input) input.classList.remove('input-error');
            });
            // Validate name
            if (!name.value.trim()) {
                valid = false;
                messages.push('Meal name is required.');
                name.classList.add('input-error');
            }
            // Validate calories
            if (!calories.value.trim() || isNaN(calories.value) || Number(calories.value) <= 0) {
                valid = false;
                messages.push('Calories must be a positive number.');
                calories.classList.add('input-error');
            }
            // Validate protein
            if (!protein.value.trim() || isNaN(protein.value) || Number(protein.value) < 0) {
                valid = false;
                messages.push('Protein must be 0 or more.');
                protein.classList.add('input-error');
            }
            // Validate carbs
            if (!carbs.value.trim() || isNaN(carbs.value) || Number(carbs.value) < 0) {
                valid = false;
                messages.push('Carbs must be 0 or more.');
                carbs.classList.add('input-error');
            }
            // Validate fats
            if (!fats.value.trim() || isNaN(fats.value) || Number(fats.value) < 0) {
                valid = false;
                messages.push('Fats must be 0 or more.');
                fats.classList.add('input-error');
            }
            // Validate type
            if (!type.value) {
                valid = false;
                messages.push('Meal type is required.');
                type.classList.add('input-error');
            }
            // Show errors or submit
            let errorBox = document.getElementById('meal-form-errors');
            if (!errorBox) {
                errorBox = document.createElement('div');
                errorBox.id = 'meal-form-errors';
                errorBox.style.color = '#e74c3c';
                errorBox.style.margin = '8px 0 0 0';
                mealForm.insertBefore(errorBox, mealForm.firstChild);
            }
            if (!valid) {
                errorBox.innerHTML = messages.map(m => `<div>• ${m}</div>`).join('');
                errorBox.style.display = 'block';
                showToast('Please fix the errors in the form.', 'error');
            } else {
                errorBox.style.display = 'none';
                // Simulate successful submission
                showToast('Meal logged successfully!', 'success');
                mealForm.reset();
                document.getElementById('meal-name-feedback').textContent = '';
            }
        });
    }
});

// Add error style for invalid inputs
const style = document.createElement('style');
style.innerHTML = `.input-error { border: 2px solid #e74c3c !important; background: #fff6f6 !important; }`;
document.head.appendChild(style);
// --- Collapsible FAQ Section ---
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', function() {
            const answer = btn.nextElementSibling;
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', !expanded);
            answer.style.display = expanded ? 'none' : 'block';
        });
    });
});

// --- Simple Dropdown Menu ---
document.addEventListener('DOMContentLoaded', function() {
    const dropdownBtn = document.getElementById('dropdown-btn');
    const dropdownMenu = document.getElementById('dropdown-menu');
    const dropdownSelected = document.getElementById('dropdown-selected');
    if (dropdownBtn && dropdownMenu) {
        dropdownBtn.addEventListener('click', function(e) {
            const expanded = dropdownBtn.getAttribute('aria-expanded') === 'true';
            dropdownMenu.style.display = expanded ? 'none' : 'block';
            dropdownBtn.setAttribute('aria-expanded', !expanded);
        });
        document.addEventListener('click', function(e) {
            if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.style.display = 'none';
                dropdownBtn.setAttribute('aria-expanded', 'false');
            }
        });
        dropdownMenu.querySelectorAll('.dropdown-item').forEach(item => {
            item.addEventListener('click', function() {
                dropdownSelected.textContent = `You selected: ${item.textContent}`;
                dropdownMenu.style.display = 'none';
                dropdownBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }
});

// --- Tabbed Interface ---
document.addEventListener('DOMContentLoaded', function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            tabContents.forEach(tc => tc.style.display = 'none');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).style.display = 'block';
        });
    });
});
// Live feedback for meal name input
document.addEventListener('DOMContentLoaded', function() {
    const mealNameInput = document.getElementById('meal-name');
    const mealNameFeedback = document.getElementById('meal-name-feedback');
    if (mealNameInput && mealNameFeedback) {
        mealNameInput.addEventListener('input', function(e) {
            if (e.target.value.trim()) {
                mealNameFeedback.textContent = `Meal name: ${e.target.value}`;
            } else {
                mealNameFeedback.textContent = '';
            }
        });
    }
});
// --- Event Handling Demo Features ---
document.addEventListener('DOMContentLoaded', function() {
    // Click event
    const demoBtn = document.getElementById('event-demo-btn');
    const demoMsg = document.getElementById('event-demo-msg');
    if (demoBtn && demoMsg) {
        demoBtn.addEventListener('click', function() {
            demoMsg.textContent = 'Button clicked! You triggered a click event.';
            demoMsg.style.display = 'block';
            setTimeout(() => { demoMsg.style.display = 'none'; }, 2000);
        });
    }
    // Keyboard input event
    const demoInput = document.getElementById('event-demo-input');
    const demoKeyboard = document.getElementById('event-demo-keyboard');
    if (demoInput && demoKeyboard) {
        demoInput.addEventListener('input', function(e) {
            demoKeyboard.textContent = 'You typed: ' + e.target.value;
        });
    }
    // Mouseover/focus event
    const demoHover = document.getElementById('event-demo-hover');
    const demoHoverMsg = document.getElementById('event-demo-hover-msg');
    if (demoHover && demoHoverMsg) {
        function showHoverMsg() {
            demoHoverMsg.textContent = 'Mouseover or focus event triggered!';
            demoHoverMsg.style.display = 'block';
        }
        function hideHoverMsg() {
            demoHoverMsg.style.display = 'none';
        }
        demoHover.addEventListener('mouseover', showHoverMsg);
        demoHover.addEventListener('focus', showHoverMsg);
        demoHover.addEventListener('mouseout', hideHoverMsg);
        demoHover.addEventListener('blur', hideHoverMsg);
    }
});
// 7-Day Free Trial Start Button functionality
document.addEventListener('DOMContentLoaded', function() {
    const startTrialBtn = document.getElementById('start-trial-btn');
    if (startTrialBtn) {
        startTrialBtn.addEventListener('click', function() {
            // Simulate trial activation
            startTrialBtn.disabled = true;
            startTrialBtn.textContent = 'Activated!';
            startTrialBtn.classList.add('btn-success');
            showToast('7-Day Free Trial started! Enjoy premium features.', 'success');
        });
    }
});
// Navigation page switching logic
document.addEventListener('DOMContentLoaded', function() {
    const mainContent = document.getElementById('main-content');
    const contactPage = document.getElementById('contact-page');
    const navContact = document.getElementById('nav-contact');
    const navLinks = document.querySelectorAll('.nav-buttons a');
    if (mainContent && contactPage && navContact) {
        navContact.addEventListener('click', function(e) {
            e.preventDefault();
            mainContent.style.display = 'none';
            contactPage.style.display = 'block';
        });
        navLinks.forEach(link => {
            if (link !== navContact) {
                link.addEventListener('click', function() {
                    mainContent.style.display = 'block';
                    contactPage.style.display = 'none';
                });
            }
        });
    }
});
// Hamburger menu toggle for mobile
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('main-nav');
    if (navToggle && nav) {
        navToggle.addEventListener('click', function() {
            nav.classList.toggle('open');
        });
        // Close nav when clicking outside
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && e.target !== navToggle) {
                nav.classList.remove('open');
            }
        });
    }
});

// Avatar upload and display
document.addEventListener('DOMContentLoaded', function() {
    const avatarInput = document.getElementById('avatar-upload');
    const avatarImg = document.getElementById('user-avatar');
    if (avatarInput && avatarImg) {
        avatarInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(evt) {
                    avatarImg.src = evt.target.result;
                    localStorage.setItem('userAvatar', evt.target.result);
                };
                reader.readAsDataURL(file);
            }
        });
        // Load avatar from localStorage if exists
        const saved = localStorage.getItem('userAvatar');
        if (saved) avatarImg.src = saved;
    }
});
// Toast notification system
function showToast(message, type = 'info', duration = 3500) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = 'background:#23263a;color:#fff;padding:14px 24px;margin-bottom:10px;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,0.18);font-weight:500;min-width:180px;max-width:320px;opacity:0;transition:opacity 0.4s;';
    container.appendChild(toast);
    setTimeout(() => { toast.style.opacity = 1; }, 50);
    setTimeout(() => {
        toast.style.opacity = 0;
        setTimeout(() => container.removeChild(toast), 400);
    }, duration);
}

// Replace alert-based messages with toast
function showErrorMessage(message) {
    showToast(`Error: ${message}`, 'error', 4000);
}
function showSuccessMessage(message) {
    showToast(message, 'success', 3000);
}
// Dark mode toggle logic
document.addEventListener('DOMContentLoaded', function() {
    const darkModeBtn = document.getElementById('dark-mode-toggle');
    const icon = document.getElementById('dark-mode-icon');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    let darkMode = localStorage.getItem('darkMode') === 'true' || prefersDark;
    function setDarkMode(on) {
        document.body.classList.toggle('dark-mode', on);
        if (icon) icon.textContent = on ? 'Light' : 'Dark';
        localStorage.setItem('darkMode', on);
    }
    setDarkMode(darkMode);
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', function() {
            darkMode = !document.body.classList.contains('dark-mode');
            setDarkMode(darkMode);
        });
    }
});
// Contact form submission handler
async function submitContactForm() {
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const statusDiv = document.getElementById('contact-form-status');
    statusDiv.textContent = '';
    if (!name || !email || !message) {
        showToast('Please fill in all fields.', 'error');
        return;
    }
    statusDiv.textContent = 'Sending...';
    statusDiv.style.color = '#333';
    try {
        // Example API integration (replace URL with your endpoint)
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message })
        });
        if (!response.ok) throw new Error('Failed to send message.');
    showToast('Message sent successfully!', 'success');
    statusDiv.textContent = 'Message sent successfully!';
    statusDiv.style.color = '#28a745';
    document.getElementById('contact-form').reset();
    } catch (error) {
    showToast('Error: ' + error.message, 'error');
    statusDiv.textContent = 'Error: ' + error.message;
    statusDiv.style.color = '#dc3545';
    }
}
// Global variables
let dailyProgress = {
    consumed: 1150,
    goal: 2000,
    macros: { protein: 45, carbs: 125, fats: 35 }
};

// Cache DOM elements for better performance
const elements = {
    progressText: null,
    progressFill: null,
    consumedCalories: null,
    remainingCalories: null,
    progressPercentage: null,
    macroChart: null,
    ingredientsInput: null,
    mealName: null,
    mealCalories: null,
    mealProtein: null,
    mealCarbs: null,
    mealFats: null,
    mealType: null
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    loadDailyProgress();
    loadTodaysMeals();
    initializeMacroChart();
    initializePremiumFeatures();
});

// Cache DOM elements on load
function initializeElements() {
    elements.progressText = document.getElementById('progress-text');
    elements.progressFill = document.getElementById('progress-fill');
    elements.consumedCalories = document.getElementById('consumed-calories');
    elements.remainingCalories = document.getElementById('remaining-calories');
    elements.progressPercentage = document.getElementById('progress-percentage');
    elements.macroChart = document.getElementById('macro-chart');
    elements.ingredientsInput = document.getElementById('ingredients-input');
    elements.mealName = document.getElementById('meal-name');
    elements.mealCalories = document.getElementById('meal-calories');
    elements.mealProtein = document.getElementById('meal-protein');
    elements.mealCarbs = document.getElementById('meal-carbs');
    elements.mealFats = document.getElementById('meal-fats');
    elements.mealType = document.getElementById('meal-type');
}

// Load demo data on page load for demonstration
setTimeout(() => {
    if (dailyProgress.consumed === 0) {
        loadDemoData();
    }
}, 1000);

/**
 * Sanitize user input to prevent XSS attacks
 * @param {string} input - User input to sanitize
 * @returns {string} Sanitized input
 */
function sanitizeInput(input) {
    if (typeof input !== 'string') return '';
    return input.replace(/[<>]/g, '').trim();
}

/**
 * Validate meal data before submission
 * @param {Object} mealData - Meal data to validate
 * @returns {boolean} True if valid, throws error if invalid
 */
function validateMealData(mealData) {
    if (!mealData.meal_name || mealData.meal_name.length < 2) {
        showFieldError('meal-name', 'Meal name must be at least 2 characters long');
        throw new Error('Meal name must be at least 2 characters long');
    }
    if (mealData.calories < 0 || mealData.calories > 5000) {
        showFieldError('meal-calories', 'Calories must be between 0 and 5000');
        throw new Error('Calories must be between 0 and 5000');
    }
    if (mealData.protein < 0 || mealData.carbs < 0 || mealData.fats < 0) {
        showFieldError('meal-protein', 'Macronutrients cannot be negative');
        throw new Error('Macronutrients cannot be negative');
    }
    clearAllFieldErrors();
    return true;
}

// Show field error
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        field.classList.add('error-input');
        let errorElem = field.nextElementSibling;
        if (!errorElem || !errorElem.classList.contains('input-error')) {
            errorElem = document.createElement('div');
            errorElem.className = 'input-error';
            field.parentNode.insertBefore(errorElem, field.nextSibling);
        }
        errorElem.textContent = message;
    }
}

// Clear all field errors
function clearAllFieldErrors() {
    document.querySelectorAll('.error-input').forEach(el => el.classList.remove('error-input'));
    document.querySelectorAll('.input-error').forEach(el => el.remove());
}

// Smooth scroll for navigation
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

/**
 * Show error message to user
 * @param {string} message - Error message to display
 */
function showErrorMessage(message) {
    alert(`Error: ${message}`);
}

/**
 * Show success message to user
 * @param {string} message - Success message to display
 */
function showSuccessMessage(message) {
    alert(message);
}

// Load daily progress data
async function loadDailyProgress() {
    try {
        const response = await fetch('/progress/daily');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.error) {
            console.error('Error loading progress:', data.error);
            return;
        }

        dailyProgress = {
            consumed: data.consumed || 0,
            goal: data.daily_goal || 2000,
            macros: data.macros || { protein: 0, carbs: 0, fats: 0 }
        };

        updateProgressDisplay();
        updateMacroChart();
    } catch (error) {
        console.error('Error fetching daily progress:', error);
        // Continue with default data if API fails
    }
}

// Update progress display
function updateProgressDisplay() {
    try {
        const progressPercentage = Math.min((dailyProgress.consumed / dailyProgress.goal) * 100, 100);
        const remaining = Math.max(dailyProgress.goal - dailyProgress.consumed, 0);

        if (elements.progressText) {
            elements.progressText.textContent = `${dailyProgress.consumed} / ${dailyProgress.goal} kcal`;
        }
        if (elements.progressFill) {
            elements.progressFill.style.width = `${progressPercentage}%`;
        }
        if (elements.consumedCalories) {
            elements.consumedCalories.textContent = dailyProgress.consumed;
        }
        if (elements.remainingCalories) {
            elements.remainingCalories.textContent = remaining;
        }
        if (elements.progressPercentage) {
            elements.progressPercentage.textContent = `${Math.round(progressPercentage)}%`;
        }
    } catch (error) {
        console.error('Error updating progress display:', error);
    }
}

// Initialize macro chart
function initializeMacroChart() {
    try {
        if (!elements.macroChart) {
            console.error('Macro chart element not found');
            return;
        }
        
        const ctx = elements.macroChart.getContext('2d');
        
        // Set canvas size
        elements.macroChart.width = 200;
        elements.macroChart.height = 200;
        
        updateMacroChart();
    } catch (error) {
        console.error('Error initializing macro chart:', error);
    }
}

// Update macro chart
function updateMacroChart() {
    try {
        if (!elements.macroChart) return;
        
        const ctx = elements.macroChart.getContext('2d');
        
        // Clear canvas
        ctx.clearRect(0, 0, elements.macroChart.width, elements.macroChart.height);
        
        const centerX = elements.macroChart.width / 2;
        const centerY = elements.macroChart.height / 2;
        const radius = 80;
        
        const macros = dailyProgress.macros;
        const total = macros.protein + macros.carbs + macros.fats;
        
        if (total === 0) {
            // Draw empty circle
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
            ctx.strokeStyle = '#e9ecef';
            ctx.lineWidth = 20;
            ctx.stroke();
            
            // Add "No data" text
            ctx.fillStyle = '#666';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('No meals logged', centerX, centerY);
            return;
        }

        // Calculate angles
        const proteinAngle = (macros.protein / total) * 2 * Math.PI;
        const carbsAngle = (macros.carbs / total) * 2 * Math.PI;
        const fatsAngle = (macros.fats / total) * 2 * Math.PI;

        let currentAngle = -Math.PI / 2; // Start at top

        // Draw protein slice
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + proteinAngle);
        ctx.strokeStyle = '#28a745';
        ctx.lineWidth = 20;
        ctx.stroke();
        currentAngle += proteinAngle;

        // Draw carbs slice
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + carbsAngle);
        ctx.strokeStyle = '#ffc107';
        ctx.lineWidth = 20;
        ctx.stroke();
        currentAngle += carbsAngle;

        // Draw fats slice
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + fatsAngle);
        ctx.strokeStyle = '#dc3545';
        ctx.lineWidth = 20;
        ctx.stroke();

        // Add legend
        const legendY = centerY + radius + 30;
        ctx.font = '12px Arial';
        ctx.textAlign = 'left';
        
        // Protein
        ctx.fillStyle = '#28a745';
        ctx.fillRect(centerX - 60, legendY, 12, 12);
        ctx.fillStyle = '#333';
        ctx.fillText(`Protein: ${Math.round(macros.protein)}g`, centerX - 45, legendY + 10);
        
        // Carbs
        ctx.fillStyle = '#ffc107';
        ctx.fillRect(centerX - 60, legendY + 20, 12, 12);
        ctx.fillStyle = '#333';
        ctx.fillText(`Carbs: ${Math.round(macros.carbs)}g`, centerX - 45, legendY + 30);
        
        // Fats
        ctx.fillStyle = '#dc3545';
        ctx.fillRect(centerX - 60, legendY + 40, 12, 12);
        ctx.fillStyle = '#333';
        ctx.fillText(`Fats: ${Math.round(macros.fats)}g`, centerX - 45, legendY + 50);
    } catch (error) {
        console.error('Error updating macro chart:', error);
    }
}

// Generate recipes using AI
async function generateRecipes() {
    try {
        const ingredients = sanitizeInput(elements.ingredientsInput?.value || '');
        const region = document.getElementById('region-select')?.value || 'East Africa';
        
        if (!ingredients) {
            showErrorMessage('Please enter some ingredients!');
            return;
        }

        const button = document.getElementById('generate-btn-text');
        if (button) {
            button.innerHTML = '<div class="spinner"></div>Generating...';
        }
        // Show skeletons
        const grid = document.getElementById('recipe-grid');
        if (grid) {
            grid.innerHTML = '';
            for (let i = 0; i < 3; i++) {
                const skel = document.createElement('div');
                skel.className = 'recipe-card skeleton';
                skel.style.height = '120px';
                grid.appendChild(skel);
            }
        }
        
        const response = await fetch('/recipes/suggest', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ingredients: ingredients.split(',').map(i => i.trim()),
                region: region
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.error) {
            showErrorMessage('Error generating recipes: ' + data.error);
            return;
        }

        displayRecipes(data.recipes);
    } catch (error) {
        console.error('Error generating recipes:', error);
        showErrorMessage('Failed to generate recipes. Please try again.');
    } finally {
        const button = document.getElementById('generate-btn-text');
        if (button) {
            button.textContent = 'Generate Recipes';
        }
    }
}

// Display recipe cards
function displayRecipes(recipes) {
    try {
        const container = document.getElementById('recipe-grid');
        if (!container) return;
        
        container.innerHTML = '';

        if (!Array.isArray(recipes)) {
            container.innerHTML = '<div style="text-align: center; color: #666; padding: 20px;">No recipes found</div>';
            return;
        }

        recipes.forEach((recipe, i) => {
            const recipeCard = document.createElement('div');
            recipeCard.className = 'recipe-card';
            recipeCard.style.opacity = 0;
            // Sanitize recipe data
            const safeName = sanitizeInput(recipe.name || 'Unknown Recipe');
            const safeIngredients = Array.isArray(recipe.ingredients) 
                ? recipe.ingredients.map(i => sanitizeInput(i)).join(', ')
                : 'No ingredients listed';
            recipeCard.innerHTML = `
                <div class="recipe-title">${safeName}</div>
                <div class="recipe-ingredients">
                    <strong>Ingredients:</strong> ${safeIngredients}
                </div>
                <div class="recipe-nutrition">
                    <div class="nutrition-item">
                        <div class="nutrition-value">${recipe.nutrition?.calories || 'N/A'}</div>
                        <div>Calories</div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-value">${Math.round(recipe.nutrition?.protein || 0)}g</div>
                        <div>Protein</div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-value">${Math.round(recipe.nutrition?.carbs || 0)}g</div>
                        <div>Carbs</div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-value">${Math.round(recipe.nutrition?.fats || 0)}g</div>
                        <div>Fats</div>
                    </div>
                </div>
                <button class="btn btn-secondary" style="width: 100%;" 
                        onclick="logRecipeAsMeal(${recipe.id || 0}, '${safeName}', ${recipe.nutrition?.calories || 0}, ${recipe.nutrition?.protein || 0}, ${recipe.nutrition?.carbs || 0}, ${recipe.nutrition?.fats || 0})">
                    Log as Meal
                </button>
            `;
            container.appendChild(recipeCard);
            setTimeout(() => {
                recipeCard.style.transition = 'opacity 0.5s';
                recipeCard.style.opacity = 1;
            }, 100 * i);
        });
    } catch (error) {
        console.error('Error displaying recipes:', error);
        showErrorMessage('Error displaying recipes');
    }
}

// Log a recipe as a meal
function logRecipeAsMeal(recipeId, name, calories, protein, carbs, fats) {
    try {
        if (elements.mealName) elements.mealName.value = sanitizeInput(name);
        if (elements.mealCalories) elements.mealCalories.value = calories || 0;
        if (elements.mealProtein) elements.mealProtein.value = Math.round(protein || 0);
        if (elements.mealCarbs) elements.mealCarbs.value = Math.round(carbs || 0);
        if (elements.mealFats) elements.mealFats.value = Math.round(fats || 0);
        
        // Scroll to the meal logging form
        const mealForm = document.querySelector('.meal-form');
        if (mealForm) {
            mealForm.scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('Error logging recipe as meal:', error);
    }
}

// Log a meal
async function logMeal() {
    try {
        const mealData = {
            meal_name: sanitizeInput(elements.mealName?.value || ''),
            calories: parseInt(elements.mealCalories?.value) || 0,
            protein: parseFloat(elements.mealProtein?.value) || 0,
            carbs: parseFloat(elements.mealCarbs?.value) || 0,
            fats: parseFloat(elements.mealFats?.value) || 0,
            meal_type: elements.mealType?.value || 'Snack'
        };

        // Validate meal data
        validateMealData(mealData);

        const button = document.getElementById('log-btn-text');
        if (button) {
            button.innerHTML = '<div class="spinner"></div>Logging...';
        }

        const response = await fetch('/meals/log', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(mealData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.error) {
            showErrorMessage('Error logging meal: ' + data.error);
            return;
        }

        // Clear form
        clearMealForm();

        // Reload data
        loadDailyProgress();
        loadTodaysMeals();
        
        showSuccessMessage('Meal logged successfully!');
    } catch (error) {
        console.error('Error logging meal:', error);
        showErrorMessage(error.message || 'Failed to log meal. Please try again.');
    } finally {
        const button = document.getElementById('log-btn-text');
        if (button) {
            button.textContent = 'Log Meal';
        }
    }
}

/**
 * Clear the meal logging form
 */
function clearMealForm() {
    if (elements.mealName) elements.mealName.value = '';
    if (elements.mealCalories) elements.mealCalories.value = '';
    if (elements.mealProtein) elements.mealProtein.value = '';
    if (elements.mealCarbs) elements.mealCarbs.value = '';
    if (elements.mealFats) elements.mealFats.value = '';
}

// Load today's meals
async function loadTodaysMeals() {
    try {
        // Show skeletons
        const container = document.getElementById('meals-list');
        if (container) {
            container.innerHTML = '';
            for (let i = 0; i < 2; i++) {
                const skel = document.createElement('div');
                skel.className = 'meal-item skeleton';
                skel.style.height = '40px';
                container.appendChild(skel);
            }
        }
        const response = await fetch('/meals/today');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.error) {
            console.error('Error loading meals:', data.error);
            return;
        }

        displayTodaysMeals(data.meals);
    } catch (error) {
        console.error('Error fetching today\'s meals:', error);
        // Continue with demo data if API fails
        loadDemoData();
    }
}

// Display today's meals
function displayTodaysMeals(meals) {
    try {
        const container = document.getElementById('meals-list');
        if (!container) return;
        
        if (!meals || meals.length === 0) {
            container.innerHTML = '<div style="text-align: center; color: #666; padding: 20px;">No meals logged today</div>';
            return;
        }

        container.innerHTML = '';
        
        meals.forEach(meal => {
            const mealItem = document.createElement('div');
            mealItem.className = 'meal-item';
            
            // Sanitize meal data
            const safeName = sanitizeInput(meal.meal_name || 'Unknown Meal');
            
            mealItem.innerHTML = `
                <div class="meal-info">
                    <div class="meal-name">${safeName}</div>
                    <div class="meal-details">
                        ${sanitizeInput(meal.meal_type || 'Unknown')} • 
                        P: ${Math.round(meal.protein_g || 0)}g • 
                        C: ${Math.round(meal.carbs_g || 0)}g • 
                        F: ${Math.round(meal.fats_g || 0)}g
                    </div>
                </div>
                <div class="meal-calories">${meal.calories || 0} kcal</div>
            `;
            container.appendChild(mealItem);
        });
    } catch (error) {
        console.error('Error displaying today\'s meals:', error);
    }
}

// Sample demo data function (for testing)
function loadDemoData() {
    try {
        // Simulate adding some meals
        const demoMeals = [
            { name: 'Chapati with Tea & Banana', calories: 280, protein: 8, carbs: 45, fats: 8, type: 'Breakfast' },
            { name: 'Roasted Groundnuts & Mango', calories: 320, protein: 12, carbs: 25, fats: 15, type: 'Snack' },
            { name: 'Ugali with Sukuma Wiki & Fish', calories: 550, protein: 25, carbs: 55, fats: 12, type: 'Lunch' }
        ];

        let totalCalories = 0;
        let totalProtein = 0;
        let totalCarbs = 0;
        let totalFats = 0;

        demoMeals.forEach(meal => {
            totalCalories += meal.calories;
            totalProtein += meal.protein;
            totalCarbs += meal.carbs;
            totalFats += meal.fats;
        });

        dailyProgress = {
            consumed: totalCalories,
            goal: 2000,
            macros: {
                protein: totalProtein,
                carbs: totalCarbs,
                fats: totalFats
            }
        };

        updateProgressDisplay();
        updateMacroChart();

        // Display demo meals
        const mealsContainer = document.getElementById('meals-list');
        if (mealsContainer) {
            mealsContainer.innerHTML = '';
            
            demoMeals.forEach(meal => {
                const mealItem = document.createElement('div');
                mealItem.className = 'meal-item';
                mealItem.innerHTML = `
                    <div class="meal-info">
                        <div class="meal-name">${sanitizeInput(meal.name)}</div>
                        <div class="meal-details">
                            ${sanitizeInput(meal.type)} • 
                            P: ${meal.protein}g • 
                            C: ${meal.carbs}g • 
                            F: ${meal.fats}g
                        </div>
                    </div>
                    <div class="meal-calories">${meal.calories} kcal</div>
                `;
                mealsContainer.appendChild(mealItem);
            });
        }
    } catch (error) {
        console.error('Error loading demo data:', error);
    }
}

/**
 * Initialize premium features and event listeners
 */
function initializePremiumFeatures() {
    try {
        // Add click event listeners to premium buttons
        const premiumButtons = document.querySelectorAll('.btn-premium');
        premiumButtons.forEach(button => {
            button.addEventListener('click', handlePremiumSignup);
        });

        // Add hover effects to pricing cards
        const pricingCards = document.querySelectorAll('.pricing-card');
        pricingCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = this.classList.contains('featured') 
                    ? 'scale(1.05) translateY(-5px)' 
                    : 'translateY(-5px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = this.classList.contains('featured') 
                    ? 'scale(1.05)' 
                    : 'translateY(0)';
            });
        });

        console.log('Premium features initialized successfully');
    } catch (error) {
        console.error('Error initializing premium features:', error);
    }
}

/**
 * Handle premium signup button clicks
 * @param {Event} event - Click event
 */
function handlePremiumSignup(event) {
    try {
        const button = event.target;
        const originalText = button.textContent;
        
        // Show loading state
        button.textContent = 'Processing...';
        button.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show success message
            showSuccessMessage(' Welcome to Premium! Starting your 7-day free trial...');
            
            // Reset button
            button.textContent = originalText;
            button.disabled = false;
            
            // Update button text to show trial status
            button.textContent = 'Trial Started!';
            button.style.background = 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)';
            
            // Simulate redirect to premium dashboard
            setTimeout(() => {
                showSuccessMessage('Redirecting to premium dashboard...');
            }, 2000);
            
        }, 1500);
        
    } catch (error) {
        console.error('Error handling premium signup:', error);
        showErrorMessage('Something went wrong. Please try again.');
        
        // Reset button on error
        const button = event.target;
        button.textContent = 'Start Free Trial';
        button.disabled = false;
    }
}

// Tab functionality for recipes
function initializeTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all tabs and panels
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding panel
            this.classList.add('active');
            const targetPanel = document.getElementById(targetTab);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

// Meal counter functionality
function initializeMealCounter() {
    let mealCount = 0;
    const countDisplay = document.getElementById('meal-count');
    const incrementBtn = document.getElementById('increment-btn');
    const decrementBtn = document.getElementById('decrement-btn');
    const resetBtn = document.getElementById('reset-btn');
    
    function updateDisplay() {
        if (countDisplay) {
            countDisplay.textContent = mealCount;
        }
    }
    
    if (incrementBtn) {
        incrementBtn.addEventListener('click', function() {
            mealCount++;
            updateDisplay();
        });
    }
    
    if (decrementBtn) {
        decrementBtn.addEventListener('click', function() {
            if (mealCount > 0) {
                mealCount--;
                updateDisplay();
            }
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            mealCount = 0;
            updateDisplay();
        });
    }
    
    updateDisplay();
}

// Weekly planner functionality
function initializeWeeklyPlanner() {
    const mealBtns = document.querySelectorAll('.meal-btn');
    const mealSlots = document.querySelectorAll('.meal-slot');
    let selectedMeal = '';
    
    mealBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            selectedMeal = this.textContent;
            // Highlight selected meal button
            mealBtns.forEach(b => b.style.background = '#2145e4');
            this.style.background = '#27ae60';
        });
    });
    
    mealSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            if (selectedMeal) {
                this.textContent = selectedMeal;
                this.style.background = '#d4edda';
            }
        });
    });
}

// FAQ functionality
function initializeFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            // Close all other FAQ items
            faqQuestions.forEach(q => {
                q.setAttribute('aria-expanded', 'false');
                const a = q.nextElementSibling;
                if (a) a.style.display = 'none';
            });
            
            // Toggle current item
            if (!isExpanded) {
                this.setAttribute('aria-expanded', 'true');
                if (answer) answer.style.display = 'block';
            }
        });
    });
}

// Contact form functionality
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Clear previous errors
            document.querySelectorAll('.error').forEach(error => error.remove());
            
            let hasErrors = false;
            
            if (!name) {
                showFormError('name', 'Name is required');
                hasErrors = true;
            }
            
            if (!email || !isValidEmail(email)) {
                showFormError('email', 'Valid email is required');
                hasErrors = true;
            }
            
            if (!subject) {
                showFormError('subject', 'Subject is required');
                hasErrors = true;
            }
            
            if (!message) {
                showFormError('message', 'Message is required');
                hasErrors = true;
            }
            
            if (!hasErrors) {
                // Show success message
                const successBox = document.querySelector('.success-box');
                if (successBox) {
                    successBox.classList.remove('hidden');
                    contactForm.reset();
                }
            }
        });
    }
}

function showFormError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (field) {
        const error = document.createElement('div');
        error.className = 'error';
        error.textContent = message;
        field.parentNode.appendChild(error);
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Dashboard functionality
function initializeDashboard() {
    // Update user greeting
    const userGreeting = document.getElementById('user-greeting');
    const userName = document.getElementById('user-name');
    if (userGreeting && userName) {
        userGreeting.textContent = userName.textContent;
    }
    
    // Add meal functionality
    const addMealBtns = document.querySelectorAll('.add-meal-btn');
    addMealBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const mealName = this.closest('.recommendation-item').querySelector('.meal-name').textContent;
            addMealToDashboard(mealName);
        });
    });
    
    // Pending meal click functionality
    const pendingMeals = document.querySelectorAll('.meal-summary-item.pending');
    pendingMeals.forEach(meal => {
        meal.addEventListener('click', function() {
            showSection('meal-counter-section');
        });
    });
    
    // Quick stat hover effects
    const quickStats = document.querySelectorAll('.quick-stat');
    quickStats.forEach(stat => {
        stat.addEventListener('click', function() {
            const label = this.querySelector('.stat-label').textContent.toLowerCase();
            if (label.includes('water')) {
                incrementWaterIntake();
            } else if (label.includes('streak')) {
                showStreakDetails();
            } else if (label.includes('goal')) {
                showWeeklyProgress();
            }
        });
    });
}

function addMealToDashboard(mealName) {
    // Find pending meal slot and update it
    const pendingMeal = document.querySelector('.meal-summary-item.pending');
    if (pendingMeal) {
        const mealNameEl = pendingMeal.querySelector('.meal-name');
        const mealMacrosEl = pendingMeal.querySelector('.meal-macros');
        const mealCaloriesEl = pendingMeal.querySelector('.meal-calories');
        
        mealNameEl.textContent = mealName;
        mealMacrosEl.textContent = 'Just added!';
        mealCaloriesEl.textContent = '520 kcal'; // Example calories
        
        pendingMeal.classList.remove('pending');
        
        // Update progress
        updateDashboardProgress();
        
        // Show success message
        showSuccessMessage(`${mealName} added to your meal plan!`);
    }
}

function updateDashboardProgress() {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const consumedCalories = document.getElementById('consumed-calories');
    const remainingCalories = document.getElementById('remaining-calories');
    const progressPercentage = document.getElementById('progress-percentage');
    
    if (progressFill && progressText) {
        // Example: Update to show meal was added
        const newConsumed = 1670; // 1150 + 520
        const totalGoal = 2000;
        const newPercentage = Math.round((newConsumed / totalGoal) * 100);
        const newRemaining = totalGoal - newConsumed;
        
        // Animate progress bar
        progressFill.style.width = newPercentage + '%';
        progressText.textContent = `${newConsumed} / ${totalGoal} kcal`;
        
        if (consumedCalories) consumedCalories.textContent = newConsumed;
        if (remainingCalories) remainingCalories.textContent = newRemaining;
        if (progressPercentage) progressPercentage.textContent = newPercentage + '%';
        
        // Update remaining calories badge
        const remainingBadge = document.querySelector('.remaining-calories-badge');
        if (remainingBadge) {
            remainingBadge.textContent = `${newRemaining} kcal remaining`;
        }
    }
}

function incrementWaterIntake() {
    const waterStat = document.querySelector('.quick-stat .stat-value');
    if (waterStat && waterStat.textContent.includes('/')) {
        const current = parseInt(waterStat.textContent.split('/')[0]);
        const target = parseInt(waterStat.textContent.split('/')[1]);
        
        if (current < target) {
            const newValue = current + 1;
            waterStat.textContent = `${newValue}/${target}`;
            showSuccessMessage('Water intake logged!');
        } else {
            showSuccessMessage('Daily water goal achieved!');
        }
    }
}

function showStreakDetails() {
    showSuccessMessage('Amazing! You\'ve maintained your meal logging streak for 5 days!');
}

function showWeeklyProgress() {
    showSuccessMessage('You\'re doing great! 92% of your weekly nutrition goals achieved.');
}

function generateReport() {
    showSuccessMessage('Generating your nutrition report... (Feature coming soon!)');
}

function showSuccessMessage(message) {
    // Create or update success notification
    let notification = document.getElementById('dashboard-notification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'dashboard-notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #27ae60;
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            transform: translateX(350px);
            transition: transform 0.3s ease;
            max-width: 300px;
            font-weight: 500;
        `;
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.style.transform = 'translateX(0)';
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(350px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Recipe Database with detailed nutritional information
const recipeDatabase = {
    'jollof-rice': {
        title: 'Nigerian Jollof Rice',
        time: '45 min',
        difficulty: 'Medium',
        servings: '4',
        nutrition: {
            calories: 420,
            protein: 12,
            carbs: 68,
            fat: 14,
            fiber: 3,
            sugar: 8,
            sodium: 850,
            potassium: 420,
            vitaminA: 15,
            vitaminC: 25,
            calcium: 8,
            iron: 12
        },
        ingredients: [
            '2 cups long-grain rice',
            '3 tbsp palm oil or vegetable oil',
            '1 large onion, chopped',
            '3 cloves garlic, minced',
            '2 tbsp tomato paste',
            '4 large tomatoes, blended',
            '2 cups chicken or vegetable stock',
            '1 tsp curry powder',
            '1 tsp thyme',
            '2 bay leaves',
            'Salt and pepper to taste',
            '1 cup mixed vegetables (carrots, green beans, peas)'
        ],
        steps: [
            'Rinse rice until water runs clear, then soak for 30 minutes',
            'Heat oil in a large pot and sauté onions until translucent',
            'Add garlic and tomato paste, cook for 2 minutes',
            'Add blended tomatoes, curry powder, thyme, and bay leaves',
            'Simmer for 10 minutes until sauce thickens',
            'Add rice and mix well to coat with sauce',
            'Pour in stock, bring to boil, then reduce heat',
            'Cover and simmer for 20-25 minutes until rice is tender',
            'Add mixed vegetables in the last 10 minutes',
            'Let rest for 5 minutes before serving'
        ]
    },
    'ugali-sukuma': {
        title: 'Ugali with Sukuma Wiki',
        time: '30 min',
        difficulty: 'Easy',
        servings: '4',
        nutrition: {
            calories: 285,
            protein: 8,
            carbs: 52,
            fat: 6,
            fiber: 4,
            sugar: 3,
            sodium: 380,
            potassium: 580,
            vitaminA: 45,
            vitaminC: 80,
            calcium: 12,
            iron: 18
        },
        ingredients: [
            '2 cups white cornmeal (maize flour)',
            '3 cups water',
            '1 tsp salt',
            '1 bunch sukuma wiki (collard greens), chopped',
            '2 tbsp vegetable oil',
            '1 large onion, sliced',
            '3 tomatoes, chopped',
            '3 cloves garlic, minced',
            '1 tsp ginger, grated',
            'Salt and pepper to taste'
        ],
        steps: [
            'Boil 3 cups of water with salt in a heavy-bottomed pot',
            'Gradually add cornmeal while stirring continuously',
            'Cook for 15-20 minutes, stirring frequently until thick',
            'Heat oil in a separate pan for sukuma wiki',
            'Sauté onions until soft, add garlic and ginger',
            'Add tomatoes and cook until soft',
            'Add chopped sukuma wiki and cook until wilted',
            'Season with salt and pepper',
            'Serve ugali with sukuma wiki on the side'
        ]
    },
    'nyama-choma': {
        title: 'Nyama Choma (Grilled Meat)',
        time: '60 min',
        difficulty: 'Medium',
        servings: '6',
        nutrition: {
            calories: 520,
            protein: 45,
            carbs: 5,
            fat: 35,
            fiber: 1,
            sugar: 2,
            sodium: 650,
            potassium: 480,
            vitaminA: 2,
            vitaminC: 5,
            calcium: 3,
            iron: 25
        },
        ingredients: [
            '2 lbs beef or goat meat, cut into chunks',
            '2 tbsp vegetable oil',
            '1 tsp garlic powder',
            '1 tsp ginger powder',
            '1 tsp coriander seeds, ground',
            '1 tsp cumin powder',
            '2 tsp salt',
            '1 tsp black pepper',
            '1 lemon, juiced',
            'Kachumbari (tomato-onion salad) for serving'
        ],
        steps: [
            'Cut meat into 2-inch chunks and pat dry',
            'Mix all spices with oil and lemon juice',
            'Marinate meat for at least 2 hours or overnight',
            'Prepare charcoal fire or preheat grill',
            'Thread meat onto skewers',
            'Grill over medium-high heat for 20-30 minutes',
            'Turn frequently to ensure even cooking',
            'Brush with remaining marinade while grilling',
            'Cook until meat is well-done and slightly charred',
            'Serve hot with kachumbari and ugali'
        ]
    },
    'injera-doro': {
        title: 'Injera with Doro Wat',
        time: '90 min',
        difficulty: 'Hard',
        servings: '6',
        nutrition: {
            calories: 380,
            protein: 28,
            carbs: 45,
            fat: 12,
            fiber: 6,
            sugar: 4,
            sodium: 920,
            potassium: 650,
            vitaminA: 20,
            vitaminC: 15,
            calcium: 8,
            iron: 22
        },
        ingredients: [
            '4 cups teff flour (or substitute with wheat flour)',
            '4 cups water',
            '1 tsp active dry yeast',
            '2 lbs chicken, cut into pieces',
            '6 hard-boiled eggs',
            '3 large onions, finely chopped',
            '4 tbsp berbere spice blend',
            '2 tbsp Ethiopian butter (niter kibbeh)',
            '4 cloves garlic, minced',
            '1 inch ginger, grated',
            '2 cups chicken broth',
            'Salt to taste'
        ],
        steps: [
            'Mix teff flour with water and yeast, let ferment for 3 days',
            'Make injera by cooking batter like crepes on a griddle',
            'For doro wat: sauté onions until golden brown',
            'Add berbere spice and cook for 5 minutes',
            'Add chicken pieces and brown on all sides',
            'Add garlic, ginger, and Ethiopian butter',
            'Pour in broth and simmer for 45 minutes',
            'Add hard-boiled eggs in the last 10 minutes',
            'Adjust seasoning and consistency',
            'Serve doro wat on injera bread'
        ]
    },
    'tagine': {
        title: 'Moroccan Chicken Tagine',
        time: '75 min',
        difficulty: 'Medium',
        servings: '4',
        nutrition: {
            calories: 365,
            protein: 32,
            carbs: 28,
            fat: 16,
            fiber: 5,
            sugar: 18,
            sodium: 580,
            potassium: 720,
            vitaminA: 35,
            vitaminC: 40,
            calcium: 10,
            iron: 15
        },
        ingredients: [
            '2 lbs chicken thighs, bone-in',
            '2 tbsp olive oil',
            '1 large onion, sliced',
            '3 cloves garlic, minced',
            '1 tsp ground ginger',
            '1 tsp ground cinnamon',
            '1 tsp ground turmeric',
            '1 cup dried apricots',
            '1 cup green olives',
            '2 cups chicken broth',
            '1 preserved lemon, sliced',
            'Fresh cilantro for garnish'
        ],
        steps: [
            'Heat olive oil in a tagine or heavy pot',
            'Brown chicken pieces on all sides',
            'Remove chicken and sauté onions until soft',
            'Add garlic and spices, cook for 1 minute',
            'Return chicken to pot with broth',
            'Add apricots and preserved lemon',
            'Bring to boil, then reduce heat and simmer',
            'Cook covered for 45 minutes until tender',
            'Add olives in the last 10 minutes',
            'Garnish with fresh cilantro before serving'
        ]
    },
    'bobotie': {
        title: 'South African Bobotie',
        time: '60 min',
        difficulty: 'Medium',
        servings: '6',
        nutrition: {
            calories: 445,
            protein: 25,
            carbs: 22,
            fat: 28,
            fiber: 3,
            sugar: 12,
            sodium: 720,
            potassium: 520,
            vitaminA: 12,
            vitaminC: 8,
            calcium: 15,
            iron: 18
        },
        ingredients: [
            '2 lbs ground beef or lamb',
            '2 slices white bread, crusts removed',
            '1 cup milk',
            '2 large onions, chopped',
            '2 tbsp vegetable oil',
            '2 tbsp curry powder',
            '1 tbsp apricot jam',
            '2 tbsp chutney',
            '2 tbsp almonds, sliced',
            '1 apple, grated',
            '3 eggs',
            '6 bay leaves',
            'Salt and pepper to taste'
        ],
        steps: [
            'Preheat oven to 350°F (175°C)',
            'Soak bread in half the milk until soft',
            'Heat oil and sauté onions until golden',
            'Add curry powder and cook for 1 minute',
            'Add ground meat and cook until browned',
            'Mix in jam, chutney, almonds, and apple',
            'Add soaked bread and season well',
            'Transfer mixture to a greased baking dish',
            'Beat eggs with remaining milk and pour over meat',
            'Top with bay leaves and bake for 30 minutes',
            'Serve with yellow rice and green salad'
        ]
    }
};

// Recipe functionality
function initializeRecipes() {
    const recipeCards = document.querySelectorAll('.recipe-card');
    const recipeDetailsCard = document.getElementById('recipe-details-card');
    const addToMealPlanBtn = document.getElementById('add-to-meal-plan');
    const saveRecipeBtn = document.getElementById('save-recipe');
    const shareRecipeBtn = document.getElementById('share-recipe');
    
    // Recipe card selection
    recipeCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove previous selection
            recipeCards.forEach(c => c.classList.remove('selected'));
            
            // Select current card
            this.classList.add('selected');
            
            // Get recipe data
            const recipeKey = this.getAttribute('data-recipe');
            const recipe = recipeDatabase[recipeKey];
            
            if (recipe) {
                displayRecipeDetails(recipe);
                recipeDetailsCard.style.display = 'block';
                
                // Smooth scroll to details
                recipeDetailsCard.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }
        });
    });
    
    // Action button handlers
    if (addToMealPlanBtn) {
        addToMealPlanBtn.addEventListener('click', function() {
            const selectedCard = document.querySelector('.recipe-card.selected');
            if (selectedCard) {
                const recipeTitle = recipeDatabase[selectedCard.getAttribute('data-recipe')].title;
                showSuccessMessage(`${recipeTitle} added to your meal plan!`);
            }
        });
    }
    
    if (saveRecipeBtn) {
        saveRecipeBtn.addEventListener('click', function() {
            const selectedCard = document.querySelector('.recipe-card.selected');
            if (selectedCard) {
                const recipeTitle = recipeDatabase[selectedCard.getAttribute('data-recipe')].title;
                showSuccessMessage(`${recipeTitle} saved to your favorites!`);
                this.innerHTML = 'Saved!';
                this.style.background = '#27ae60';
                this.style.color = 'white';
            }
        });
    }
    
    if (shareRecipeBtn) {
        shareRecipeBtn.addEventListener('click', function() {
            const selectedCard = document.querySelector('.recipe-card.selected');
            if (selectedCard) {
                const recipeTitle = recipeDatabase[selectedCard.getAttribute('data-recipe')].title;
                showSuccessMessage(`${recipeTitle} recipe link copied to clipboard!`);
            }
        });
    }
}

function displayRecipeDetails(recipe) {
    // Update basic info
    document.getElementById('recipe-title').textContent = recipe.title;
    document.getElementById('recipe-time').textContent = `${recipe.time}`;
    document.getElementById('recipe-difficulty').textContent = `${recipe.difficulty}`;
    document.getElementById('recipe-servings').textContent = `${recipe.servings} servings`;
    
    // Update nutrition summary
    document.getElementById('total-calories').textContent = `${recipe.nutrition.calories} kcal`;
    document.getElementById('total-protein').textContent = `${recipe.nutrition.protein}g`;
    document.getElementById('total-carbs').textContent = `${recipe.nutrition.carbs}g`;
    document.getElementById('total-fat').textContent = `${recipe.nutrition.fat}g`;
    
    // Calculate and display macronutrient percentages
    updateMacronutrientChart(recipe.nutrition);
    
    // Update ingredients
    const ingredientsList = document.getElementById('ingredients-list');
    ingredientsList.innerHTML = '<ul>' + 
        recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('') + 
        '</ul>';
    
    // Update cooking steps
    const stepsList = document.getElementById('steps-list');
    stepsList.innerHTML = '<ol>' + 
        recipe.steps.map(step => `<li>${step}</li>`).join('') + 
        '</ol>';
    
    // Update detailed nutrition
    document.getElementById('fiber-value').textContent = `${recipe.nutrition.fiber}g`;
    document.getElementById('sugar-value').textContent = `${recipe.nutrition.sugar}g`;
    document.getElementById('sodium-value').textContent = `${recipe.nutrition.sodium}mg`;
    document.getElementById('potassium-value').textContent = `${recipe.nutrition.potassium}mg`;
    document.getElementById('vitamin-a-value').textContent = `${recipe.nutrition.vitaminA}%`;
    document.getElementById('vitamin-c-value').textContent = `${recipe.nutrition.vitaminC}%`;
    document.getElementById('calcium-value').textContent = `${recipe.nutrition.calcium}%`;
    document.getElementById('iron-value').textContent = `${recipe.nutrition.iron}%`;
}

function updateMacronutrientChart(nutrition) {
    const { protein, carbs, fat } = nutrition;
    
    // Calculate calories from each macronutrient
    const proteinCalories = protein * 4;
    const carbCalories = carbs * 4;
    const fatCalories = fat * 9;
    const totalMacroCalories = proteinCalories + carbCalories + fatCalories;
    
    // Calculate percentages
    const proteinPercentage = Math.round((proteinCalories / totalMacroCalories) * 100);
    const carbPercentage = Math.round((carbCalories / totalMacroCalories) * 100);
    const fatPercentage = Math.round((fatCalories / totalMacroCalories) * 100);
    
    // Update percentage displays
    document.getElementById('protein-percentage').textContent = `${proteinPercentage}%`;
    document.getElementById('carbs-percentage').textContent = `${carbPercentage}%`;
    document.getElementById('fat-percentage').textContent = `${fatPercentage}%`;
    
    // Update progress bars with animation
    setTimeout(() => {
        document.getElementById('protein-bar').style.width = `${proteinPercentage}%`;
        document.getElementById('carbs-bar').style.width = `${carbPercentage}%`;
        document.getElementById('fat-bar').style.width = `${fatPercentage}%`;
    }, 100);
}