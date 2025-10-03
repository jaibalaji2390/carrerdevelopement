// Global variables
let careers = [];
let userProfile = {};
let favorites = JSON.parse(localStorage.getItem('careerFavorites')) || [];
let matchChart = null;

// DOM elements
const startBtn = document.getElementById('startBtn');
const profileSection = document.getElementById('profileSection');
const welcomeSection = document.getElementById('welcomeSection');
const resultsSection = document.getElementById('resultsSection');
const profileForm = document.getElementById('profileForm');
const enableQuiz = document.getElementById('enableQuiz');
const quizSection = document.getElementById('quizSection');
const retakeBtn = document.getElementById('retakeBtn');
const favoritesBtn = document.getElementById('favoritesBtn');
const favoritesModal = document.getElementById('favoritesModal');
const darkModeToggle = document.getElementById('darkModeToggle');
const closeModal = document.querySelector('.close');

// Initialize the app
document.addEventListener('DOMContentLoaded', function () {
    loadCareers();
    setupEventListeners();
    initializeTheme();
});

// Load careers data directly (embedded to avoid CORS issues)
function loadCareers() {
    careers = [
        {
            "id": 1,
            "name": "Web Developer",
            "description": "Create and maintain websites and web applications using various programming languages and frameworks.",
            "requiredSkills": ["JavaScript", "HTML", "CSS", "React", "Node.js", "Git"],
            "requiredInterests": ["coding"],
            "requiredStrengths": ["problem-solving", "creativity"],
            "resources": [
                { "name": "FreeCodeCamp", "url": "https://www.freecodecamp.org/", "type": "Course" },
                { "name": "MDN Web Docs", "url": "https://developer.mozilla.org/", "type": "Documentation" },
                { "name": "JavaScript.info", "url": "https://javascript.info/", "type": "Tutorial" }
            ],
            "salary": "₹4,00,000 - ₹10,00,000",
            "growth": "High",
            "workEnvironment": "Remote/Office"
        },
        {
            "id": 2,
            "name": "Data Scientist",
            "description": "Analyze complex data to help organizations make informed decisions using statistical methods and machine learning.",
            "requiredSkills": ["Python", "R", "SQL", "Excel", "PowerBI", "Tableau"],
            "requiredInterests": ["data", "research"],
            "requiredStrengths": ["analytical", "problem-solving"],
            "resources": [
                { "name": "Kaggle Learn", "url": "https://www.kaggle.com/learn", "type": "Course" },
                { "name": "Coursera Data Science", "url": "https://www.coursera.org/specializations/data-science", "type": "Specialization" },
                { "name": "Towards Data Science", "url": "https://towardsdatascience.com/", "type": "Blog" }
            ],
            "salary": "₹6,00,000 - ₹12,50,000",
            "growth": "Very High",
            "workEnvironment": "Office/Remote"
        },
        {
            "id": 3,
            "name": "UI/UX Designer",
            "description": "Design user interfaces and experiences for digital products, focusing on usability and user satisfaction.",
            "requiredSkills": ["Figma", "Photoshop", "HTML", "CSS", "JavaScript"],
            "requiredInterests": ["design", "creativity"],
            "requiredStrengths": ["creativity", "communication"],
            "resources": [
                { "name": "Figma Academy", "url": "https://www.figma.com/academy/", "type": "Course" },
                { "name": "UX Mastery", "url": "https://uxmastery.com/", "type": "Course" },
                { "name": "Dribbble", "url": "https://dribbble.com/", "type": "Inspiration" }
            ],
            "salary": "₹3,50,000 - ₹9,00,000",
            "growth": "High",
            "workEnvironment": "Office/Remote"
        },
        {
            "id": 4,
            "name": "Business Analyst",
            "description": "Analyze business processes and requirements to help organizations improve efficiency and make better decisions.",
            "requiredSkills": ["Excel", "SQL", "PowerBI", "Tableau"],
            "requiredInterests": ["business", "data"],
            "requiredStrengths": ["analytical", "communication"],
            "resources": [
                { "name": "IIBA Certification", "url": "https://www.iiba.org/", "type": "Certification" },
                { "name": "Business Analysis Body of Knowledge", "url": "https://www.babok.org/", "type": "Guide" },
                { "name": "LinkedIn Learning BA", "url": "https://www.linkedin.com/learning/", "type": "Course" }
            ],
            "salary": "₹4,50,000 - ₹8,50,000",
            "growth": "Medium",
            "workEnvironment": "Office"
        },
        {
            "id": 5,
            "name": "Software Engineer",
            "description": "Design, develop, and maintain software applications and systems using various programming languages.",
            "requiredSkills": ["Java", "Python", "JavaScript", "Git", "SQL"],
            "requiredInterests": ["coding"],
            "requiredStrengths": ["problem-solving", "analytical"],
            "resources": [
                { "name": "LeetCode", "url": "https://leetcode.com/", "type": "Practice" },
                { "name": "Coursera CS Specialization", "url": "https://www.coursera.org/specializations/computer-science", "type": "Specialization" },
                { "name": "GitHub", "url": "https://github.com/", "type": "Platform" }
            ],
            "salary": "₹5,00,000 - ₹11,50,000",
            "growth": "Very High",
            "workEnvironment": "Office/Remote"
        },
        {
            "id": 6,
            "name": "Digital Marketing Specialist",
            "description": "Develop and implement digital marketing strategies to promote products and services online.",
            "requiredSkills": ["Excel", "HTML", "CSS"],
            "requiredInterests": ["business", "communication"],
            "requiredStrengths": ["creativity", "communication"],
            "resources": [
                { "name": "Google Digital Garage", "url": "https://learndigital.withgoogle.com/digitalgarage", "type": "Course" },
                { "name": "HubSpot Academy", "url": "https://academy.hubspot.com/", "type": "Course" },
                { "name": "Facebook Blueprint", "url": "https://www.facebook.com/business/learn", "type": "Course" }
            ],
            "salary": "₹3,00,000 - ₹6,50,000",
            "growth": "High",
            "workEnvironment": "Office/Remote"
        },
        {
            "id": 7,
            "name": "Product Manager",
            "description": "Lead product development from conception to launch, working with cross-functional teams.",
            "requiredSkills": ["Excel", "SQL", "Git"],
            "requiredInterests": ["business", "coding"],
            "requiredStrengths": ["leadership", "communication"],
            "resources": [
                { "name": "Product School", "url": "https://productschool.com/", "type": "Course" },
                { "name": "Mind the Product", "url": "https://www.mindtheproduct.com/", "type": "Community" },
                { "name": "Product Management 101", "url": "https://www.coursera.org/learn/product-management", "type": "Course" }
            ],
            "salary": "₹6,00,000 - ₹13,50,000",
            "growth": "High",
            "workEnvironment": "Office"
        },
        {
            "id": 8,
            "name": "Cybersecurity Analyst",
            "description": "Protect organizations from cyber threats by monitoring systems and implementing security measures.",
            "requiredSkills": ["Python", "SQL", "Git", "JavaScript"],
            "requiredInterests": ["coding", "research"],
            "requiredStrengths": ["analytical", "problem-solving"],
            "resources": [
                { "name": "Cybrary", "url": "https://www.cybrary.it/", "type": "Course" },
                { "name": "SANS Training", "url": "https://www.sans.org/", "type": "Certification" },
                { "name": "TryHackMe", "url": "https://tryhackme.com/", "type": "Practice" }
            ],
            "salary": "₹5,00,000 - ₹11,00,000",
            "growth": "Very High",
            "workEnvironment": "Office/Remote"
        },
        {
            "id": 9,
            "name": "DevOps Engineer",
            "description": "Bridge development and operations teams by automating deployment and infrastructure management.",
            "requiredSkills": ["Python", "JavaScript", "Git", "SQL"],
            "requiredInterests": ["coding"],
            "requiredStrengths": ["problem-solving", "analytical"],
            "resources": [
                { "name": "AWS Training", "url": "https://aws.amazon.com/training/", "type": "Course" },
                { "name": "Docker Documentation", "url": "https://docs.docker.com/", "type": "Documentation" },
                { "name": "Kubernetes.io", "url": "https://kubernetes.io/", "type": "Documentation" }
            ],
            "salary": "₹6,00,000 - ₹12,50,000",
            "growth": "Very High",
            "workEnvironment": "Office/Remote"
        },
        {
            "id": 10,
            "name": "Research Scientist",
            "description": "Conduct research in various fields to advance knowledge and develop new technologies.",
            "requiredSkills": ["Python", "R", "SQL", "Excel"],
            "requiredInterests": ["research", "data"],
            "requiredStrengths": ["analytical", "problem-solving"],
            "resources": [
                { "name": "Coursera Research Methods", "url": "https://www.coursera.org/learn/research-methods", "type": "Course" },
                { "name": "Google Scholar", "url": "https://scholar.google.com/", "type": "Research" },
                { "name": "ResearchGate", "url": "https://www.researchgate.net/", "type": "Network" }
            ],
            "salary": "₹4,00,000 - ₹10,00,000",
            "growth": "Medium",
            "workEnvironment": "Office/Lab"
        },
        {
            "id": 11,
            "name": "Frontend Developer",
            "description": "Specialize in creating user-facing web applications using modern frameworks and libraries.",
            "requiredSkills": ["JavaScript", "HTML", "CSS", "React", "Vue.js", "Angular"],
            "requiredInterests": ["coding", "design"],
            "requiredStrengths": ["creativity", "problem-solving"],
            "resources": [
                { "name": "React Documentation", "url": "https://reactjs.org/docs/", "type": "Documentation" },
                { "name": "Vue.js Guide", "url": "https://vuejs.org/guide/", "type": "Tutorial" },
                { "name": "Frontend Masters", "url": "https://frontendmasters.com/", "type": "Course" }
            ],
            "salary": "₹3,50,000 - ₹9,50,000",
            "growth": "High",
            "workEnvironment": "Remote/Office"
        },
        {
            "id": 12,
            "name": "Backend Developer",
            "description": "Focus on server-side development, databases, and API creation for web applications.",
            "requiredSkills": ["Python", "Java", "Node.js", "SQL", "Git", "Docker"],
            "requiredInterests": ["coding"],
            "requiredStrengths": ["analytical", "problem-solving"],
            "resources": [
                { "name": "Node.js Documentation", "url": "https://nodejs.org/docs/", "type": "Documentation" },
                { "name": "Django Tutorial", "url": "https://docs.djangoproject.com/", "type": "Tutorial" },
                { "name": "Spring Boot Guide", "url": "https://spring.io/guides/gs/spring-boot/", "type": "Tutorial" }
            ],
            "salary": "₹4,50,000 - ₹11,00,000",
            "growth": "High",
            "workEnvironment": "Remote/Office"
        },
        {
            "id": 13,
            "name": "Mobile App Developer",
            "description": "Create mobile applications for iOS and Android platforms using various technologies.",
            "requiredSkills": ["JavaScript", "React Native", "Flutter", "Swift", "Kotlin", "Git"],
            "requiredInterests": ["coding", "design"],
            "requiredStrengths": ["creativity", "problem-solving"],
            "resources": [
                { "name": "React Native Documentation", "url": "https://reactnative.dev/docs/getting-started", "type": "Documentation" },
                { "name": "Flutter Tutorial", "url": "https://flutter.dev/docs/get-started/tutorial", "type": "Tutorial" },
                { "name": "iOS Development", "url": "https://developer.apple.com/swift/", "type": "Course" }
            ],
            "salary": "₹4,00,000 - ₹10,50,000",
            "growth": "Very High",
            "workEnvironment": "Remote/Office"
        },
        {
            "id": 14,
            "name": "Full Stack Developer",
            "description": "Handle both frontend and backend development for complete web applications.",
            "requiredSkills": ["JavaScript", "HTML", "CSS", "Node.js", "SQL", "Git", "React"],
            "requiredInterests": ["coding"],
            "requiredStrengths": ["problem-solving", "analytical"],
            "resources": [
                { "name": "Full Stack Open", "url": "https://fullstackopen.com/", "type": "Course" },
                { "name": "MERN Stack Tutorial", "url": "https://www.mongodb.com/mern-stack", "type": "Tutorial" },
                { "name": "The Odin Project", "url": "https://www.theodinproject.com/", "type": "Course" }
            ],
            "salary": "₹5,50,000 - ₹12,00,000",
            "growth": "Very High",
            "workEnvironment": "Remote/Office"
        },
        {
            "id": 15,
            "name": "Machine Learning Engineer",
            "description": "Build and deploy machine learning models and AI systems for various applications.",
            "requiredSkills": ["Python", "R", "SQL", "TensorFlow", "PyTorch", "Git"],
            "requiredInterests": ["data", "research", "coding"],
            "requiredStrengths": ["analytical", "problem-solving"],
            "resources": [
                { "name": "TensorFlow Tutorials", "url": "https://www.tensorflow.org/tutorials", "type": "Tutorial" },
                { "name": "PyTorch Learning", "url": "https://pytorch.org/tutorials/", "type": "Tutorial" },
                { "name": "Fast.ai Course", "url": "https://course.fast.ai/", "type": "Course" }
            ],
            "salary": "₹6,50,000 - ₹15,00,000",
            "growth": "Very High",
            "workEnvironment": "Office/Remote"
        },
        {
            "id": 16,
            "name": "Cloud Engineer",
            "description": "Design, implement, and manage cloud infrastructure and services for organizations.",
            "requiredSkills": ["Python", "JavaScript", "Git", "Docker", "AWS", "Azure"],
            "requiredInterests": ["coding"],
            "requiredStrengths": ["analytical", "problem-solving"],
            "resources": [
                { "name": "AWS Training", "url": "https://aws.amazon.com/training/", "type": "Course" },
                { "name": "Azure Fundamentals", "url": "https://docs.microsoft.com/en-us/learn/azure/", "type": "Course" },
                { "name": "Google Cloud Training", "url": "https://cloud.google.com/training", "type": "Course" }
            ],
            "salary": "₹5,00,000 - ₹12,00,000",
            "growth": "Very High",
            "workEnvironment": "Remote/Office"
        },
        {
            "id": 17,
            "name": "Database Administrator",
            "description": "Manage and maintain database systems to ensure data integrity and performance.",
            "requiredSkills": ["SQL", "MySQL", "PostgreSQL", "MongoDB", "Git", "Excel"],
            "requiredInterests": ["data", "coding"],
            "requiredStrengths": ["analytical", "problem-solving"],
            "resources": [
                { "name": "MySQL Tutorial", "url": "https://dev.mysql.com/doc/", "type": "Documentation" },
                { "name": "PostgreSQL Guide", "url": "https://www.postgresql.org/docs/", "type": "Documentation" },
                { "name": "MongoDB University", "url": "https://university.mongodb.com/", "type": "Course" }
            ],
            "salary": "₹4,00,000 - ₹9,00,000",
            "growth": "Medium",
            "workEnvironment": "Office"
        },
        {
            "id": 18,
            "name": "QA Engineer",
            "description": "Test software applications to ensure quality and functionality before release.",
            "requiredSkills": ["JavaScript", "Python", "Selenium", "Git", "SQL", "Excel"],
            "requiredInterests": ["coding", "research"],
            "requiredStrengths": ["analytical", "problem-solving"],
            "resources": [
                { "name": "Selenium Documentation", "url": "https://selenium-python.readthedocs.io/", "type": "Documentation" },
                { "name": "Test Automation University", "url": "https://testautomationu.applitools.com/", "type": "Course" },
                { "name": "Cypress Tutorial", "url": "https://docs.cypress.io/", "type": "Tutorial" }
            ],
            "salary": "₹3,50,000 - ₹8,00,000",
            "growth": "Medium",
            "workEnvironment": "Office/Remote"
        },
        {
            "id": 19,
            "name": "Technical Writer",
            "description": "Create technical documentation, user guides, and API documentation for software products.",
            "requiredSkills": ["HTML", "CSS", "Git", "Markdown", "JavaScript"],
            "requiredInterests": ["communication", "coding"],
            "requiredStrengths": ["communication", "creativity"],
            "resources": [
                { "name": "GitBook", "url": "https://www.gitbook.com/", "type": "Platform" },
                { "name": "Technical Writing Course", "url": "https://developers.google.com/tech-writing", "type": "Course" },
                { "name": "Write the Docs", "url": "https://www.writethedocs.org/", "type": "Community" }
            ],
            "salary": "₹3,00,000 - ₹7,00,000",
            "growth": "Medium",
            "workEnvironment": "Remote/Office"
        },
        {
            "id": 20,
            "name": "Game Developer",
            "description": "Create video games and interactive entertainment software using various game engines.",
            "requiredSkills": ["JavaScript", "Python", "C#", "Unity", "Unreal Engine", "Git"],
            "requiredInterests": ["coding", "design", "creativity"],
            "requiredStrengths": ["creativity", "problem-solving"],
            "resources": [
                { "name": "Unity Learn", "url": "https://learn.unity.com/", "type": "Course" },
                { "name": "Unreal Engine Documentation", "url": "https://docs.unrealengine.com/", "type": "Documentation" },
                { "name": "GameDev.tv", "url": "https://www.gamedev.tv/", "type": "Course" }
            ],
            "salary": "₹3,50,000 - ₹9,00,000",
            "growth": "High",
            "workEnvironment": "Office/Remote"
        }
    ];

    console.log('Loaded careers:', careers.length);
    console.log('Sample career:', careers[0]);
}

// Setup event listeners
function setupEventListeners() {
    // Start button
    startBtn.addEventListener('click', showProfileForm);

    // Quiz toggle
    enableQuiz.addEventListener('change', function () {
        quizSection.style.display = this.checked ? 'block' : 'none';
    });

    // Skill tags
    document.querySelectorAll('.skill-tag').forEach(tag => {
        tag.addEventListener('click', function () {
            this.classList.toggle('selected');
        });
    });

    // Form submission
    profileForm.addEventListener('submit', handleFormSubmission);

    // Retake button
    retakeBtn.addEventListener('click', retakeAssessment);

    // Favorites modal
    favoritesBtn.addEventListener('click', openFavoritesModal);
    closeModal.addEventListener('click', closeFavoritesModal);

    // Dark mode toggle
    darkModeToggle.addEventListener('click', toggleDarkMode);

    // Close modal when clicking outside
    window.addEventListener('click', function (e) {
        if (e.target === favoritesModal) {
            closeFavoritesModal();
        }
    });
}

// Initialize theme from localStorage
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateDarkModeIcon(savedTheme === 'dark');
    }
}

// Show profile form
function showProfileForm() {
    welcomeSection.style.display = 'none';
    profileSection.style.display = 'block';
    profileSection.scrollIntoView({ behavior: 'smooth' });
}

// Handle form submission
function handleFormSubmission(e) {
    e.preventDefault();

    // Collect user data
    const selectedSkills = Array.from(document.querySelectorAll('.skill-tag.selected'))
        .map(tag => tag.dataset.skill);

    const customSkills = document.getElementById('customSkills').value
        .split(',')
        .map(skill => skill.trim())
        .filter(skill => skill.length > 0);

    const allSkills = [...selectedSkills, ...customSkills];

    // Debug: Log skills
    console.log('Selected Skills:', selectedSkills);
    console.log('Custom Skills:', customSkills);
    console.log('All Skills:', allSkills);

    const selectedInterests = Array.from(document.querySelectorAll('input[name="interests"]:checked'))
        .map(input => input.value);

    const selectedStrengths = Array.from(document.querySelectorAll('input[name="strengths"]:checked'))
        .map(input => input.value);

    // Collect quiz answers if enabled
    let quizAnswers = {};
    if (enableQuiz.checked) {
        const quizInputs = document.querySelectorAll('.quiz-section input[type="radio"]:checked');
        quizInputs.forEach(input => {
            quizAnswers[input.name] = input.value;
        });
    }

    // Create user profile
    userProfile = {
        skills: allSkills,
        interests: selectedInterests,
        strengths: selectedStrengths,
        quizAnswers: quizAnswers
    };

    // Debug: Log user profile
    console.log('User Profile:', userProfile);

    // Find matching careers
    const matches = findCareerMatches(userProfile);

    // Debug: Log matches
    console.log('Career Matches:', matches);

    // Display results
    displayResults(matches);

    // Show results section
    profileSection.style.display = 'none';
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Find career matches based on user profile
function findCareerMatches(profile) {
    return careers.map(career => {
        let score = 0;
        let maxScore = 0;
        let matchDetails = {
            skills: { matched: 0, total: career.requiredSkills.length },
            interests: { matched: 0, total: career.requiredInterests.length },
            strengths: { matched: 0, total: career.requiredStrengths.length }
        };

        // Calculate skill match with more flexible matching
        const skillMatches = career.requiredSkills.filter(skill =>
            profile.skills.some(userSkill => {
                const skillLower = skill.toLowerCase();
                const userSkillLower = userSkill.toLowerCase();
                return userSkillLower.includes(skillLower) ||
                    skillLower.includes(userSkillLower) ||
                    skillLower.split(' ').some(word => userSkillLower.includes(word)) ||
                    userSkillLower.split(' ').some(word => skillLower.includes(word));
            })
        );
        matchDetails.skills.matched = skillMatches.length;

        // More flexible scoring - give points even for partial matches
        if (skillMatches.length > 0) {
            score += (skillMatches.length / career.requiredSkills.length) * 40;
        } else {
            // Give some points even if no exact skill matches but user has some skills
            if (profile.skills.length > 0) {
                score += 10; // Base points for having any skills
            }
        }
        maxScore += 40;

        // Calculate interest match with partial matching
        const interestMatches = career.requiredInterests.filter(interest =>
            profile.interests.includes(interest)
        );
        matchDetails.interests.matched = interestMatches.length;

        // More flexible interest scoring
        if (interestMatches.length > 0) {
            score += (interestMatches.length / career.requiredInterests.length) * 30;
        } else {
            // Give some points even if no exact interest matches
            if (profile.interests.length > 0) {
                score += 5; // Base points for having any interests
            }
        }
        maxScore += 30;

        // Add bonus for having any matching interest
        if (interestMatches.length > 0) {
            score += 5;
            maxScore += 5;
        }

        // Calculate strength match
        const strengthMatches = career.requiredStrengths.filter(strength =>
            profile.strengths.includes(strength)
        );
        matchDetails.strengths.matched = strengthMatches.length;

        // More flexible strength scoring
        if (strengthMatches.length > 0) {
            score += (strengthMatches.length / career.requiredStrengths.length) * 20;
        } else {
            // Give some points even if no exact strength matches
            if (profile.strengths.length > 0) {
                score += 3; // Base points for having any strengths
            }
        }
        maxScore += 20;

        // Add quiz bonus if available
        if (Object.keys(profile.quizAnswers).length > 0) {
            score += 10; // Bonus for taking quiz
            maxScore += 10;
        }

        const finalScore = Math.round((score / maxScore) * 100);

        return {
            ...career,
            matchScore: finalScore,
            matchDetails: matchDetails,
            matchedSkills: skillMatches
        };
    })
        .filter(career => career.matchScore >= 5) // Lower threshold - show careers with at least 5% match
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 10); // Top 10 matches
}

// Display results
function displayResults(matches) {
    if (matches.length === 0) {
        // Show some popular careers as fallback
        const fallbackCareers = careers.slice(0, 6); // Show first 6 careers as fallback
        const fallbackMatches = fallbackCareers.map(career => ({
            ...career,
            matchScore: 15, // Give them a base score
            matchDetails: {
                skills: { matched: 0, total: career.requiredSkills.length },
                interests: { matched: 0, total: career.requiredInterests.length },
                strengths: { matched: 0, total: career.requiredStrengths.length }
            },
            matchedSkills: []
        }));

        console.log('No matches found, showing fallback careers:', fallbackMatches);
        displayCareerCards(fallbackMatches);
        return;
    }

    displayCareerCards(matches);
}

// Display career cards
function displayCareerCards(matches) {
    // Create career cards
    const careersGrid = document.getElementById('careersGrid');
    careersGrid.innerHTML = matches.map(career => createCareerCard(career)).join('');

    // Create match chart
    createMatchChart(matches);

    // Award badges
    awardBadges(matches);

    // Add animations
    const cards = careersGrid.querySelectorAll('.career-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });
}

// Create career card HTML
function createCareerCard(career) {
    const isFavorited = favorites.includes(career.id);
    const matchedSkills = career.matchedSkills || [];

    return `
        <div class="career-card fade-in">
            <div class="career-header">
                <div>
                    <h3 class="career-title">${career.name}</h3>
                    <p class="career-description">${career.description}</p>
                </div>
                <div class="match-score">${career.matchScore}% Match</div>
            </div>
            
            <div class="required-skills">
                <h4>Required Skills:</h4>
                <div class="skill-list">
                    ${career.requiredSkills.map(skill =>
        `<span class="skill-item ${matchedSkills.includes(skill) ? 'matched' : ''}">${skill}</span>`
    ).join('')}
                </div>
            </div>
            
            <div class="resources">
                <h4>Learning Resources:</h4>
                <div class="resource-links">
                    ${career.resources.map(resource =>
        `<a href="${resource.url}" target="_blank" class="resource-link">
                            <i class="fas fa-external-link-alt"></i>
                            ${resource.name}
                        </a>`
    ).join('')}
                </div>
            </div>
            
            <div class="career-info">
                <div class="info-item">
                    <strong>Salary:</strong> ${career.salary}
                </div>
                <div class="info-item">
                    <strong>Growth:</strong> ${career.growth}
                </div>
                <div class="info-item">
                    <strong>Environment:</strong> ${career.workEnvironment}
                </div>
            </div>
            
            <div class="career-actions">
                <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" 
                        onclick="toggleFavorite(${career.id})" 
                        title="${isFavorited ? 'Remove from favorites' : 'Add to favorites'}">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
    `;
}

// Create match chart
function createMatchChart(matches) {
    const ctx = document.getElementById('matchChart').getContext('2d');

    if (matchChart) {
        matchChart.destroy();
    }

    matchChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: matches.map(career => career.name),
            datasets: [{
                label: 'Match Score (%)',
                data: matches.map(career => career.matchScore),
                backgroundColor: 'rgba(102, 126, 234, 0.8)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function (value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Award badges based on matches
function awardBadges(matches) {
    const badges = [];
    const badgesContainer = document.getElementById('badgesContainer');

    // Check for different badge criteria
    if (matches.length > 0) {
        const topMatch = matches[0];

        if (topMatch.matchScore >= 80) {
            badges.push({ name: 'Perfect Match', icon: 'fas fa-star' });
        }

        if (matches.filter(m => m.matchScore >= 70).length >= 3) {
            badges.push({ name: 'High Potential', icon: 'fas fa-rocket' });
        }

        if (userProfile.skills.length >= 5) {
            badges.push({ name: 'Skillful', icon: 'fas fa-code' });
        }

        if (userProfile.interests.length >= 3) {
            badges.push({ name: 'Well-Rounded', icon: 'fas fa-heart' });
        }

        if (Object.keys(userProfile.quizAnswers).length > 0) {
            badges.push({ name: 'Self-Aware', icon: 'fas fa-brain' });
        }
    }

    badgesContainer.innerHTML = badges.map(badge => `
        <div class="badge">
            <i class="${badge.icon}"></i>
            ${badge.name}
        </div>
    `).join('');
}

// Toggle favorite status
function toggleFavorite(careerId) {
    const index = favorites.indexOf(careerId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(careerId);
    }

    // Save to localStorage
    localStorage.setItem('careerFavorites', JSON.stringify(favorites));

    // Update the button appearance
    const favoriteBtn = document.querySelector(`[onclick="toggleFavorite(${careerId})"]`);
    if (favoriteBtn) {
        favoriteBtn.classList.toggle('favorited');
        const title = favoriteBtn.classList.contains('favorited')
            ? 'Remove from favorites'
            : 'Add to favorites';
        favoriteBtn.setAttribute('title', title);
    }
}

// Retake assessment
function retakeAssessment() {
    // Reset form
    profileForm.reset();
    document.querySelectorAll('.skill-tag').forEach(tag => tag.classList.remove('selected'));
    document.getElementById('customSkills').value = '';
    quizSection.style.display = 'none';
    enableQuiz.checked = false;

    // Show profile form
    resultsSection.style.display = 'none';
    profileSection.style.display = 'block';
    profileSection.scrollIntoView({ behavior: 'smooth' });
}

// Open favorites modal
function openFavoritesModal() {
    favoritesModal.style.display = 'block';
    displayFavorites();
}

// Close favorites modal
function closeFavoritesModal() {
    favoritesModal.style.display = 'none';
}

// Display favorites
function displayFavorites() {
    const favoritesContainer = document.getElementById('favoritesContainer');

    if (favorites.length === 0) {
        favoritesContainer.innerHTML = `
            <div class="empty-favorites">
                <i class="fas fa-heart-broken"></i>
                <p>No favorite careers yet. Start exploring and save the ones you love!</p>
            </div>
        `;
        return;
    }

    const favoriteCareers = careers.filter(career => favorites.includes(career.id));

    favoritesContainer.innerHTML = favoriteCareers.map(career => `
        <div class="career-card">
            <div class="career-header">
                <div>
                    <h3 class="career-title">${career.name}</h3>
                    <p class="career-description">${career.description}</p>
                </div>
            </div>
            
            <div class="required-skills">
                <h4>Required Skills:</h4>
                <div class="skill-list">
                    ${career.requiredSkills.map(skill =>
        `<span class="skill-item">${skill}</span>`
    ).join('')}
                </div>
            </div>
            
            <div class="resources">
                <h4>Learning Resources:</h4>
                <div class="resource-links">
                    ${career.resources.map(resource =>
        `<a href="${resource.url}" target="_blank" class="resource-link">
                            <i class="fas fa-external-link-alt"></i>
                            ${resource.name}
                        </a>`
    ).join('')}
                </div>
            </div>
            
            <div class="career-actions">
                <button class="favorite-btn favorited" 
                        onclick="removeFromFavorites(${career.id})" 
                        title="Remove from favorites">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Remove from favorites
function removeFromFavorites(careerId) {
    const index = favorites.indexOf(careerId);
    if (index > -1) {
        favorites.splice(index, 1);
        localStorage.setItem('careerFavorites', JSON.stringify(favorites));
        displayFavorites();
    }
}

// Toggle dark mode
function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateDarkModeIcon(newTheme === 'dark');
}

// Update dark mode icon
function updateDarkModeIcon(isDark) {
    const icon = darkModeToggle.querySelector('i');
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add smooth scrolling for better UX
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Add loading states for better UX
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
}

// Add error handling
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <p>${message}</p>
    `;

    // Add error styles
    errorDiv.style.cssText = `
        background: #fee;
        color: #c33;
        padding: 1rem;
        border-radius: 10px;
        margin: 1rem 0;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;

    return errorDiv;
}

// Initialize app with error handling
try {
    console.log('Career Path Recommender initialized successfully');
} catch (error) {
    console.error('Error initializing app:', error);
}
