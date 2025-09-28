// Enhanced Gamified Campus Placement Portal Application
class CampusPlacementApp {
    constructor() {
        this.currentUser = null;
        this.users = this.initializeUsers();
        this.jobs = this.initializeJobs();
        this.applications = this.initializeApplications();
        this.notifications = this.initializeNotifications();
        this.interviews = this.initializeInterviews();
        
        // Gamification data
        this.xpActivities = this.initializeXPActivities();
        this.levelSystem = this.initializeLevelSystem();
        this.badgeCategories = this.initializeBadgeCategories();
        this.leaderboardData = this.initializeLeaderboardData();
        this.activeQuests = this.initializeActiveQuests();
        this.chatbotFeatures = this.initializeChatbotFeatures();
        this.sampleChatMessages = this.initializeSampleChatMessages();
        
        // AI Chatbot state
        this.chatHistory = [];
        this.isTyping = false;
        
        this.loadStoredData();
        this.showLandingPage();
        this.initializeEventListeners();
    }

    initializeUsers() {
        return {
            'john@student.edu': {
                email: 'john@student.edu',
                password: 'student123',
                name: 'John Doe',
                role: 'student',
                level: 3,
                xp: 1850,
                currentStreak: 7,
                earnedBadges: ['Profile Master', 'First Application', 'Interview Rookie'],
                profile: {
                    studentId: 'STU001',
                    department: 'Computer Science',
                    cgpa: 8.5,
                    year: '4th Year',
                    skills: ['JavaScript', 'React', 'Python', 'Java'],
                    phone: '+91 9876543210',
                    resume: null
                }
            },
            'admin@college.edu': {
                email: 'admin@college.edu',
                password: 'admin123',
                name: 'Admin User',
                role: 'placement_cell',
                profile: {
                    department: 'Placement Cell',
                    position: 'Senior Officer'
                }
            },
            'prof@college.edu': {
                email: 'prof@college.edu',
                password: 'faculty123',
                name: 'Prof. Smith',
                role: 'faculty',
                profile: {
                    department: 'Computer Science',
                    position: 'Assistant Professor',
                    mentees: ['john@student.edu']
                }
            },
            'hr@techcorp.com': {
                email: 'hr@techcorp.com',
                password: 'company123',
                name: 'TechCorp HR',
                role: 'company',
                profile: {
                    company: 'TechCorp',
                    position: 'HR Manager',
                    verified: true
                }
            }
        };
    }

    initializeXPActivities() {
        return {
            profileCompletion: 100,
            jobApplication: 50,
            interviewAttended: 75,
            skillVerification: 25,
            resumeUpload: 30,
            mentorInteraction: 20,
            courseCompletion: 150,
            certificateEarned: 200,
            dailyLogin: 5,
            profileUpdate: 10
        };
    }

    initializeLevelSystem() {
        return [
            {level: 1, name: "Freshman Explorer", minXP: 0, maxXP: 500, color: "#4ade80"},
            {level: 2, name: "Sophomore Seeker", minXP: 501, maxXP: 1200, color: "#60a5fa"},
            {level: 3, name: "Junior Achiever", minXP: 1201, maxXP: 2500, color: "#a78bfa"},
            {level: 4, name: "Senior Master", minXP: 2501, maxXP: 4500, color: "#fb7185"},
            {level: 5, name: "Graduate Legend", minXP: 4501, maxXP: 999999, color: "#fbbf24"}
        ];
    }

    initializeBadgeCategories() {
        return [
            {
                category: "Profile",
                badges: [
                    {name: "Profile Master", description: "Complete all profile sections", icon: "👤", xp: 50},
                    {name: "Resume Champion", description: "Upload and optimize resume", icon: "📄", xp: 30},
                    {name: "Skill Collector", description: "Add 10+ skills to profile", icon: "🎯", xp: 40}
                ]
            },
            {
                category: "Applications",
                badges: [
                    {name: "First Application", description: "Submit your first job application", icon: "🚀", xp: 25},
                    {name: "Application Streak", description: "Apply to 5 jobs in a week", icon: "📈", xp: 75},
                    {name: "Dream Job Hunter", description: "Apply to top-tier companies", icon: "⭐", xp: 100}
                ]
            },
            {
                category: "Interviews",
                badges: [
                    {name: "Interview Rookie", description: "Complete first interview", icon: "🎤", xp: 50},
                    {name: "Interview Pro", description: "Attend 5+ interviews", icon: "🏆", xp: 125},
                    {name: "Confidence Booster", description: "High interview ratings", icon: "💪", xp: 150}
                ]
            }
        ];
    }

    initializeLeaderboardData() {
        return [
            {rank: 1, name: "Sarah Chen", department: "Computer Science", xp: 3450, level: 4, badges: 12},
            {rank: 2, name: "John Doe", department: "Computer Science", xp: 1850, level: 3, badges: 8},
            {rank: 3, name: "Mike Johnson", department: "Information Technology", xp: 1650, level: 3, badges: 7},
            {rank: 4, name: "Emily Davis", department: "Computer Science", xp: 1420, level: 3, badges: 6},
            {rank: 5, name: "Alex Kim", department: "Electronics", xp: 1290, level: 3, badges: 5}
        ];
    }

    initializeActiveQuests() {
        return [
            {
                id: "skill_master",
                name: "Skill Master Quest",
                description: "Verify 3 more skills to complete",
                progress: 2,
                target: 5,
                reward: "150 XP + Skill Collector Badge",
                timeLeft: "3 days"
            },
            {
                id: "application_challenge", 
                name: "Application Challenge",
                description: "Apply to 2 more jobs this month",
                progress: 3,
                target: 5,
                reward: "100 XP + Application Streak Badge",
                timeLeft: "12 days"
            }
        ];
    }

    initializeChatbotFeatures() {
        return [
            "Career Guidance & Job Recommendations",
            "Resume Review & Optimization",
            "Interview Preparation & Mock Interviews", 
            "Skill Gap Analysis",
            "Company Research & Insights",
            "Application Status Tracking",
            "Personalized Learning Paths",
            "24/7 Placement Support"
        ];
    }

    initializeSampleChatMessages() {
        return [
            {
                type: "bot",
                message: "Hi John! 🎉 Congratulations on reaching Junior Achiever level! I noticed you're close to completing the Skill Master Quest. Would you like me to help you identify which skills to verify next?",
                timestamp: "10:30 AM"
            },
            {
                type: "user", 
                message: "Yes, please help me with that!",
                timestamp: "10:31 AM"
            },
            {
                type: "bot",
                message: "Perfect! Based on the jobs you're interested in, I recommend verifying these skills: Python (high demand), React.js (matches your profile), and SQL (foundational skill). Each verification will give you 25 XP. Would you like me to guide you through the verification process?",
                timestamp: "10:31 AM"
            }
        ];
    }

    initializeJobs() {
        return [
            {
                id: 'job_001',
                title: 'Software Developer Intern',
                company: 'TechCorp',
                department: ['Computer Science', 'Information Technology'],
                minCGPA: 7.5,
                salary: '25000',
                location: 'Bangalore',
                skills: ['JavaScript', 'React', 'Node.js'],
                deadline: '2025-10-15',
                description: 'Full-stack development internship opportunity with hands-on experience in modern web technologies.',
                postedBy: 'hr@techcorp.com',
                postedDate: '2025-09-20',
                applicants: ['john@student.edu'],
                xpReward: 50
            },
            {
                id: 'job_002',
                title: 'Data Analyst',
                company: 'DataViz Inc',
                department: ['Computer Science', 'Mathematics'],
                minCGPA: 8.0,
                salary: '30000',
                location: 'Mumbai',
                skills: ['Python', 'SQL', 'Tableau'],
                deadline: '2025-10-20',
                description: 'Data analysis and visualization role working with large datasets.',
                postedBy: 'hr@techcorp.com',
                postedDate: '2025-09-22',
                applicants: [],
                xpReward: 50
            },
            {
                id: 'job_003',
                title: 'UI/UX Designer Intern',
                company: 'DesignHub',
                department: ['Design', 'Computer Science'],
                minCGPA: 7.0,
                salary: '22000',
                location: 'Pune',
                skills: ['Figma', 'Adobe XD', 'HTML', 'CSS'],
                deadline: '2025-10-25',
                description: 'Creative design role focusing on user experience and interface design.',
                postedBy: 'hr@techcorp.com',
                postedDate: '2025-09-25',
                applicants: [],
                xpReward: 50
            }
        ];
    }

    initializeApplications() {
        return [
            {
                id: 'app_001',
                jobId: 'job_001',
                studentEmail: 'john@student.edu',
                status: 'pending_mentor_approval',
                appliedDate: '2025-09-26',
                mentorApproved: false,
                companyStatus: 'not_reviewed',
                feedback: null
            }
        ];
    }

    initializeNotifications() {
        return [
            {
                id: 'notif_001',
                userId: 'john@student.edu',
                title: 'Daily Login Streak! 🔥',
                message: 'Congratulations! You\'ve maintained a 7-day login streak. Keep it up to earn bonus XP!',
                type: 'success',
                read: false,
                timestamp: new Date().toISOString()
            },
            {
                id: 'notif_002',
                userId: 'john@student.edu',
                title: 'Quest Progress Update 🎯',
                message: 'You\'re 60% complete with the Skill Master Quest. Verify 3 more skills to earn 150 XP!',
                type: 'info',
                read: false,
                timestamp: new Date().toISOString()
            }
        ];
    }

    initializeInterviews() {
        return [
            {
                id: 'int_001',
                jobId: 'job_001',
                studentEmail: 'john@student.edu',
                companyEmail: 'hr@techcorp.com',
                scheduledDate: '2025-10-05',
                scheduledTime: '10:00',
                status: 'scheduled',
                mode: 'online',
                meetingLink: 'https://meet.google.com/abc-defg-hij',
                feedback: null
            }
        ];
    }

    initializeEventListeners() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupEventListeners();
            });
        } else {
            this.setupEventListeners();
        }
    }

    setupEventListeners() {
        // Landing page navigation
        const getStartedBtns = ['getStartedBtn', 'heroGetStarted', 'ctaGetStarted'];
        getStartedBtns.forEach(btnId => {
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.addEventListener('click', () => this.showLoginPage());
            }
        });

        // Login page navigation
        const backToHome = document.getElementById('backToHome');
        if (backToHome) {
            backToHome.addEventListener('click', () => this.showLandingPage());
        }

        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Demo account selection
        document.querySelectorAll('.demo-account').forEach(account => {
            account.addEventListener('click', () => {
                const email = account.dataset.email;
                const password = account.dataset.password;
                const role = account.dataset.role;
                
                const emailInput = document.getElementById('email');
                const passwordInput = document.getElementById('password');
                const roleInput = document.getElementById('role');
                
                if (emailInput) emailInput.value = email;
                if (passwordInput) passwordInput.value = password;
                if (roleInput) roleInput.value = role;
            });
        });

        this.setupDashboardListeners();
    }

    setupDashboardListeners() {
        // Logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.toggleTheme();
            });
        }

        // AI Chatbot
        const aiChatBtn = document.getElementById('aiChatBtn');
        if (aiChatBtn) {
            aiChatBtn.addEventListener('click', () => {
                this.toggleAIChatbot();
            });
        }

        const closeChatbot = document.getElementById('closeChatbot');
        if (closeChatbot) {
            closeChatbot.addEventListener('click', () => {
                this.toggleAIChatbot();
            });
        }

        const sendChatBtn = document.getElementById('sendChatBtn');
        if (sendChatBtn) {
            sendChatBtn.addEventListener('click', () => {
                this.sendChatMessage();
            });
        }

        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendChatMessage();
                }
            });
        }

        // Notifications
        const notificationBtn = document.getElementById('notificationBtn');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', () => {
                this.toggleNotificationsPanel();
            });
        }

        const closeNotifications = document.getElementById('closeNotifications');
        if (closeNotifications) {
            closeNotifications.addEventListener('click', () => {
                this.toggleNotificationsPanel();
            });
        }

        // Job search
        const jobSearch = document.getElementById('jobSearch');
        if (jobSearch) {
            jobSearch.addEventListener('input', (e) => {
                this.filterJobs(e.target.value);
            });
        }

        // Add job button
        const addJobBtn = document.getElementById('addJobBtn');
        if (addJobBtn) {
            addJobBtn.addEventListener('click', () => {
                this.showJobPostingModal();
            });
        }

        // Job posting form
        const jobPostingForm = document.getElementById('jobPostingForm');
        if (jobPostingForm) {
            jobPostingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleJobPosting();
            });
        }

        // Modal close buttons
        const closeJobModal = document.getElementById('closeJobModal');
        if (closeJobModal) {
            closeJobModal.addEventListener('click', () => {
                this.hideJobApplicationModal();
            });
        }

        const closeJobPostingModal = document.getElementById('closeJobPostingModal');
        if (closeJobPostingModal) {
            closeJobPostingModal.addEventListener('click', () => {
                this.hideJobPostingModal();
            });
        }

        // Achievement and Level Up popup close
        const closeLevelUp = document.getElementById('closeLevelUp');
        if (closeLevelUp) {
            closeLevelUp.addEventListener('click', () => {
                this.hideLevelUpPopup();
            });
        }
    }

    loadStoredData() {
        console.log('Using demo data for gamified campus placement portal');
    }

    saveData() {
        console.log('Data saved to memory');
    }

    showLandingPage() {
        this.showPage('landingPage');
    }

    showLoginPage() {
        this.showPage('loginPage');
    }

    showDashboardPage() {
        this.showPage('dashboardPage');
        this.setupNavigation();
        this.updateWelcomeText();
        this.updateNotificationCount();
        this.updateGamificationBar();
        this.showDashboard();
        this.loadInitialChatMessages();
    }

    showPage(pageId) {
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            setTimeout(() => {
                targetPage.classList.add('active');
            }, 100);
        }
    }

    handleLogin() {
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const roleInput = document.getElementById('role');
        
        if (!emailInput || !passwordInput || !roleInput) {
            this.showError('Form elements not found');
            return;
        }

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const role = roleInput.value.trim();

        if (!email || !password || !role) {
            this.showError('Please fill in all fields');
            return;
        }

        const user = this.users[email];

        if (user && user.password === password && user.role === role) {
            this.currentUser = user;
            console.log('Login successful for:', user.name);
            
            // Award daily login XP for students
            if (user.role === 'student') {
                this.awardXP('dailyLogin');
            }
            
            this.showDashboardPage();
        } else {
            this.showError('Invalid credentials. Please check your email, password, and role.');
        }
    }

    handleLogout() {
        this.currentUser = null;
        this.chatHistory = [];
        this.showLoginPage();
        
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.reset();
        }
    }

    updateGamificationBar() {
        const gamificationBar = document.getElementById('gamificationBar');
        
        if (this.currentUser?.role === 'student') {
            if (gamificationBar) {
                gamificationBar.classList.remove('hidden');
                
                const currentLevel = this.getCurrentLevel();
                const nextLevel = this.getNextLevel();
                
                document.getElementById('currentLevel').textContent = currentLevel.level;
                document.getElementById('levelTitle').textContent = currentLevel.name;
                document.getElementById('currentXP').textContent = this.currentUser.xp;
                document.getElementById('nextLevelXP').textContent = nextLevel ? nextLevel.minXP : 'MAX';
                document.getElementById('streakCount').textContent = this.currentUser.currentStreak || 0;
                
                // Update progress bar
                const progressFill = document.getElementById('xpProgressFill');
                if (progressFill && nextLevel) {
                    const progress = ((this.currentUser.xp - currentLevel.minXP) / (nextLevel.minXP - currentLevel.minXP)) * 100;
                    progressFill.style.width = `${Math.min(progress, 100)}%`;
                }
            }
        } else if (gamificationBar) {
            gamificationBar.classList.add('hidden');
        }
    }

    getCurrentLevel() {
        const userXP = this.currentUser?.xp || 0;
        return this.levelSystem.find(level => userXP >= level.minXP && userXP <= level.maxXP) || this.levelSystem[0];
    }

    getNextLevel() {
        const currentLevel = this.getCurrentLevel();
        return this.levelSystem.find(level => level.level === currentLevel.level + 1);
    }

    awardXP(activity, customAmount = null) {
        if (this.currentUser?.role !== 'student') return;
        
        const xpAmount = customAmount || this.xpActivities[activity] || 0;
        const previousXP = this.currentUser.xp;
        const previousLevel = this.getCurrentLevel();
        
        this.currentUser.xp += xpAmount;
        
        const newLevel = this.getCurrentLevel();
        
        // Check for level up
        if (newLevel.level > previousLevel.level) {
            this.showLevelUpPopup(newLevel);
        }
        
        // Update gamification bar
        this.updateGamificationBar();
        
        // Show XP gained notification
        this.showXPGainedNotification(xpAmount);
        
        this.saveData();
    }

    showXPGainedNotification(xp) {
        const notification = document.createElement('div');
        notification.className = 'xp-notification';
        notification.innerHTML = `+${xp} XP`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--color-success);
            color: var(--color-white);
            padding: var(--space-8) var(--space-16);
            border-radius: var(--radius-full);
            font-weight: var(--font-weight-bold);
            z-index: 1000;
            animation: slideIn 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOut 0.3s ease-in';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            }
        }, 2000);
    }

    showLevelUpPopup(newLevel) {
        const popup = document.getElementById('levelUpPopup');
        const newLevelEl = document.getElementById('newLevel');
        const newLevelTitle = document.getElementById('newLevelTitle');
        
        if (popup && newLevelEl && newLevelTitle) {
            newLevelEl.textContent = newLevel.level;
            newLevelTitle.textContent = newLevel.name;
            newLevelTitle.style.color = newLevel.color;
            
            popup.classList.remove('hidden');
        }
    }

    hideLevelUpPopup() {
        const popup = document.getElementById('levelUpPopup');
        if (popup) {
            popup.classList.add('hidden');
        }
    }

    setupNavigation() {
        const navMenu = document.getElementById('navMenu');
        if (!navMenu) return;
        
        const navItems = this.getNavigationItems();
        
        navMenu.innerHTML = navItems.map(item => `
            <div class="nav-item ${item.id === 'dashboard' ? 'active' : ''}" data-view="${item.id}">
                ${item.label}
            </div>
        `).join('');

        navMenu.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                const view = item.dataset.view;
                this.showView(view);
                
                navMenu.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
            });
        });
    }

    getNavigationItems() {
        const commonItems = [
            { id: 'dashboard', label: '🏠 Dashboard' },
            { id: 'profile', label: '👤 Profile' }
        ];

        switch (this.currentUser?.role) {
            case 'student':
                return [
                    ...commonItems,
                    { id: 'jobs', label: '💼 Job Opportunities' },
                    { id: 'applications', label: '📝 My Applications' },
                    { id: 'leaderboard', label: '🏆 Leaderboards' },
                    { id: 'achievements', label: '🏅 Achievements' },
                    { id: 'quests', label: '🎯 Active Quests' },
                    { id: 'interview', label: '🎤 Interviews' }
                ];
            case 'placement_cell':
                return [
                    ...commonItems,
                    { id: 'jobs', label: '💼 Manage Jobs' },
                    { id: 'applications', label: '📝 Applications' },
                    { id: 'analytics', label: '📊 Analytics' }
                ];
            case 'faculty':
                return [
                    ...commonItems,
                    { id: 'applications', label: '✅ Approvals' },
                    { id: 'analytics', label: '📊 Student Progress' }
                ];
            case 'company':
                return [
                    ...commonItems,
                    { id: 'jobs', label: '💼 My Job Posts' },
                    { id: 'applications', label: '👥 Candidates' },
                    { id: 'interview', label: '🎤 Interviews' }
                ];
            default:
                return commonItems;
        }
    }

    showView(viewId) {
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
            view.classList.add('hidden');
        });

        const targetView = document.getElementById(`${viewId}View`);
        if (targetView) {
            targetView.classList.remove('hidden');
            setTimeout(() => {
                targetView.classList.add('active');
            }, 50);
        }

        switch (viewId) {
            case 'dashboard':
                this.showDashboard();
                break;
            case 'profile':
                this.showProfile();
                break;
            case 'jobs':
                this.showJobs();
                break;
            case 'applications':
                this.showApplications();
                break;
            case 'leaderboard':
                this.showLeaderboard();
                break;
            case 'achievements':
                this.showAchievements();
                break;
            case 'quests':
                this.showQuests();
                break;
            case 'analytics':
                this.showAnalytics();
                break;
            case 'interview':
                this.showInterviews();
                break;
        }
    }

    showDashboard() {
        const content = document.getElementById('dashboardContent');
        if (!content) return;
        
        const dashboardData = this.getDashboardData();
        
        content.innerHTML = `
            ${this.currentUser?.role === 'student' ? this.getGamificationDashboard() : ''}
            <div class="dashboard-grid">
                ${dashboardData.map(item => `
                    <div class="dashboard-card">
                        <h3>${item.title}</h3>
                        <div class="metric">${item.value}</div>
                        <div class="description">${item.description}</div>
                    </div>
                `).join('')}
            </div>
            ${this.getRecentActivity()}
        `;
    }

    getGamificationDashboard() {
        const currentLevel = this.getCurrentLevel();
        const earnedBadges = this.currentUser?.earnedBadges || [];
        const activeQuests = this.activeQuests.slice(0, 2);
        
        return `
            <div class="gamification-overview">
                <div class="dashboard-grid" style="margin-bottom: var(--space-24);">
                    <div class="dashboard-card level-card">
                        <h3>🏅 Current Level</h3>
                        <div class="metric" style="color: ${currentLevel.color};">${currentLevel.level}</div>
                        <div class="description">${currentLevel.name}</div>
                    </div>
                    <div class="dashboard-card">
                        <h3>🔥 Current Streak</h3>
                        <div class="metric">${this.currentUser?.currentStreak || 0}</div>
                        <div class="description">Days logged in consecutively</div>
                    </div>
                    <div class="dashboard-card">
                        <h3>🏅 Badges Earned</h3>
                        <div class="metric">${earnedBadges.length}</div>
                        <div class="description">Achievements unlocked</div>
                    </div>
                </div>
                
                <div class="dashboard-grid">
                    <div class="card">
                        <div class="card__body">
                            <h3>🎯 Active Quests</h3>
                            ${activeQuests.map(quest => `
                                <div class="quest-preview">
                                    <div class="quest-title">${quest.name}</div>
                                    <div class="quest-progress-bar">
                                        <div class="quest-progress-fill" style="width: ${(quest.progress / quest.target) * 100}%"></div>
                                    </div>
                                    <div class="quest-progress-text">
                                        <span>${quest.progress}/${quest.target}</span>
                                        <span class="quest-reward-preview">${quest.reward}</span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="card">
                        <div class="card__body">
                            <h3>🏆 Leaderboard Position</h3>
                            ${this.getLeaderboardPreview()}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getLeaderboardPreview() {
        const userPosition = this.leaderboardData.find(item => item.name === this.currentUser?.name);
        if (userPosition) {
            return `
                <div class="leaderboard-preview">
                    <div class="user-rank">
                        <span class="rank-number">#${userPosition.rank}</span>
                        <div class="rank-info">
                            <div class="rank-name">${userPosition.name}</div>
                            <div class="rank-details">${userPosition.xp} XP • ${userPosition.badges} badges</div>
                        </div>
                    </div>
                    <div class="leaderboard-context">
                        <span class="text-secondary">Department: ${userPosition.department}</span>
                    </div>
                </div>
            `;
        }
        return '<p class="text-secondary">Complete your profile to join the leaderboard!</p>';
    }

    showLeaderboard() {
        const content = document.getElementById('leaderboardContent');
        if (!content) return;
        
        content.innerHTML = `
            <div class="leaderboard-tabs">
                <div class="leaderboard-tab active" data-type="overall">🌟 Overall</div>
                <div class="leaderboard-tab" data-type="department">🏢 Department</div>
                <div class="leaderboard-tab" data-type="weekly">⚡ Weekly</div>
                <div class="leaderboard-tab" data-type="skills">🎯 Skills</div>
            </div>
            
            <div class="leaderboard-list">
                ${this.leaderboardData.map((item, index) => `
                    <div class="leaderboard-item ${item.name === this.currentUser?.name ? 'current-user' : ''}">
                        <div class="leaderboard-rank">
                            <div class="rank-number ${index < 3 ? ['gold', 'silver', 'bronze'][index] : ''}">${item.rank}</div>
                            <div class="leaderboard-info">
                                <h4>${item.name}</h4>
                                <div class="leaderboard-meta">${item.department} • Level ${item.level}</div>
                            </div>
                        </div>
                        <div class="leaderboard-stats">
                            <div class="leaderboard-xp">${item.xp} XP</div>
                            <div class="leaderboard-badges">${item.badges} badges</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        // Add tab switching functionality
        content.querySelectorAll('.leaderboard-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                content.querySelectorAll('.leaderboard-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                // In a real app, this would load different leaderboard data
            });
        });
    }

    showAchievements() {
        const content = document.getElementById('achievementsContent');
        if (!content) return;
        
        const earnedBadges = this.currentUser?.earnedBadges || [];
        
        content.innerHTML = `
            <div class="achievement-categories">
                <div class="category-tab active" data-category="all">🌟 All</div>
                ${this.badgeCategories.map(category => `
                    <div class="category-tab" data-category="${category.category.toLowerCase()}">
                        ${this.getCategoryIcon(category.category)} ${category.category}
                    </div>
                `).join('')}
            </div>
            
            <div class="achievements-grid">
                ${this.badgeCategories.flatMap(category => 
                    category.badges.map(badge => `
                        <div class="achievement-badge ${earnedBadges.includes(badge.name) ? 'earned' : 'locked'}">
                            ${earnedBadges.includes(badge.name) ? '<div class="earned-badge">✓</div>' : ''}
                            <div class="badge-icon">${badge.icon}</div>
                            <div class="badge-title">${badge.name}</div>
                            <div class="badge-description">${badge.description}</div>
                            <div class="badge-xp">+${badge.xp} XP</div>
                        </div>
                    `)
                ).join('')}
            </div>
        `;

        // Add category filtering
        content.querySelectorAll('.category-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                content.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                // In a real app, this would filter the achievements
            });
        });
    }

    getCategoryIcon(categoryName) {
        const icons = {
            'Profile': '👤',
            'Applications': '📝',
            'Interviews': '🎤'
        };
        return icons[categoryName] || '🏅';
    }

    showQuests() {
        const content = document.getElementById('questsContent');
        if (!content) return;
        
        content.innerHTML = `
            <div class="quests-list">
                ${this.activeQuests.map(quest => `
                    <div class="quest-card">
                        <div class="quest-header">
                            <div class="quest-info">
                                <h3>${quest.name}</h3>
                                <div class="quest-description">${quest.description}</div>
                            </div>
                            <div class="quest-time">⏰ ${quest.timeLeft}</div>
                        </div>
                        
                        <div class="quest-progress">
                            <div class="quest-progress-bar">
                                <div class="quest-progress-fill" style="width: ${(quest.progress / quest.target) * 100}%"></div>
                            </div>
                            <div class="quest-progress-text">
                                <span>Progress: ${quest.progress}/${quest.target}</span>
                                <span>${Math.round((quest.progress / quest.target) * 100)}% Complete</span>
                            </div>
                        </div>
                        
                        <div class="quest-reward">
                            <div class="quest-reward-title">🎁 Reward:</div>
                            <div class="quest-reward-value">${quest.reward}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // AI Chatbot Methods
    toggleAIChatbot() {
        const chatbot = document.getElementById('aiChatbot');
        if (chatbot) {
            chatbot.classList.toggle('hidden');
        }
    }

    loadInitialChatMessages() {
        if (this.currentUser?.role === 'student' && this.chatHistory.length === 0) {
            this.chatHistory = [...this.sampleChatMessages];
            this.updateChatMessages();
        }
    }

    updateChatMessages() {
        const messagesContainer = document.getElementById('chatbotMessages');
        if (!messagesContainer) return;
        
        messagesContainer.innerHTML = this.chatHistory.map(msg => `
            <div class="chat-message ${msg.type}">
                ${msg.message}
                <div class="chat-time">${msg.timestamp}</div>
            </div>
        `).join('');
        
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    sendChatMessage() {
        const chatInput = document.getElementById('chatInput');
        if (!chatInput || !chatInput.value.trim()) return;
        
        const userMessage = chatInput.value.trim();
        const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        this.chatHistory.push({
            type: 'user',
            message: userMessage,
            timestamp: timestamp
        });
        
        chatInput.value = '';
        this.updateChatMessages();
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Simulate AI response
        setTimeout(() => {
            this.hideTypingIndicator();
            this.addAIResponse(userMessage);
        }, 1500);
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatbotMessages');
        if (!messagesContainer) return;
        
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typingIndicator';
        typingDiv.className = 'typing-indicator';
        typingDiv.innerHTML = `
            <span>AI is typing</span>
            <div class="typing-dots">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    addAIResponse(userMessage) {
        const response = this.generateAIResponse(userMessage);
        const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        this.chatHistory.push({
            type: 'bot',
            message: response,
            timestamp: timestamp
        });
        
        this.updateChatMessages();
    }

    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        if (message.includes('job') || message.includes('opportunity')) {
            return "🎯 I can help you find the perfect job opportunities! Based on your profile in Computer Science with skills in JavaScript, React, and Python, I recommend checking out the Software Developer Intern position at TechCorp. It offers 50 XP upon application! Would you like me to help you apply?";
        }
        
        if (message.includes('resume') || message.includes('cv')) {
            return "📄 I'd be happy to review your resume! Upload your latest version and I'll provide personalized feedback on formatting, content, and keywords to improve your chances. Completing resume optimization can earn you the Resume Champion badge worth 30 XP!";
        }
        
        if (message.includes('interview') || message.includes('preparation')) {
            return "🎤 Let's prepare you for success! I can conduct mock interviews, provide common questions for your target roles, and give feedback on your responses. Regular interview practice will help you earn the Interview Pro badge. Would you like to start with some JavaScript technical questions?";
        }
        
        if (message.includes('skill') || message.includes('learn')) {
            return "🎯 Based on current job market trends and your interests, I recommend focusing on: 1) Advanced React (hooks, context), 2) Backend development with Node.js, 3) Database management with SQL. Each skill verification earns you 25 XP. Which area interests you most?";
        }
        
        if (message.includes('level') || message.includes('xp')) {
            return `🏅 You're currently a ${this.getCurrentLevel().name} with ${this.currentUser?.xp || 0} XP! You need ${this.getNextLevel()?.minXP - this.currentUser?.xp || 0} more XP to reach the next level. Quick ways to earn XP: Complete your Skill Master Quest (150 XP), apply to jobs (50 XP each), or update your profile (10 XP).`;
        }
        
        return "🤖 I'm here to help with your career journey! I can assist with job recommendations, resume reviews, interview preparation, skill development, and tracking your progress. What would you like to work on today?";
    }

    // Existing methods continue...
    getDashboardData() {
        switch (this.currentUser?.role) {
            case 'student':
                return [
                    {
                        title: '💼 Available Jobs',
                        value: this.jobs.length,
                        description: 'Jobs matching your profile'
                    },
                    {
                        title: '📝 Applications',
                        value: this.applications.filter(app => app.studentEmail === this.currentUser.email).length,
                        description: 'Total applications submitted'
                    },
                    {
                        title: '✅ Profile Completion',
                        value: '85%',
                        description: 'Complete for better matches'
                    }
                ];
            default:
                return [
                    {
                        title: 'Total Students',
                        value: Object.keys(this.users).filter(email => this.users[email].role === 'student').length,
                        description: 'Registered students'
                    },
                    {
                        title: 'Active Jobs',
                        value: this.jobs.length,
                        description: 'Currently open positions'
                    },
                    {
                        title: 'Applications',
                        value: this.applications.length,
                        description: 'Total applications received'
                    }
                ];
        }
    }

    getRecentActivity() {
        return `
            <div class="card mt-16">
                <div class="card__body">
                    <h3>📋 Recent Activity</h3>
                    <div class="activity-list">
                        ${this.getActivityItems().map(item => `
                            <div class="activity-item">
                                <div class="activity-title">${item.title}</div>
                                <div class="activity-time">${item.time}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    getActivityItems() {
        const activities = [];
        
        if (this.currentUser?.role === 'student') {
            activities.push(
                { title: '🔥 Daily login streak: 7 days', time: 'Today' },
                { title: '🎯 Skill Master Quest: 60% complete', time: 'Today' },
                { title: '📝 Applied for Software Developer Intern', time: '2 days ago' }
            );
        }

        return activities.length ? activities : [
            { title: '🎉 Welcome to CampusConnect!', time: 'Today' }
        ];
    }

    showProfile() {
        const content = document.getElementById('profileContent');
        if (!content || !this.currentUser) return;
        
        const profile = this.currentUser.profile;
        
        content.innerHTML = `
            <div class="profile-section">
                <h3>👤 Personal Information</h3>
                <div class="profile-field">
                    <strong>Name:</strong>
                    <span>${this.currentUser.name}</span>
                </div>
                <div class="profile-field">
                    <strong>Email:</strong>
                    <span>${this.currentUser.email}</span>
                </div>
                <div class="profile-field">
                    <strong>Role:</strong>
                    <span>${this.currentUser.role.replace('_', ' ').toUpperCase()}</span>
                </div>
                ${this.getProfileFields()}
            </div>
            ${this.currentUser.role === 'student' ? this.getStudentSkillsSection() : ''}
            ${this.currentUser.role === 'student' ? this.getGamificationProfileSection() : ''}
        `;
    }

    getGamificationProfileSection() {
        const currentLevel = this.getCurrentLevel();
        const earnedBadges = this.currentUser?.earnedBadges || [];
        
        return `
            <div class="profile-section">
                <h3>🎮 Gamification Stats</h3>
                <div class="profile-field">
                    <strong>Current Level:</strong>
                    <span style="color: ${currentLevel.color};">Level ${currentLevel.level} - ${currentLevel.name}</span>
                </div>
                <div class="profile-field">
                    <strong>Total XP:</strong>
                    <span>${this.currentUser.xp} XP</span>
                </div>
                <div class="profile-field">
                    <strong>Login Streak:</strong>
                    <span>🔥 ${this.currentUser.currentStreak} days</span>
                </div>
                <div class="profile-field">
                    <strong>Badges Earned:</strong>
                    <span>${earnedBadges.length} badges</span>
                </div>
            </div>
        `;
    }

    getProfileFields() {
        const profile = this.currentUser?.profile || {};
        let fields = '';

        switch (this.currentUser?.role) {
            case 'student':
                fields = `
                    <div class="profile-field">
                        <strong>Student ID:</strong>
                        <span>${profile.studentId || 'N/A'}</span>
                    </div>
                    <div class="profile-field">
                        <strong>Department:</strong>
                        <span>${profile.department || 'N/A'}</span>
                    </div>
                    <div class="profile-field">
                        <strong>CGPA:</strong>
                        <span>${profile.cgpa || 'N/A'}</span>
                    </div>
                    <div class="profile-field">
                        <strong>Year:</strong>
                        <span>${profile.year || 'N/A'}</span>
                    </div>
                    <div class="profile-field">
                        <strong>Phone:</strong>
                        <span>${profile.phone || 'N/A'}</span>
                    </div>
                `;
                break;
            default:
                fields = `
                    <div class="profile-field">
                        <strong>Department:</strong>
                        <span>${profile.department || 'N/A'}</span>
                    </div>
                    <div class="profile-field">
                        <strong>Position:</strong>
                        <span>${profile.position || 'N/A'}</span>
                    </div>
                `;
                break;
        }

        return fields;
    }

    getStudentSkillsSection() {
        const skills = this.currentUser?.profile?.skills || [];
        return `
            <div class="profile-section">
                <h3>🎯 Skills & Competencies</h3>
                <div class="job-skills">
                    ${skills.map(skill => `
                        <span class="skill-badge">${skill}</span>
                    `).join('')}
                </div>
                <button class="btn btn--outline btn--sm mt-16" onclick="app.awardXP('skillVerification')">✅ Verify New Skill (+25 XP)</button>
            </div>
        `;
    }

    showJobs() {
        const content = document.getElementById('jobsContent');
        if (!content) return;
        
        const jobsToShow = this.getJobsForCurrentUser();
        
        const addJobBtn = document.getElementById('addJobBtn');
        if (addJobBtn) {
            if (this.currentUser?.role === 'company' || this.currentUser?.role === 'placement_cell') {
                addJobBtn.classList.remove('hidden');
            } else {
                addJobBtn.classList.add('hidden');
            }
        }
        
        content.innerHTML = jobsToShow.map(job => this.createJobCard(job)).join('');
        
        content.querySelectorAll('.apply-job-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const jobId = e.target.dataset.jobId;
                this.showJobApplicationModal(jobId);
            });
        });
    }

    getJobsForCurrentUser() {
        switch (this.currentUser?.role) {
            case 'student':
                return this.jobs.filter(job => {
                    const studentProfile = this.currentUser.profile;
                    return job.department.includes(studentProfile.department) && 
                           job.minCGPA <= studentProfile.cgpa;
                });
            case 'company':
                return this.jobs.filter(job => job.postedBy === this.currentUser.email);
            default:
                return this.jobs;
        }
    }

    createJobCard(job) {
        const userHasApplied = this.applications.some(app => 
            app.jobId === job.id && app.studentEmail === this.currentUser?.email
        );
        
        const canApply = this.currentUser?.role === 'student' && !userHasApplied;
        
        return `
            <div class="job-card">
                <h3>${job.title}</h3>
                <div class="job-company">${job.company}</div>
                <div class="job-details">
                    <div class="job-detail">
                        <strong>📍 Location:</strong>
                        <span>${job.location}</span>
                    </div>
                    <div class="job-detail">
                        <strong>💰 Salary:</strong>
                        <span>₹${job.salary}/month</span>
                    </div>
                    <div class="job-detail">
                        <strong>🎓 Min CGPA:</strong>
                        <span>${job.minCGPA}</span>
                    </div>
                    <div class="job-detail">
                        <strong>⏰ Deadline:</strong>
                        <span>${new Date(job.deadline).toLocaleDateString()}</span>
                    </div>
                </div>
                <div class="job-skills">
                    ${job.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
                </div>
                <p>${job.description}</p>
                <div class="job-actions">
                    ${canApply ? `
                        <button class="btn btn--primary apply-job-btn" data-job-id="${job.id}">
                            🚀 Apply Now
                        </button>
                        <div class="job-xp-reward">+${job.xpReward || 50} XP</div>
                    ` : userHasApplied ? `
                        <span class="status status--info">✅ Applied</span>
                    ` : ''}
                    ${this.currentUser?.role !== 'student' ? `
                        <span class="text-secondary">${job.applicants?.length || 0} applicants</span>
                    ` : ''}
                </div>
            </div>
        `;
    }

    showJobApplicationModal(jobId) {
        const modal = document.getElementById('jobApplicationModal');
        const job = this.jobs.find(j => j.id === jobId);
        
        if (!job || !modal) return;
        
        const formContent = document.getElementById('jobApplicationForm');
        if (!formContent) return;
        
        formContent.innerHTML = `
            <div class="job-summary">
                <h4>${job.title} at ${job.company}</h4>
                <p>${job.description}</p>
                <div class="xp-reward-notice">
                    <strong>🎯 Reward: +${job.xpReward || 50} XP upon application!</strong>
                </div>
            </div>
            
            <form id="applicationForm">
                <input type="hidden" name="jobId" value="${jobId}">
                
                <div class="form-group">
                    <label class="form-label">Cover Letter</label>
                    <textarea name="coverLetter" class="form-control" rows="6" 
                        placeholder="Write a brief cover letter explaining your interest..."></textarea>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Additional Comments</label>
                    <textarea name="comments" class="form-control" rows="3" 
                        placeholder="Any additional information you'd like to share..."></textarea>
                </div>
                
                <div class="form-group">
                    <label class="form-label">
                        <input type="checkbox" required> 
                        I confirm that all information provided is accurate and I meet the job requirements.
                    </label>
                </div>
                
                <button type="submit" class="btn btn--primary">🚀 Submit Application</button>
            </form>
        `;
        
        modal.classList.remove('hidden');
        
        const applicationForm = document.getElementById('applicationForm');
        if (applicationForm) {
            applicationForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleJobApplication(jobId);
            });
        }
    }

    handleJobApplication(jobId) {
        if (!this.currentUser) return;
        
        const application = {
            id: `app_${Date.now()}`,
            jobId: jobId,
            studentEmail: this.currentUser.email,
            status: 'pending_mentor_approval',
            appliedDate: new Date().toISOString(),
            mentorApproved: false,
            companyStatus: 'not_reviewed',
            feedback: null
        };
        
        this.applications.push(application);
        
        const job = this.jobs.find(j => j.id === jobId);
        if (job) {
            if (!job.applicants) job.applicants = [];
            job.applicants.push(this.currentUser.email);
            
            // Award XP for job application
            this.awardXP('jobApplication', job.xpReward || 50);
        }
        
        this.addNotification('prof@college.edu', {
            title: 'New Application for Approval',
            message: `${this.currentUser.name} has applied for ${job?.title} position and needs your approval.`,
            type: 'warning'
        });
        
        this.saveData();
        this.hideJobApplicationModal();
        this.showSuccess('🎉 Application submitted successfully! +50 XP earned. Waiting for mentor approval.');
        
        if (document.getElementById('applicationsView')?.classList.contains('active')) {
            this.showApplications();
        }
    }

    hideJobApplicationModal() {
        const modal = document.getElementById('jobApplicationModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    showJobPostingModal() {
        const modal = document.getElementById('jobPostingModal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    hideJobPostingModal() {
        const modal = document.getElementById('jobPostingModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    handleJobPosting() {
        const form = document.getElementById('jobPostingForm');
        if (!form) return;
        
        const formData = new FormData(form);
        
        const job = {
            id: `job_${Date.now()}`,
            title: formData.get('title'),
            company: formData.get('company'),
            department: [formData.get('department')],
            minCGPA: parseFloat(formData.get('minCGPA')),
            salary: formData.get('salary'),
            location: formData.get('location'),
            skills: formData.get('skills').split(',').map(s => s.trim()),
            deadline: formData.get('deadline'),
            description: formData.get('description'),
            postedBy: this.currentUser?.email || '',
            postedDate: new Date().toISOString(),
            applicants: [],
            xpReward: 50
        };
        
        this.jobs.push(job);
        this.saveData();
        this.hideJobPostingModal();
        this.showSuccess('✅ Job posted successfully!');
        
        form.reset();
        
        if (document.getElementById('jobsView')?.classList.contains('active')) {
            this.showJobs();
        }
    }

    showApplications() {
        const content = document.getElementById('applicationsContent');
        if (!content) return;
        
        const applications = this.getApplicationsForCurrentUser();
        
        if (applications.length === 0) {
            content.innerHTML = `
                <div class="text-center p-16">
                    <h3>📝 No applications found</h3>
                    <p class="text-secondary">
                        ${this.currentUser?.role === 'student' ? 'Start by applying to jobs that match your profile to earn XP!' : 'No applications to review at the moment.'}
                    </p>
                </div>
            `;
            return;
        }
        
        content.innerHTML = `
            <div class="applications-list">
                ${applications.map(app => this.createApplicationCard(app)).join('')}
            </div>
        `;

        content.querySelectorAll('.approve-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const appId = e.target.dataset.appId;
                this.approveApplication(appId);
            });
        });

        content.querySelectorAll('.schedule-interview-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const appId = e.target.dataset.appId;
                this.scheduleInterview(appId);
            });
        });
    }

    getApplicationsForCurrentUser() {
        switch (this.currentUser?.role) {
            case 'student':
                return this.applications.filter(app => app.studentEmail === this.currentUser.email);
            case 'faculty':
                const mentees = this.currentUser.profile?.mentees || [];
                return this.applications.filter(app => mentees.includes(app.studentEmail));
            case 'company':
                const companyJobs = this.jobs.filter(job => job.postedBy === this.currentUser.email);
                return this.applications.filter(app => 
                    companyJobs.some(job => job.id === app.jobId)
                );
            case 'placement_cell':
                return this.applications;
            default:
                return [];
        }
    }

    createApplicationCard(application) {
        const job = this.jobs.find(j => j.id === application.jobId);
        const student = Object.values(this.users).find(u => u.email === application.studentEmail);
        
        if (!job || !student) return '';

        return `
            <div class="application-item">
                <div class="application-info">
                    <h4>${job.title} at ${job.company}</h4>
                    <div class="application-meta">
                        ${this.currentUser?.role !== 'student' ? `👤 Student: ${student.name}<br>` : ''}
                        📅 Applied: ${new Date(application.appliedDate).toLocaleDateString()}<br>
                        📊 Status: <span class="status status--${this.getStatusClass(application.status)}">
                            ${this.formatStatus(application.status)}
                        </span>
                    </div>
                </div>
                <div class="application-actions">
                    ${this.getApplicationActions(application)}
                </div>
            </div>
        `;
    }

    getStatusClass(status) {
        switch (status) {
            case 'pending_mentor_approval': return 'warning';
            case 'approved': return 'success';
            case 'rejected': return 'error';
            case 'interview_scheduled': return 'info';
            default: return 'info';
        }
    }

    formatStatus(status) {
        return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }

    getApplicationActions(application) {
        switch (this.currentUser?.role) {
            case 'faculty':
                if (!application.mentorApproved) {
                    return `
                        <button class="btn btn--primary btn--sm approve-btn" data-app-id="${application.id}">
                            ✅ Approve
                        </button>
                        <button class="btn btn--secondary btn--sm">
                            ❌ Reject
                        </button>
                    `;
                }
                return '<span class="status status--success">✅ Approved</span>';
            
            case 'company':
                if (application.mentorApproved && application.status !== 'interview_scheduled') {
                    return `
                        <button class="btn btn--primary btn--sm schedule-interview-btn" data-app-id="${application.id}">
                            🎤 Schedule Interview
                        </button>
                    `;
                }
                return '';
            
            default:
                return '';
        }
    }

    approveApplication(appId) {
        const application = this.applications.find(app => app.id === appId);
        if (application) {
            application.mentorApproved = true;
            application.status = 'approved';
            
            this.addNotification(application.studentEmail, {
                title: '✅ Application Approved',
                message: 'Your application has been approved by your mentor and forwarded to the company.',
                type: 'success'
            });
            
            const job = this.jobs.find(j => j.id === application.jobId);
            if (job) {
                this.addNotification(job.postedBy, {
                    title: '📝 New Approved Application',
                    message: `A new application for ${job.title} has been approved and is ready for review.`,
                    type: 'info'
                });
            }
            
            this.saveData();
            this.showSuccess('✅ Application approved successfully!');
            this.showApplications();
        }
    }

    scheduleInterview(appId) {
        const application = this.applications.find(app => app.id === appId);
        if (application && this.currentUser) {
            const interview = {
                id: `int_${Date.now()}`,
                jobId: application.jobId,
                studentEmail: application.studentEmail,
                companyEmail: this.currentUser.email,
                scheduledDate: '2025-10-10',
                scheduledTime: '14:00',
                status: 'scheduled',
                mode: 'online',
                meetingLink: 'https://meet.google.com/abc-defg-hij',
                feedback: null
            };
            
            this.interviews.push(interview);
            application.status = 'interview_scheduled';
            
            this.addNotification(application.studentEmail, {
                title: '🎤 Interview Scheduled',
                message: 'Your interview has been scheduled. Check your interview section for details. Attending will earn you 75 XP!',
                type: 'success'
            });
            
            this.saveData();
            this.showSuccess('🎤 Interview scheduled successfully!');
            this.showApplications();
        }
    }

    showAnalytics() {
        const content = document.getElementById('analyticsView');
        if (!content) return;
        
        setTimeout(() => {
            this.initializeCharts();
            this.updateKeyMetrics();
        }, 100);
    }

    initializeCharts() {
        const placementCtx = document.querySelector('#placementChart canvas');
        if (placementCtx && typeof Chart !== 'undefined') {
            new Chart(placementCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Placed', 'In Process', 'Unplaced'],
                    datasets: [{
                        data: [45, 25, 30],
                        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                        borderWidth: 2,
                        borderColor: '#fff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }

        const applicationCtx = document.querySelector('#applicationChart canvas');
        if (applicationCtx && typeof Chart !== 'undefined') {
            new Chart(applicationCtx, {
                type: 'bar',
                data: {
                    labels: ['Pending', 'Approved', 'Interview', 'Rejected'],
                    datasets: [{
                        label: 'Applications',
                        data: [12, 19, 8, 5],
                        backgroundColor: ['#FFC185', '#1FB8CD', '#5D878F', '#B4413C']
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }

        const salaryCtx = document.querySelector('#salaryChart canvas');
        if (salaryCtx && typeof Chart !== 'undefined') {
            new Chart(salaryCtx, {
                type: 'line',
                data: {
                    labels: ['15K', '20K', '25K', '30K', '35K', '40K+'],
                    datasets: [{
                        label: 'Job Offers',
                        data: [2, 8, 15, 12, 6, 3],
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    }

    updateKeyMetrics() {
        const metricsContainer = document.getElementById('keyMetrics');
        if (metricsContainer) {
            metricsContainer.innerHTML = `
                <div class="metric-item">
                    <span class="metric-value">78%</span>
                    <span class="metric-label">Placement Rate</span>
                </div>
                <div class="metric-item">
                    <span class="metric-value">₹28K</span>
                    <span class="metric-label">Avg. Salary</span>
                </div>
                <div class="metric-item">
                    <span class="metric-value">45</span>
                    <span class="metric-label">Companies</span>
                </div>
                <div class="metric-item">
                    <span class="metric-value">${this.applications.length}</span>
                    <span class="metric-label">Applications</span>
                </div>
            `;
        }
    }

    showInterviews() {
        const content = document.getElementById('interviewContent');
        if (!content) return;
        
        const interviews = this.getInterviewsForCurrentUser();
        
        content.innerHTML = `
            <div class="interview-list">
                ${interviews.map(interview => this.createInterviewCard(interview)).join('')}
            </div>
        `;
    }

    getInterviewsForCurrentUser() {
        switch (this.currentUser?.role) {
            case 'student':
                return this.interviews.filter(int => int.studentEmail === this.currentUser.email);
            case 'company':
                return this.interviews.filter(int => int.companyEmail === this.currentUser.email);
            default:
                return this.interviews;
        }
    }

    createInterviewCard(interview) {
        const job = this.jobs.find(j => j.id === interview.jobId);
        const student = Object.values(this.users).find(u => u.email === interview.studentEmail);
        
        return `
            <div class="interview-item">
                <div class="interview-header">
                    <div class="interview-title">🎤 ${job?.title} - ${job?.company}</div>
                    <span class="status status--info">${interview.status}</span>
                </div>
                <div class="interview-details">
                    ${this.currentUser?.role !== 'student' ? `👤 Student: ${student?.name}<br>` : ''}
                    📅 Date: ${new Date(interview.scheduledDate).toLocaleDateString()}<br>
                    ⏰ Time: ${interview.scheduledTime}<br>
                    💻 Mode: ${interview.mode}<br>
                    ${interview.meetingLink ? `🔗 Link: <a href="${interview.meetingLink}" target="_blank">Join Meeting</a><br>` : ''}
                    ${this.currentUser?.role === 'student' ? '<strong>🎯 Reward: +75 XP upon completion!</strong>' : ''}
                </div>
            </div>
        `;
    }

    filterJobs(searchTerm) {
        const jobCards = document.querySelectorAll('.job-card');
        jobCards.forEach(card => {
            const titleEl = card.querySelector('h3');
            const companyEl = card.querySelector('.job-company');
            
            if (titleEl && companyEl) {
                const title = titleEl.textContent.toLowerCase();
                const company = companyEl.textContent.toLowerCase();
                
                if (title.includes(searchTerm.toLowerCase()) || company.includes(searchTerm.toLowerCase())) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    }

    toggleNotificationsPanel() {
        const panel = document.getElementById('notificationsPanel');
        if (!panel) return;
        
        panel.classList.toggle('hidden');
        
        if (!panel.classList.contains('hidden')) {
            this.loadNotifications();
        }
    }

    loadNotifications() {
        const notificationsList = document.getElementById('notificationsList');
        if (!notificationsList || !this.currentUser) return;
        
        const userNotifications = this.notifications.filter(n => n.userId === this.currentUser.email);
        
        if (userNotifications.length === 0) {
            notificationsList.innerHTML = `
                <div class="text-center p-16">
                    <p class="text-secondary">🔔 No notifications yet</p>
                </div>
            `;
            return;
        }
        
        notificationsList.innerHTML = userNotifications.map(notification => `
            <div class="notification-item ${!notification.read ? 'unread' : ''}">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
                <div class="notification-time">${new Date(notification.timestamp).toLocaleDateString()}</div>
            </div>
        `).join('');
        
        userNotifications.forEach(n => n.read = true);
        this.saveData();
        this.updateNotificationCount();
    }

    addNotification(userId, notification) {
        this.notifications.push({
            id: `notif_${Date.now()}`,
            userId: userId,
            ...notification,
            read: false,
            timestamp: new Date().toISOString()
        });
        
        if (userId === this.currentUser?.email) {
            this.updateNotificationCount();
        }
    }

    updateNotificationCount() {
        const badge = document.getElementById('notificationCount');
        if (!badge || !this.currentUser) return;
        
        const unreadCount = this.notifications.filter(n => 
            n.userId === this.currentUser.email && !n.read
        ).length;
        
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }

    updateWelcomeText() {
        const welcomeText = document.getElementById('welcomeUser');
        if (welcomeText && this.currentUser) {
            const currentLevel = this.getCurrentLevel();
            welcomeText.textContent = this.currentUser.role === 'student' 
                ? `Welcome, ${this.currentUser.name} - ${currentLevel.name}!`
                : `Welcome, ${this.currentUser.name}`;
        }
    }

    toggleTheme() {
        const body = document.body;
        const isDark = body.dataset.colorScheme === 'dark';
        body.dataset.colorScheme = isDark ? 'light' : 'dark';
    }

    showError(message) {
        this.showMessage(message, 'error');
    }

    showSuccess(message) {
        this.showMessage(message, 'success');
    }

    showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `${type}-message`;
        messageDiv.textContent = message;
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '20px';
        messageDiv.style.right = '20px';
        messageDiv.style.zIndex = '1000';
        messageDiv.style.maxWidth = '400px';
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new CampusPlacementApp();
});

// Add CSS animations for XP notifications
const style = document.createElement('style');
style.textContent = `
@keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}

.quest-preview {
    margin-bottom: var(--space-12);
    padding: var(--space-12);
    background: var(--color-bg-1);
    border-radius: var(--radius-base);
    border: 1px solid var(--color-border);
}

.quest-title {
    font-weight: var(--font-weight-medium);
    color: var(--color-text);
    margin-bottom: var(--space-8);
    font-size: var(--font-size-sm);
}

.quest-progress-bar {
    background: var(--color-secondary);
    height: 6px;
    border-radius: var(--radius-full);
    overflow: hidden;
    margin-bottom: var(--space-6);
}

.quest-progress-fill {
    background: linear-gradient(90deg, var(--color-success), var(--color-teal-400));
    height: 100%;
    border-radius: var(--radius-full);
    transition: width var(--duration-normal) var(--ease-standard);
}

.quest-progress-text {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: var(--font-size-xs);
    color: var(--color-text-secondary);
}

.quest-reward-preview {
    color: var(--color-primary);
    font-weight: var(--font-weight-medium);
}

.leaderboard-preview {
    text-align: left;
}

.user-rank {
    display: flex;
    align-items: center;
    gap: var(--space-12);
    margin-bottom: var(--space-8);
}

.user-rank .rank-number {
    background: var(--color-primary);
    color: var(--color-btn-primary-text);
    width: 32px;
    height: 32px;
    border-radius: var(--radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: var(--font-weight-bold);
    font-size: var(--font-size-sm);
}

.rank-info {
    flex: 1;
}

.rank-name {
    font-weight: var(--font-weight-medium);
    color: var(--color-text);
}

.rank-details {
    font-size: var(--font-size-sm);
    color: var(--color-text-secondary);
}

.leaderboard-context {
    font-size: var(--font-size-sm);
    color: var(--color-text-secondary);
}

.xp-reward-notice {
    background: rgba(var(--color-success-rgb), 0.1);
    border: 1px solid rgba(var(--color-success-rgb), 0.2);
    color: var(--color-success);
    padding: var(--space-12);
    border-radius: var(--radius-base);
    margin-bottom: var(--space-16);
    text-align: center;
}
`;
document.head.appendChild(style);