// Typing Effect
const typedTextSpan = document.getElementById("typing-text");
const textArray = ["Data Engineer", "Data Analyst", "Visualizer", "Problem Solver"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2500; // Delay between current and next text
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex + 1) + '|';
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1) + '|';
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function () { // On DOM Load initiate the effect
    if (textArray.length) setTimeout(type, newTextDelay + 250);
});

// Scroll Animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            // stop observing once shown if desired, but for re-animating on scroll up/down usually keep it or just add once
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));

// No background slides needed anymore

// GitHub Projects Integration
async function loadGitHubProjects() {
    const username = 'sh1vkumar';
    const projectsGrid = document.getElementById('projects-grid');
    
    // Priority projects to showcase
    const priorityProjects = [
        'housing-rental-case-study',
        'stock-data-pipeline', 
        'Crypto-data-pipeline',
        'NY-taxi-data-pipeline',
        'Kafka-beginner',
        'Book-recommendation',
        'Snowflake_dbt',
        'Google-Analytics-Report',
        'Decentralized-Voting-System',
        'mcp-demo'
    ];
    
    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=20`);
        const repos = await response.json();
        
        // Filter and prioritize specific projects
        const prioritizedRepos = [];
        const otherRepos = [];
        
        repos.forEach(repo => {
            if (!repo.fork && repo.name) {
                if (priorityProjects.some(priority => repo.name.toLowerCase().includes(priority.toLowerCase()))) {
                    prioritizedRepos.push(repo);
                } else {
                    otherRepos.push(repo);
                }
            }
        });
        
        // Combine prioritized projects first, then others, limit to 6
        const filteredRepos = [...prioritizedRepos, ...otherRepos].slice(0, 6);
        
        projectsGrid.innerHTML = '';
        
        filteredRepos.forEach(repo => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card hidden';
            
            // Get primary language color and add more languages
            const languageColors = {
                'Python': '#3776ab',
                'JavaScript': '#f7df1e',
                'TypeScript': '#3178c6',
                'Java': '#ed8b00',
                'C++': '#00599c',
                'HTML': '#e34f26',
                'CSS': '#1572b6',
                'Jupyter Notebook': '#da5b0b',
                'SQL': '#336791',
                'Shell': '#89e051',
                'Dockerfile': '#384d54'
            };
            
            const languageColor = languageColors[repo.language] || '#6b7280';
            
            // Enhanced project descriptions based on your projects
            const projectDescriptions = {
                'housing-rental-case-study': 'Comprehensive analysis of housing rental market trends using statistical modeling and data visualization techniques.',
                'stock-data-pipeline': 'Real-time stock data pipeline built with Python, featuring automated data ingestion and processing workflows.',
                'crypto-data-pipeline': 'Cryptocurrency data pipeline with real-time price tracking, technical indicators, and market analysis.',
                'ny-taxi-data-pipeline': 'NYC taxi data processing pipeline using big data technologies for trip analysis and insights.',
                'kafka-beginner': 'Apache Kafka implementation for real-time data streaming and message processing.',
                'book-recommendation': 'Machine learning-based book recommendation system using collaborative filtering and content-based approaches.',
                'snowflake_dbt': 'Modern data warehouse solution using Snowflake and dbt for data transformation and analytics.',
                'google-analytics-report': 'Automated Google Analytics reporting dashboard with custom metrics and visualizations.',
                'decentralized-voting-system': 'Blockchain-based voting system ensuring transparency and security in electoral processes.',
                'mcp-demo': 'Model Context Protocol demonstration showcasing AI integration capabilities.'
            };
            
            // Use enhanced description if available, otherwise use repo description
            const projectDescription = Object.keys(projectDescriptions).find(key => 
                repo.name.toLowerCase().includes(key.toLowerCase())
            );
            const description = projectDescription ? projectDescriptions[projectDescription] : (repo.description || 'Data engineering project showcasing technical skills and implementation.');
            
            // Add project categories/tags
            const getProjectTags = (repoName) => {
                const name = repoName.toLowerCase();
                const tags = [];
                
                if (name.includes('pipeline') || name.includes('etl')) tags.push('Data Pipeline');
                if (name.includes('kafka') || name.includes('streaming')) tags.push('Real-time');
                if (name.includes('recommendation') || name.includes('ml')) tags.push('Machine Learning');
                if (name.includes('blockchain') || name.includes('voting')) tags.push('Blockchain');
                if (name.includes('analytics') || name.includes('dashboard')) tags.push('Analytics');
                if (name.includes('snowflake') || name.includes('dbt')) tags.push('Data Warehouse');
                if (name.includes('crypto') || name.includes('stock')) tags.push('Financial Data');
                if (name.includes('taxi') || name.includes('housing')) tags.push('Case Study');
                
                return tags.length > 0 ? tags : ['Data Engineering'];
            };
            
            const projectTags = getProjectTags(repo.name);
            
            projectCard.innerHTML = `
                <div class="project-header">
                    <h3>${repo.name.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h3>
                    <div class="project-links">
                        <a href="${repo.html_url}" target="_blank" class="project-link">
                            <i class="fab fa-github"></i>
                        </a>
                        ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="project-link">
                            <i class="fas fa-external-link-alt"></i>
                        </a>` : ''}
                    </div>
                </div>
                <p class="project-description">${description}</p>
                <div class="project-tags">
                    ${projectTags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
                <div class="project-stats">
                    ${repo.language ? `<span class="language-tag" style="background-color: ${languageColor}20; color: ${languageColor};">
                        ${repo.language}
                    </span>` : ''}
                    <span class="stat">
                        <i class="fas fa-star"></i> ${repo.stargazers_count}
                    </span>
                    <span class="stat">
                        <i class="fas fa-code-branch"></i> ${repo.forks_count}
                    </span>
                </div>
                <div class="project-updated">
                    Updated ${new Date(repo.updated_at).toLocaleDateString()}
                </div>
            `;
            
            projectsGrid.appendChild(projectCard);
        });
        
        // Trigger animation for new cards
        const newCards = document.querySelectorAll('.project-card');
        newCards.forEach((card, index) => {
            setTimeout(() => {
                observer.observe(card);
            }, index * 100);
        });
        
    } catch (error) {
        console.error('Error loading GitHub projects:', error);
        projectsGrid.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Unable to load projects. Please visit <a href="https://github.com/sh1vkumar" target="_blank">GitHub</a> directly.</p>
            </div>
        `;
    }
}

// Load projects when page loads
document.addEventListener('DOMContentLoaded', loadGitHubProjects);
