// ClimateAdapt Kenya - Main Application JavaScript

// Global state management
const AppState = {
    currentUser: null,
    currentSection: 'dashboard',
    isOnline: navigator.onLine,
    modules: [],
    userProgress: {},
    communityPosts: [],
    recommendations: []
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.classList.add('hidden');
        loadingScreen.addEventListener('transitionend', () => {
            loadingScreen.style.display = 'none';
        });
    }, 2000);

    // Check if user is registered
    const savedUser = localStorage.getItem('climateAdaptUser');
    if (savedUser) {
        AppState.currentUser = JSON.parse(savedUser);
        updateUserInterface();
    } else {
        showRegistrationModal();
    }

    // Set up event listeners
    setupEventListeners();
    
    // Load initial data
    loadInitialData();
    
    // Set up offline detection
    setupOfflineDetection();
    
    // Set up service worker for PWA
    setupServiceWorker();
}

// Set up all event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            openSection(section);
        });
    });

    // Registration form
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistration);
    }

    // Module cards
    document.addEventListener('click', (e) => {
        if (e.target.closest('.module-card')) {
            const moduleId = e.target.closest('.module-card').dataset.moduleId;
            openModule(moduleId);
        }
    });

    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            const filter = tab.dataset.filter;
            filterModules(filter);
        });
    });

    // New post form
    const newPostForm = document.getElementById('new-post-form');
    if (newPostForm) {
        newPostForm.addEventListener('submit', handleNewPost);
    }

    // Knowledge search
    const knowledgeSearch = document.getElementById('knowledge-search');
    if (knowledgeSearch) {
        knowledgeSearch.addEventListener('input', handleKnowledgeSearch);
    }

    // Modal close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal').id;
            closeModal(modal);
        });
    });

    // Close modal when clicking overlay
    document.getElementById('modal-overlay').addEventListener('click', (e) => {
        if (e.target.id === 'modal-overlay') {
            closeModal();
        }
    });

    // Content tabs in module modal
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('content-tab')) {
            const tab = e.target.dataset.tab;
            switchContentTab(tab);
        }
    });

    // Quiz options
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('quiz-option')) {
            selectQuizOption(e.target);
        }
    });
}

// Load initial data
function loadInitialData() {
    // Load modules
    AppState.modules = getModulesData();
    
    // Load user progress
    AppState.userProgress = JSON.parse(localStorage.getItem('userProgress') || '{}');
    
    // Load community posts
    AppState.communityPosts = getCommunityPostsData();
    
    // Generate recommendations
    generateRecommendations();
    
    // Update UI with loaded data
    updateDashboard();
    updateModulesGrid();
    updateCommunityPosts();
}

// Registration handling
function handleRegistration(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const userData = {
        name: document.getElementById('reg-name').value,
        phone: document.getElementById('reg-phone').value,
        county: document.getElementById('reg-county').value,
        farmingType: document.getElementById('reg-farming-type').value,
        primaryCrops: document.getElementById('reg-primary-crops').value,
        farmSize: document.getElementById('reg-farm-size').value,
        experience: document.getElementById('reg-experience').value,
        language: document.getElementById('reg-language').value,
        learningStyle: document.getElementById('reg-learning-style').value,
        registrationDate: new Date().toISOString(),
        id: Date.now().toString()
    };

    // Save user data
    AppState.currentUser = userData;
    localStorage.setItem('climateAdaptUser', JSON.stringify(userData));
    
    // Close modal
    closeModal('registration-modal');
    
    // Update UI
    updateUserInterface();
    
    // Show welcome message
    showNotification('Karibu! Welcome to ClimateAdapt Kenya', 'success');
}

// Update user interface with current user data
function updateUserInterface() {
    if (!AppState.currentUser) return;
    
    // Update user name in dashboard
    const userNameElement = document.getElementById('user-name');
    if (userNameElement) {
        userNameElement.textContent = AppState.currentUser.name;
    }
    
    // Update location
    const locationElement = document.getElementById('user-location');
    if (locationElement) {
        locationElement.textContent = AppState.currentUser.county + ' County';
    }
    
    // Update profile section
    const profileNameElement = document.getElementById('profile-name');
    if (profileNameElement) {
        profileNameElement.textContent = AppState.currentUser.name;
    }
    
    // Update profile details
    updateProfileDetails();
    updateProfileBadges();
}

// Update profile details
function updateProfileDetails() {
    const user = AppState.currentUser;
    if (!user) return;
    
    // Update profile location
    const profileLocation = document.querySelector('.profile-info p');
    if (profileLocation) {
        profileLocation.textContent = user.county + ' County, Kenya';
    }
    
    // Update detail grid
    const detailGrid = document.querySelector('.detail-grid');
    if (detailGrid) {
        detailGrid.innerHTML = `
            <div class="detail-item">
                <span class="detail-label">Farming Type:</span>
                <span class="detail-value">${formatFarmingType(user.farmingType)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Primary Crops:</span>
                <span class="detail-value">${user.primaryCrops || 'Not specified'}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Farm Size:</span>
                <span class="detail-value">${user.farmSize || 'Not specified'} acres</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Experience:</span>
                <span class="detail-value">${user.experience || 'Not specified'}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Language:</span>
                <span class="detail-value">${formatLanguage(user.language)}</span>
            </div>
        `;
    }
}

// Format farming type for display
function formatFarmingType(type) {
    const types = {
        'crop-farmer': 'Crop Farmer',
        'pastoralist': 'Pastoralist',
        'mixed-farming': 'Mixed Farming',
        'agro-pastoralist': 'Agro-pastoralist'
    };
    return types[type] || type;
}

// Format language for display
function formatLanguage(lang) {
    const languages = {
        'swahili': 'Swahili',
        'english': 'English',
        'kikuyu': 'Kikuyu',
        'kalenjin': 'Kalenjin',
        'maasai': 'Maasai',
        'luo': 'Luo'
    };
    return languages[lang] || lang;
}

// Open section
function openSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`[data-section="${sectionName}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    AppState.currentSection = sectionName;
    
    // Load section-specific data
    switch(sectionName) {
        case 'dashboard':
            updateDashboard();
            break;
        case 'learn':
            updateModulesGrid();
            break;
        case 'community':
            updateCommunityPosts();
            break;
        case 'knowledge':
            // Knowledge library is static for now
            break;
        case 'profile':
            updateUserInterface();
            break;
    }
}

// Update dashboard
function updateDashboard() {
    updateRecommendedModules();
    updateProgressWidget();
    updateCommunityHighlights();
}

// Update recommended modules
function updateRecommendedModules() {
    const container = document.getElementById('recommended-modules');
    if (!container) return;
    
    const recommendations = AppState.recommendations.slice(0, 3);
    
    container.innerHTML = recommendations.map(rec => {
        const module = AppState.modules.find(m => m.id === rec.moduleId);
        if (!module) return '';
        
        return `
            <div class="module-card" data-module-id="${module.id}">
                <div class="module-header">
                    <div class="module-icon">
                        <i class="${module.icon}"></i>
                    </div>
                    <div class="module-status ${getModuleStatus(module.id)}">${getModuleStatus(module.id)}</div>
                </div>
                <div class="module-title">${module.title}</div>
                <div class="module-description">${module.description}</div>
                <div class="module-meta">
                    <div class="module-duration">
                        <i class="fas fa-clock"></i>
                        ${module.duration}
                    </div>
                    <div class="module-difficulty ${module.difficulty}">
                        <i class="fas fa-star"></i>
                        ${module.difficulty}
                    </div>
                </div>
                <div class="module-actions">
                    <button class="btn btn-primary" onclick="openModule('${module.id}')">
                        ${getModuleStatus(module.id) === 'completed' ? 'Review' : 
                          getModuleStatus(module.id) === 'in-progress' ? 'Resume' : 'Start Learning'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Update progress widget
function updateProgressWidget() {
    const completedModules = Object.values(AppState.userProgress).filter(p => p.status === 'completed').length;
    const totalModules = AppState.modules.length;
    const progressPercentage = Math.round((completedModules / totalModules) * 100);
    
    // Update progress bar
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        progressFill.style.width = progressPercentage + '%';
    }
    
    // Update progress text
    const progressText = document.querySelector('.progress-text');
    if (progressText) {
        progressText.textContent = `${progressPercentage}% of your learning path completed`;
    }
    
    // Update stats
    const statNumbers = document.querySelectorAll('.progress-stats .stat-number');
    if (statNumbers.length >= 3) {
        statNumbers[0].textContent = completedModules;
        
        // Calculate average score
        const scores = Object.values(AppState.userProgress)
            .filter(p => p.quizScore !== undefined)
            .map(p => p.quizScore);
        const averageScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
        statNumbers[1].textContent = averageScore + '%';
        
        // Count badges (completed modules with high scores)
        const badges = Object.values(AppState.userProgress)
            .filter(p => p.status === 'completed' && p.quizScore >= 80).length;
        statNumbers[2].textContent = badges;
    }
}

// Update community highlights
function updateCommunityHighlights() {
    const container = document.querySelector('.highlight-posts');
    if (!container) return;
    
    const recentPosts = AppState.communityPosts.slice(0, 2);
    
    container.innerHTML = recentPosts.map(post => `
        <div class="highlight-post">
            <div class="post-avatar">${getUserAvatar(post.author)}</div>
            <div class="post-content">
                <div class="post-author">${post.author}</div>
                <div class="post-text">${post.content}</div>
                <div class="post-time">${formatTimeAgo(post.timestamp)}</div>
            </div>
        </div>
    `).join('');
}

// Update modules grid
function updateModulesGrid() {
    const container = document.getElementById('modules-grid');
    if (!container) return;
    
    container.innerHTML = AppState.modules.map(module => `
        <div class="module-card" data-module-id="${module.id}">
            <div class="module-header">
                <div class="module-icon">
                    <i class="${module.icon}"></i>
                </div>
                <div class="module-status ${getModuleStatus(module.id)}">${getModuleStatus(module.id)}</div>
            </div>
            <div class="module-title">${module.title}</div>
            <div class="module-description">${module.description}</div>
            <div class="module-meta">
                <div class="module-duration">
                    <i class="fas fa-clock"></i>
                    ${module.duration}
                </div>
                <div class="module-difficulty ${module.difficulty}">
                    <i class="fas fa-star"></i>
                    ${module.difficulty}
                </div>
            </div>
            ${getModuleProgress(module.id) ? `
                <div class="module-progress">
                    <div class="progress-label">
                        <span>Progress</span>
                        <span class="progress-percentage">${getModuleProgress(module.id)}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${getModuleProgress(module.id)}%"></div>
                    </div>
                </div>
            ` : ''}
            <div class="module-actions">
                <button class="btn btn-primary" onclick="openModule('${module.id}')">
                    ${getModuleStatus(module.id) === 'completed' ? 'Review' : 
                      getModuleStatus(module.id) === 'in-progress' ? 'Resume' : 'Start Learning'}
                </button>
            </div>
        </div>
    `).join('');
}

// Filter modules
function filterModules(filter) {
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
    
    // Filter modules
    const filteredModules = filter === 'all' ? AppState.modules : 
        AppState.modules.filter(module => module.category === filter);
    
    const container = document.getElementById('modules-grid');
    if (!container) return;
    
    container.innerHTML = filteredModules.map(module => `
        <div class="module-card" data-module-id="${module.id}">
            <div class="module-header">
                <div class="module-icon">
                    <i class="${module.icon}"></i>
                </div>
                <div class="module-status ${getModuleStatus(module.id)}">${getModuleStatus(module.id)}</div>
            </div>
            <div class="module-title">${module.title}</div>
            <div class="module-description">${module.description}</div>
            <div class="module-meta">
                <div class="module-duration">
                    <i class="fas fa-clock"></i>
                    ${module.duration}
                </div>
                <div class="module-difficulty ${module.difficulty}">
                    <i class="fas fa-star"></i>
                    ${module.difficulty}
                </div>
            </div>
            ${getModuleProgress(module.id) ? `
                <div class="module-progress">
                    <div class="progress-label">
                        <span>Progress</span>
                        <span class="progress-percentage">${getModuleProgress(module.id)}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${getModuleProgress(module.id)}%"></div>
                    </div>
                </div>
            ` : ''}
            <div class="module-actions">
                <button class="btn btn-primary" onclick="openModule('${module.id}')">
                    ${getModuleStatus(module.id) === 'completed' ? 'Review' : 
                      getModuleStatus(module.id) === 'in-progress' ? 'Resume' : 'Start Learning'}
                </button>
            </div>
        </div>
    `).join('');
}

// Update community posts
function updateCommunityPosts() {
    const container = document.getElementById('recent-posts');
    if (!container) return;
    
    container.innerHTML = AppState.communityPosts.slice(0, 5).map(post => `
        <div class="post-item">
            <div class="post-item-header">
                <div class="post-item-title">${post.title}</div>
                <div class="post-item-category">${post.category}</div>
            </div>
            <div class="post-item-content">${post.content}</div>
            <div class="post-item-footer">
                <div class="post-item-author">${post.author}</div>
                <div class="post-item-stats">
                    <div class="post-stat">
                        <i class="fas fa-comments"></i>
                        <span>${post.replies}</span>
                    </div>
                    <div class="post-stat">
                        <i class="fas fa-thumbs-up"></i>
                        <span>${post.likes}</span>
                    </div>
                    <div class="post-stat">
                        <i class="fas fa-clock"></i>
                        <span>${formatTimeAgo(post.timestamp)}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Open module
function openModule(moduleId) {
    const module = AppState.modules.find(m => m.id === moduleId);
    if (!module) return;
    
    // Update modal title
    document.getElementById('module-title').textContent = module.title;
    
    // Generate module content
    const content = generateModuleContent(module);
    document.getElementById('module-content').innerHTML = content;
    
    // Show modal
    showModal('module-modal');
    
    // Mark as started if not already
    if (!AppState.userProgress[moduleId]) {
        AppState.userProgress[moduleId] = {
            status: 'in-progress',
            startDate: new Date().toISOString(),
            progress: 0
        };
        saveUserProgress();
        
        // Update the UI to reflect the new status
        updateDashboard();
    }
}

// Generate module content
function generateModuleContent(module) {
    return `
        <div class="content-tabs">
            <button class="content-tab active" data-tab="overview">Overview</button>
            <button class="content-tab" data-tab="video">Video</button>
            <button class="content-tab" data-tab="audio">Audio</button>
            <button class="content-tab" data-tab="quiz">Quiz</button>
        </div>
        
        <div class="content-panel active" id="overview-panel">
            <h3>Module Overview</h3>
            <p>${module.description}</p>
            <div class="module-meta">
                <div><strong>Duration:</strong> ${module.duration}</div>
                <div><strong>Difficulty:</strong> ${module.difficulty}</div>
                <div><strong>Category:</strong> ${module.category}</div>
            </div>
            <h4>What You'll Learn:</h4>
            <ul>
                ${module.learningObjectives.map(obj => `<li>${obj}</li>`).join('')}
            </ul>
        </div>
        
        <div class="content-panel" id="video-panel">
            <h3>Video Lesson</h3>
            <div class="video-container">
                ${module.content.video && module.content.video.includes('youtu.be') ? 
                    `<iframe width="100%" height="300" src="https://www.youtube.com/embed/${module.content.video.split('/').pop().split('?')[0]}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>` :
                    `<div class="video-placeholder">
                        <i class="fas fa-play-circle"></i>
                        <p>Video content will be loaded here</p>
                        <p><em>${module.title} - ${module.duration}</em></p>
                    </div>`
                }
            </div>
            <p>This video lesson covers the key concepts and practical applications of ${module.title.toLowerCase()}.</p>
        </div>
        
        <div class="content-panel" id="audio-panel">
            <h3>Audio Narration</h3>
            <div class="audio-container">
                <div class="audio-placeholder">
                    <i class="fas fa-volume-up"></i>
                    <p>Audio narration available in ${AppState.currentUser?.language || 'English'}</p>
                    <button class="btn btn-primary">Play Audio</button>
                </div>
            </div>
        </div>
        
        <div class="content-panel" id="quiz-panel">
            <h3>Knowledge Check</h3>
            <div class="quiz-container">
                <div class="quiz-question">${module.quiz.question}</div>
                <div class="quiz-options">
                    ${module.quiz.options.map((option, index) => `
                        <div class="quiz-option" data-option="${index}">
                            ${String.fromCharCode(65 + index)}. ${option}
                        </div>
                    `).join('')}
                </div>
                <button class="btn btn-primary" onclick="submitQuiz('${module.id}')" style="margin-top: 1rem; display: none;" id="submit-quiz">Submit Answer</button>
                <div id="quiz-result" style="display: none;"></div>
            </div>
        </div>
    `;
}

// Switch content tab
function switchContentTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.content-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Update panels
    document.querySelectorAll('.content-panel').forEach(panel => {
        panel.classList.remove('active');
    });
    document.getElementById(`${tabName}-panel`).classList.add('active');
}

// Select quiz option
function selectQuizOption(optionElement) {
    // Remove previous selection
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selection to clicked option
    optionElement.classList.add('selected');
    
    // Show submit button
    document.getElementById('submit-quiz').style.display = 'block';
}

// Submit quiz
function submitQuiz(moduleId) {
    const selectedOption = document.querySelector('.quiz-option.selected');
    if (!selectedOption) {
        showNotification('Please select an answer', 'error');
        return;
    }
    
    const module = AppState.modules.find(m => m.id === moduleId);
    const selectedIndex = parseInt(selectedOption.dataset.option);
    const isCorrect = selectedIndex === module.quiz.correctAnswer;
    
    // Show result
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'block';
    
    if (isCorrect) {
        resultDiv.innerHTML = `
            <div style="color: var(--success-color); font-weight: 600;">
                <i class="fas fa-check-circle"></i> Correct! Well done.
            </div>
        `;
        selectedOption.classList.add('correct');
    } else {
        resultDiv.innerHTML = `
            <div style="color: var(--error-color); font-weight: 600;">
                <i class="fas fa-times-circle"></i> Not quite right. The correct answer is ${String.fromCharCode(65 + module.quiz.correctAnswer)}.
            </div>
        `;
        selectedOption.classList.add('incorrect');
        
        // Highlight correct answer
        document.querySelectorAll('.quiz-option').forEach(option => {
            if (parseInt(option.dataset.option) === module.quiz.correctAnswer) {
                option.classList.add('correct');
            }
        });
    }
    
    // Update progress
    const score = isCorrect ? 100 : 0;
    AppState.userProgress[moduleId] = {
        ...AppState.userProgress[moduleId],
        quizScore: score,
        quizCompleted: true,
        status: isCorrect ? 'completed' : 'in-progress'
    };
    
    // If completed, mark module as completed
    if (isCorrect && AppState.userProgress[moduleId].progress >= 100) {
        AppState.userProgress[moduleId].status = 'completed';
        AppState.userProgress[moduleId].completionDate = new Date().toISOString();
        
        // Award badge based on module
        const module = AppState.modules.find(m => m.id === moduleId);
        const badgeName = getModuleBadge(moduleId);
        
        // Store badge in user profile
        if (!AppState.currentUser.badges) {
            AppState.currentUser.badges = [];
        }
        if (!AppState.currentUser.badges.includes(badgeName)) {
            AppState.currentUser.badges.push(badgeName);
            localStorage.setItem('climateAdaptUser', JSON.stringify(AppState.currentUser));
            showBadgeNotification(badgeName);
        }
        
        showNotification('Congratulations! Module completed successfully!', 'success');
    }
    
    saveUserProgress();
    updateDashboard();
}

// Generate recommendations
function generateRecommendations() {
    if (!AppState.currentUser) return;
    
    const user = AppState.currentUser;
    const recommendations = [];
    
    // Filter modules based on user profile
    const relevantModules = AppState.modules.filter(module => {
        // Check if user has already completed this module
        if (AppState.userProgress[module.id]?.status === 'completed') {
            return false;
        }
        
        // Check farming type relevance
        if (user.farmingType === 'pastoralist' && module.category === 'livestock') {
            return true;
        }
        if (user.farmingType === 'crop-farmer' && ['drought', 'soil', 'crops'].includes(module.category)) {
            return true;
        }
        if (user.farmingType === 'mixed-farming') {
            return true;
        }
        
        // Default recommendations
        return ['drought', 'soil'].includes(module.category);
    });
    
    // Sort by priority and return top recommendations
    AppState.recommendations = relevantModules
        .sort((a, b) => {
            const aProgress = AppState.userProgress[a.id]?.progress || 0;
            const bProgress = AppState.userProgress[b.id]?.progress || 0;
            return bProgress - aProgress;
        })
        .slice(0, 6)
        .map(module => ({
            moduleId: module.id,
            priority: Math.random() * 100, // Random priority for demo
            reason: `Recommended for ${user.farmingType} farmers`
        }));
}

// Get module status
function getModuleStatus(moduleId) {
    const progress = AppState.userProgress[moduleId];
    if (!progress) return 'not-started';
    return progress.status || 'not-started';
}

// Get module progress percentage
function getModuleProgress(moduleId) {
    const progress = AppState.userProgress[moduleId];
    if (!progress) return 0;
    return progress.progress || 0;
}

// Save user progress
function saveUserProgress() {
    localStorage.setItem('userProgress', JSON.stringify(AppState.userProgress));
}

// Show modal
function showModal(modalId) {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('active');
    
    // Hide all modals
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
    
    // Show target modal
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

// Close modal
function closeModal(modalId = null) {
    // Handle dynamically created modals (like knowledge modals)
    const activeOverlays = document.querySelectorAll('.modal-overlay.active');
    activeOverlays.forEach(overlay => {
        overlay.classList.remove('active');
        // Remove the overlay from DOM if it's dynamically created
        if (overlay.closest('.modal-overlay') && !overlay.id) {
            overlay.remove();
        }
    });
    
    // Handle static modals by ID
    if (modalId) {
        const overlay = document.getElementById('modal-overlay');
        if (overlay) {
            overlay.classList.remove('active');
        }
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
        }
    }
}

// Show registration modal
function showRegistrationModal() {
    showModal('registration-modal');
}

// Open new post modal
function openNewPostModal() {
    showModal('new-post-modal');
}

// Handle new post
function handleNewPost(e) {
    e.preventDefault();
    
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;
    const category = document.getElementById('post-category').value;
    
    const newPost = {
        id: Date.now().toString(),
        title,
        content,
        category,
        author: AppState.currentUser.name,
        timestamp: new Date().toISOString(),
        replies: 0,
        likes: 0
    };
    
    AppState.communityPosts.unshift(newPost);
    
    // Save to localStorage
    localStorage.setItem('communityPosts', JSON.stringify(AppState.communityPosts));
    
    // Close modal and reset form
    closeModal('new-post-modal');
    e.target.reset();
    
    // Update community posts
    updateCommunityPosts();
    
    showNotification('Post created successfully!', 'success');
}

// Open forum category
function openForumCategory(category) {
    // Filter posts by category
    const filteredPosts = AppState.communityPosts.filter(post => post.category === category);
    
    // Update posts list
    const container = document.getElementById('recent-posts');
    if (container) {
        container.innerHTML = filteredPosts.map(post => `
            <div class="post-item">
                <div class="post-item-header">
                    <div class="post-item-title">${post.title}</div>
                    <div class="post-item-category">${post.category}</div>
                </div>
                <div class="post-item-content">${post.content}</div>
                <div class="post-item-footer">
                    <div class="post-item-author">${post.author}</div>
                    <div class="post-item-stats">
                        <div class="post-stat">
                            <i class="fas fa-comments"></i>
                            <span>${post.replies}</span>
                        </div>
                        <div class="post-stat">
                            <i class="fas fa-thumbs-up"></i>
                            <span>${post.likes}</span>
                        </div>
                        <div class="post-stat">
                            <i class="fas fa-clock"></i>
                            <span>${formatTimeAgo(post.timestamp)}</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Handle knowledge search
function handleKnowledgeSearch(e) {
    const query = e.target.value.toLowerCase();
    
    if (query.length < 2) {
        // Reset to original content
        return;
    }
    
    // Filter knowledge items (this would be more comprehensive in a real app)
    document.querySelectorAll('.knowledge-item').forEach(item => {
        const title = item.querySelector('h4').textContent.toLowerCase();
        const description = item.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(query) || description.includes(query)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Handle knowledge item click to show detailed content
function openKnowledgeItem(itemId) {
    const knowledgeData = getIndigenousKnowledgeData();
    const item = knowledgeData.find(k => k.id === itemId);
    
    if (!item) return;
    
    // Create detailed modal
    const modalContent = `
        <div class="modal-overlay active" onclick="closeModal()">
            <div class="modal knowledge-modal" onclick="event.stopPropagation()">
                <div class="modal-header">
                    <h2>${item.title}</h2>
                    <button class="modal-close" onclick="closeModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="knowledge-detail">
                        <div class="knowledge-meta">
                            <span class="community-tag">${item.community} Community</span>
                            <span class="region-tag">${item.region}</span>
                            <span class="accuracy-tag">${item.accuracy}</span>
                        </div>
                        
                        <div class="knowledge-section">
                            <h3>Traditional Knowledge</h3>
                            <p>${item.detailedContent}</p>
                        </div>
                        
                        <div class="knowledge-section">
                            <h3>Practical Application</h3>
                            <p>${item.practicalApplication}</p>
                        </div>
                        
                        <div class="knowledge-section">
                            <h3>Modern Validation</h3>
                            <p>${item.modernValidation}</p>
                        </div>
                        
                        <div class="knowledge-section">
                            <h3>Key Indicators</h3>
                            <ul class="indicators-list">
                                ${item.indicators.map(indicator => `<li>${indicator}</li>`).join('')}
                            </ul>
                        </div>
                        
                        <div class="knowledge-source">
                            <p><strong>Source:</strong> ${item.source}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = modalContent;
    document.body.appendChild(modalContainer.firstElementChild);
}

// Utility functions
function getUserAvatar(name) {
    const avatars = ['👨‍🌾', '👩‍🌾', '🧑‍🌾', '👨‍💼', '👩‍💼'];
    const index = name.length % avatars.length;
    return avatars[index];
}

function formatTimeAgo(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = now - time;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 60) {
        return `${minutes} minutes ago`;
    } else if (hours < 24) {
        return `${hours} hours ago`;
    } else {
        return `${days} days ago`;
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--error-color)' : 'var(--primary-color)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform var(--transition-normal);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// Offline functionality
function setupOfflineDetection() {
    window.addEventListener('online', () => {
        AppState.isOnline = true;
        document.getElementById('offline-indicator').classList.remove('show');
        showNotification('You are back online!', 'success');
    });
    
    window.addEventListener('offline', () => {
        AppState.isOnline = false;
        document.getElementById('offline-indicator').classList.add('show');
        showNotification('You are offline. Some features may be limited.', 'error');
    });
}

// Download offline content
function downloadOfflineContent() {
    if (!AppState.isOnline) {
        showNotification('You need to be online to download content', 'error');
        return;
    }
    
    // Simulate downloading content
    showNotification('Downloading offline content...', 'info');
    
    setTimeout(() => {
        showNotification('Offline content downloaded successfully!', 'success');
    }, 2000);
}

// Report weather
function reportWeather() {
    showNotification('Weather reporting feature coming soon!', 'info');
}

// Edit profile
function editProfile() {
    showNotification('Profile editing feature coming soon!', 'info');
}

// Download certificate
function downloadCertificate() {
    const completedModules = Object.values(AppState.userProgress).filter(p => p.status === 'completed').length;
    
    if (completedModules < 3) {
        showNotification('Complete at least 3 modules to earn your certificate!', 'error');
        return;
    }
    
    showNotification('Certificate download feature coming soon!', 'info');
}

// Share profile
function shareProfile() {
    if (navigator.share) {
        navigator.share({
            title: 'My ClimateAdapt Progress',
            text: `I've completed ${Object.values(AppState.userProgress).filter(p => p.status === 'completed').length} modules on ClimateAdapt Kenya!`,
            url: window.location.href
        });
    } else {
        showNotification('Share feature coming soon!', 'info');
    }
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('climateAdaptUser');
        localStorage.removeItem('userProgress');
        AppState.currentUser = null;
        AppState.userProgress = {};
        
        // Reload page to show registration
        location.reload();
    }
}

// Service Worker setup for PWA
function setupServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }
}

// Badge system functions
function getModuleBadge(moduleId) {
    const badgeMap = {
        'drought-water-harvesting': 'Water Warrior',
        'soil-conservation': 'Soil Guardian',
        'drought-resistant-crops': 'Crop Champion',
        'livestock-heat-stress': 'Livestock Protector',
        'agroforestry-basics': 'Tree Planter',
        'post-harvest-storage': 'Storage Master',
        'indigenous-weather-prediction': 'Weather Sage',
        'climate-finance-access': 'Finance Navigator',
        'integrated-pest-management': 'Pest Controller',
        'market-access-climate': 'Market Expert'
    };
    return badgeMap[moduleId] || 'Achievement Badge';
}

function showBadgeNotification(badgeName) {
    // Create badge notification
    const notification = document.createElement('div');
    notification.className = 'badge-notification';
    notification.innerHTML = `
        <div class="badge-content">
            <div class="badge-icon">🏆</div>
            <div class="badge-text">
                <div class="badge-title">Badge Earned!</div>
                <div class="badge-name">${badgeName}</div>
            </div>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #1e3a8a, #059669);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 1rem;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.5s ease-out;
        min-width: 250px;
        border: 2px solid #fbbf24;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 500);
    }, 5000);
}

function updateProfileBadges() {
    if (!AppState.currentUser || !AppState.currentUser.badges) return;
    
    const badgeContainer = document.querySelector('.profile-badges');
    if (badgeContainer) {
        badgeContainer.innerHTML = AppState.currentUser.badges.map(badge => 
            `<span class="badge">${badge}</span>`
        ).join('');
    }
}

// Download content functionality
function downloadOfflineContent() {
    if (!AppState.isOnline) {
        showNotification('You need to be online to download content', 'error');
        return;
    }
    
    // Show download modal
    const downloadModal = `
        <div class="modal-overlay active" onclick="closeModal()">
            <div class="modal" onclick="event.stopPropagation()">
                <div class="modal-header">
                    <h2>Download Offline Content</h2>
                    <button class="modal-close" onclick="closeModal()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="download-options">
                        <h3>Select Content to Download:</h3>
                        <div class="download-list">
                            ${AppState.modules.map(module => `
                                <div class="download-item">
                                    <div class="download-info">
                                        <h4>${module.title}</h4>
                                        <p>${module.duration} • ${module.difficulty}</p>
                                    </div>
                                    <button class="btn btn-primary" onclick="downloadModule('${module.id}')">
                                        <i class="fas fa-download"></i> Download
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                        <div class="download-all">
                            <button class="btn btn-secondary btn-full" onclick="downloadAllModules()">
                                <i class="fas fa-download"></i> Download All Modules
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = downloadModal;
    document.body.appendChild(modalContainer.firstElementChild);
}

function downloadModule(moduleId) {
    const module = AppState.modules.find(m => m.id === moduleId);
    if (!module) return;
    
    // Simulate download
    showNotification(`Downloading ${module.title}...`, 'info');
    
    // Store in offline storage
    const offlineContent = {
        module: module,
        downloadedAt: new Date().toISOString(),
        userId: AppState.currentUser.id
    };
    
    let downloadedModules = JSON.parse(localStorage.getItem('downloadedModules') || '[]');
    downloadedModules = downloadedModules.filter(m => m.module.id !== moduleId);
    downloadedModules.push(offlineContent);
    localStorage.setItem('downloadedModules', JSON.stringify(downloadedModules));
    
    setTimeout(() => {
        showNotification(`${module.title} downloaded successfully!`, 'success');
    }, 2000);
}

function downloadAllModules() {
    showNotification('Downloading all modules...', 'info');
    
    let downloadedModules = [];
    AppState.modules.forEach(module => {
        const offlineContent = {
            module: module,
            downloadedAt: new Date().toISOString(),
            userId: AppState.currentUser.id
        };
        downloadedModules.push(offlineContent);
    });
    
    localStorage.setItem('downloadedModules', JSON.stringify(downloadedModules));
    
    setTimeout(() => {
        showNotification('All modules downloaded successfully!', 'success');
        closeModal();
    }, 3000);
}

// Export functions for global access
window.openSection = openSection;
window.openModule = openModule;
window.openNewPostModal = openNewPostModal;
window.closeModal = closeModal;
window.downloadOfflineContent = downloadOfflineContent;
window.reportWeather = reportWeather;
window.editProfile = editProfile;
window.downloadCertificate = downloadCertificate;
window.shareProfile = shareProfile;
window.logout = logout;
window.downloadModule = downloadModule;
window.downloadAllModules = downloadAllModules;
