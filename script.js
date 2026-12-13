/* ==========================================================================
   Shivsk Portfolio — Interactive Logic
   ========================================================================== */

// 1. Theme Toggle (Default: Dark Studio)
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (themeIcon) {
        themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    try {
        localStorage.setItem('shivsk-theme', theme);
    } catch (_) {
        // Ignore storage restrictions
    }
}

(() => {
    let saved = 'dark';
    try {
        saved = localStorage.getItem('shivsk-theme') || 'dark';
    } catch (_) {
        saved = 'dark';
    }
    applyTheme(saved);
})();

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
    });
}

// 2. Mobile Navigation Drawer
const hamburger = document.getElementById('hamburger');
const mobileDrawer = document.getElementById('mobile-drawer');

function setDrawer(open) {
    if (!hamburger || !mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.innerHTML = open ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
}

if (hamburger && mobileDrawer) {
    hamburger.addEventListener('click', () => {
        setDrawer(!mobileDrawer.classList.contains('open'));
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setDrawer(false);
    });
}

// 3. Scroll Progress & Active Section Spy
const progressBar = document.getElementById('scroll-progress');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

function onScroll() {
    if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        progressBar.style.width = `${pct}%`;
    }

    let currentId = '';
    sections.forEach(sec => {
        const top = sec.offsetTop - 140;
        if (window.scrollY >= top) {
            currentId = sec.id;
        }
    });

    navLinks.forEach(link => {
        const target = link.getAttribute('href')?.replace('#', '');
        link.classList.toggle('active', target === currentId);
    });
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 4. Hero Typing Effect
const typedSpan = document.getElementById('typing-text');
const roles = [
    'Kafka–Iceberg CDC pipelines.',
    'fast cloud lakehouses.',
    'FastAPI & AI automation.',
    'executive analytics & BI.'
];
let roleIdx = 0;
let charIdx = 0;
let isDeleting = false;

function tickTyping() {
    if (!typedSpan) return;
    const current = roles[roleIdx];

    if (!isDeleting) {
        charIdx++;
        typedSpan.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
            isDeleting = true;
            setTimeout(tickTyping, 2000);
            return;
        }
        setTimeout(tickTyping, 62);
    } else {
        charIdx--;
        typedSpan.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            setTimeout(tickTyping, 320);
            return;
        }
        setTimeout(tickTyping, 32);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (typedSpan) setTimeout(tickTyping, 400);
});

// 5. Interactive Hero Data Pipeline Studio
const PIPELINE_MODES = {
    batch: {
        nodes: {
            src1: 'MongoDB CDC',
            src2: 'Warranty Logs',
            orch: 'Kafka',
            orchSub: '5M–10M rows',
            trans: 'Iceberg',
            transSub: 'Partitioned',
            out1: '~30 Dashboards',
            out2: 'Exec Savings'
        },
        stages: {
            ingest: {
                title: 'STAGE: CDC & LOG INGESTION',
                metric: '5M–10M records',
                desc: 'Architected Kafka–MongoDB–Iceberg CDC ingestion and unstructured warranty log pipelines (~2K visits/mo) with ~10min end-to-end latency.',
                tags: ['MongoDB CDC', 'Apache Kafka', 'Python', 'Schema Validation']
            },
            orchestrate: {
                title: 'STAGE: STREAM & ORCHESTRATION',
                metric: '~10min latency',
                desc: 'Reliable Kafka streaming and Apache Airflow orchestration powering ~30 downstream dashboards and 10k+ SKU validations.',
                tags: ['Apache Kafka', 'Apache Airflow', 'Docker', 'Alerting']
            },
            transform: {
                title: 'STAGE: ICEBERG LAKEHOUSE',
                metric: '75% faster (20m→5m)',
                desc: 'Cut Apache Iceberg query runtime by 75% and lowered storage overhead via custom partitioning and automated snapshot expiry.',
                tags: ['Apache Iceberg', 'Databricks', 'Spark', 'dbt']
            },
            serve: {
                title: 'STAGE: EXECUTIVE ANALYTICS',
                metric: '$1M–$1.5M/mo saved',
                desc: 'Modeled operational and warranty data into ~30 dashboards, surfacing $1M–$1.5M/mo in savings for executive leadership.',
                tags: ['Power BI', 'Executive Dashboards', 'Retool', 'SQL']
            }
        }
    },
    streaming: {
        nodes: {
            src1: 'IoT Sensors',
            src2: 'Market APIs',
            orch: 'Kafka',
            orchSub: 'Event Bus',
            trans: 'Spark Stream',
            transSub: 'AWS Lambda',
            out1: 'DynamoDB',
            out2: 'Live Metrics'
        },
        stages: {
            ingest: {
                title: 'STAGE: STREAM PRODUCERS',
                metric: '13+ Sensors',
                desc: 'Continuous event ingestion from campus IoT telemetry and real-time financial market feeds (equities & crypto).',
                tags: ['AWS IoT', 'REST / WebSockets', 'Python']
            },
            orchestrate: {
                title: 'STAGE: EVENT STREAMING',
                metric: '-20% Latency',
                desc: 'Decoupled event topics in Apache Kafka buffering high-frequency events with ordered partitioning and replayability.',
                tags: ['Apache Kafka', 'Event Schemas', 'Python']
            },
            transform: {
                title: 'STAGE: REAL-TIME PROCESSING',
                metric: 'Sub-second',
                desc: 'Serverless AWS Lambda functions and Spark micro-batches enriching payloads and computing rolling indicators.',
                tags: ['AWS Lambda', 'Apache Spark', 'Pandas']
            },
            serve: {
                title: 'STAGE: LOW-LATENCY STORE',
                metric: '20GB+ Stored',
                desc: 'Fast key-value access in AWS DynamoDB paired with live consumption forecasting and anomaly tracking.',
                tags: ['DynamoDB', 'Time-Series ML', 'Dashboards']
            }
        }
    },
    ai: {
        nodes: {
            src1: 'Feedback Data',
            src2: 'SQL Tables',
            orch: 'FastAPI',
            orchSub: '20x Faster',
            trans: 'Claude Skills',
            transSub: 'pgvector · RAG',
            out1: 'Auto QA',
            out2: 'DB AI Agent'
        },
        stages: {
            ingest: {
                title: 'STAGE: MULTILINGUAL & DB DATA',
                metric: 'Cross-Team',
                desc: 'Connecting multilingual Berlin team feedback streams and production tables into automated AI & validation workflows.',
                tags: ['PostgreSQL', 'Python', 'FastAPI']
            },
            orchestrate: {
                title: 'STAGE: FASTAPI TRANSLATION',
                metric: '20x Speedup',
                desc: 'Developed a FastAPI feedback translation wrapper cutting processing time by 20x for the Berlin team.',
                tags: ['FastAPI', 'Async Python', 'Translation Pipelines']
            },
            transform: {
                title: 'STAGE: CLAUDE SKILLS & RAG',
                metric: 'Zero Manual QA',
                desc: 'Built custom Claude skills for cross-team data validation alongside LlamaIndex + pgvector RAG agents.',
                tags: ['Claude Skills', 'LlamaIndex', 'pgvector', 'MCP']
            },
            serve: {
                title: 'STAGE: AUTOMATED VALIDATION',
                metric: 'Tool Calling',
                desc: 'Eliminating repetitive manual quality checks with repeatable AI skills, MCP tools, and natural-language DB agents.',
                tags: ['Data Validation', 'MCP', 'AI Agents']
            }
        }
    }
};

let activeMode = 'batch';
let activeStage = 'ingest';

const modeButtons = document.querySelectorAll('.mode-btn');
const dagNodes = document.querySelectorAll('.dag-node');

function renderPipelineStudio() {
    const modeData = PIPELINE_MODES[activeMode];
    if (!modeData) return;

    const ids = {
        'node-src-1': modeData.nodes.src1,
        'node-src-2': modeData.nodes.src2,
        'node-orch': modeData.nodes.orch,
        'node-orch-sub': modeData.nodes.orchSub,
        'node-trans': modeData.nodes.trans,
        'node-trans-sub': modeData.nodes.transSub,
        'node-out-1': modeData.nodes.out1,
        'node-out-2': modeData.nodes.out2
    };

    Object.entries(ids).forEach(([id, value]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    });

    const stageData = modeData.stages[activeStage] || modeData.stages.ingest;
    const stageTitle = document.getElementById('inspector-stage');
    const stageLatency = document.getElementById('inspector-latency');
    const stageDesc = document.getElementById('inspector-desc');
    const stageTags = document.getElementById('inspector-tags');

    if (stageTitle) stageTitle.textContent = stageData.title;
    if (stageLatency) stageLatency.textContent = stageData.metric;
    if (stageDesc) stageDesc.textContent = stageData.desc;
    if (stageTags) {
        stageTags.innerHTML = stageData.tags.map(tag => `<span>${tag}</span>`).join('');
    }

    dagNodes.forEach(node => {
        node.classList.toggle('active', node.dataset.stage === activeStage);
    });
}

modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        activeMode = btn.dataset.mode;
        modeButtons.forEach(b => {
            const selected = b === btn;
            b.classList.toggle('active', selected);
            b.setAttribute('aria-selected', String(selected));
        });
        renderPipelineStudio();
    });
});

dagNodes.forEach(node => {
    node.addEventListener('click', () => {
        activeStage = node.dataset.stage;
        renderPipelineStudio();
    });
});

renderPipelineStudio();

// 6. Scroll Reveal Observer
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// 7. GitHub Projects (Live API + Rich Curated Metadata + Static Fallback)
const GITHUB_USER = 'sh1vkumar';
const EXCLUDED_REPOS = new Set(['sh1vkumar', 'sh1vkumar.github.io']);

const PROJECT_METADATA = {
    'llamaindex-pgvector': {
        title: 'LlamaIndex pgvector DB Agent',
        category: 'ai',
        priority: 1,
        icon: 'fa-robot',
        description: 'Open-source LLM AI agent connected directly to PostgreSQL & pgvector for natural-language database querying and RAG.',
        tags: ['AI Agent', 'pgvector', 'LlamaIndex']
    },
    'uber-nyc-analysis': {
        title: 'Uber NYC Data Analysis',
        category: 'analytics',
        priority: 2,
        icon: 'fa-map-location-dot',
        description: 'End-to-end exploratory analysis and geospatial modeling of NYC Uber trip patterns, demand peaks, and fare trends.',
        tags: ['Analytics', 'Python', 'Geospatial']
    },
    'snowflake_dbt': {
        title: 'Snowflake & dbt Data Warehouse',
        category: 'pipelines',
        priority: 3,
        icon: 'fa-snowflake',
        description: 'Modern ELT data warehouse modeling pipeline combining Snowflake cloud storage with modular dbt transformations and tests.',
        tags: ['Snowflake', 'dbt', 'Data Warehouse']
    },
    'stock-data-pipeline': {
        title: 'Stock Market Data Pipeline',
        category: 'pipelines',
        priority: 4,
        icon: 'fa-chart-line',
        description: 'Automated Python ingestion and transformation pipeline collecting equity market data for downstream analytics.',
        tags: ['ETL Pipeline', 'Financial Data', 'Python']
    },
    'crypto-data-pipeline': {
        title: 'Crypto Data Pipeline',
        category: 'pipelines',
        priority: 5,
        icon: 'fa-coins',
        description: 'Cryptocurrency data pipeline tracking market prices, technical indicators, and automated time-series ingestion.',
        tags: ['Data Pipeline', 'Crypto', 'Time-Series']
    },
    'mcp-demo': {
        title: 'Model Context Protocol (MCP) Demo',
        category: 'ai',
        priority: 6,
        icon: 'fa-plug',
        description: 'Practical Model Context Protocol server demonstration connecting AI assistants to custom tools and live data sources.',
        tags: ['MCP', 'AI Tooling', 'Python']
    },
    'kafka-beginner': {
        title: 'Apache Kafka Streaming Pipeline',
        category: 'pipelines',
        priority: 7,
        icon: 'fa-stream',
        description: 'Real-time event streaming implementation with Apache Kafka producers, consumers, and message-processing workflows.',
        tags: ['Kafka', 'Real-time', 'Streaming']
    },
    'ny-taxi-data-pipeline': {
        title: 'NYC Taxi Data Pipeline',
        category: 'pipelines',
        priority: 8,
        icon: 'fa-taxi',
        description: 'Scalable NYC Yellow Taxi data processing pipeline transforming high-volume trip records into analytical insights.',
        tags: ['Big Data', 'ETL', 'Case Study']
    },
    'rag-starter': {
        title: 'RAG Starter Architecture',
        category: 'ai',
        priority: 9,
        icon: 'fa-brain',
        description: 'Clean Retrieval-Augmented Generation blueprint covering document chunking, embeddings, and grounded generation.',
        tags: ['RAG', 'LLM', 'Python']
    },
    'lang-chain-starter': {
        title: 'LangChain Agent Starter',
        category: 'ai',
        priority: 10,
        icon: 'fa-link',
        description: 'Modular LangChain templates for chaining prompts, structured outputs, and tool-enabled LLM workflows.',
        tags: ['LangChain', 'LLM', 'Python']
    },
    'powerbi-analysis': {
        title: 'Power BI SEA & Web Sales Report',
        category: 'analytics',
        priority: 11,
        icon: 'fa-chart-bar',
        description: 'Interactive Power BI executive dashboard analyzing SEA campaigns, website conversion funnels, and revenue KPIs.',
        tags: ['Power BI', 'Marketing Analytics', 'BI']
    },
    'book-recommendation': {
        title: 'Book Recommendation Engine',
        category: 'ai',
        priority: 12,
        icon: 'fa-book',
        description: 'Machine learning recommendation system combining collaborative filtering and content-based similarity scoring.',
        tags: ['Machine Learning', 'RecSys', 'Python']
    },
    'google-analytics-report': {
        title: 'Google Analytics Reporting Suite',
        category: 'analytics',
        priority: 13,
        icon: 'fa-chart-pie',
        description: 'Automated web analytics reporting notebook extracting traffic acquisition, engagement metrics, and trend visuals.',
        tags: ['Analytics', 'Reporting', 'Jupyter']
    },
    'decentralized-voting-system': {
        title: 'Decentralized Voting DApp',
        category: 'other',
        priority: 14,
        icon: 'fa-shield-halved',
        description: 'Ethereum blockchain voting dApp built with Solidity smart contracts, Truffle, Ganache, and MetaMask.',
        tags: ['Blockchain', 'Ethereum', 'DApp']
    }
};

// Verified static fallback snapshot of sh1vkumar's public repos
const FALLBACK_REPOS = [
    { name: 'LlamaIndex-pgvector', html_url: 'https://github.com/sh1vkumar/LlamaIndex-pgvector', language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-02-01T16:00:40Z' },
    { name: 'uber-nyc-analysis', html_url: 'https://github.com/sh1vkumar/uber-nyc-analysis', language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-03-17T00:35:04Z' },
    { name: 'Snowflake_dbt', html_url: 'https://github.com/sh1vkumar/Snowflake_dbt', language: 'SQL', stargazers_count: 0, forks_count: 0, updated_at: '2025-03-27T17:51:32Z' },
    { name: 'stock-data-pipeline', html_url: 'https://github.com/sh1vkumar/stock-data-pipeline', language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2025-05-11T10:47:38Z' },
    { name: 'Crypto-data-pipeline', html_url: 'https://github.com/sh1vkumar/Crypto-data-pipeline', language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2025-05-05T13:47:54Z' },
    { name: 'mcp-demo', html_url: 'https://github.com/sh1vkumar/mcp-demo', language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2025-08-15T16:31:51Z' },
    { name: 'Kafka-beginner', html_url: 'https://github.com/sh1vkumar/Kafka-beginner', language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2025-05-09T11:06:45Z' },
    { name: 'NY-taxi-data-pipeline', html_url: 'https://github.com/sh1vkumar/NY-taxi-data-pipeline', language: 'Jupyter Notebook', stargazers_count: 1, forks_count: 0, updated_at: '2025-02-21T10:29:02Z' },
    { name: 'rag-starter', html_url: 'https://github.com/sh1vkumar/rag-starter', language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-02-07T19:36:35Z' },
    { name: 'lang-chain-starter', html_url: 'https://github.com/sh1vkumar/lang-chain-starter', language: 'Python', stargazers_count: 0, forks_count: 0, updated_at: '2026-02-07T19:38:11Z' },
    { name: 'PowerBI-Analysis', html_url: 'https://github.com/sh1vkumar/PowerBI-Analysis', language: 'Power BI', stargazers_count: 1, forks_count: 0, updated_at: '2025-05-03T19:50:16Z' },
    { name: 'Book-recommendation', html_url: 'https://github.com/sh1vkumar/Book-recommendation', language: 'Python', stargazers_count: 1, forks_count: 0, updated_at: '2025-05-13T13:43:13Z' },
    { name: 'Google-Analytics-Report', html_url: 'https://github.com/sh1vkumar/Google-Analytics-Report', language: 'Jupyter Notebook', stargazers_count: 1, forks_count: 0, updated_at: '2025-02-18T20:17:03Z' },
    { name: 'Decentralized-Voting-System', html_url: 'https://github.com/sh1vkumar/Decentralized-Voting-System', language: 'JavaScript', stargazers_count: 1, forks_count: 0, updated_at: '2023-12-16T14:28:18Z' }
];

const LANG_COLORS = {
    'Python': '#3b82f6',
    'JavaScript': '#eab308',
    'TypeScript': '#3178c6',
    'Java': '#f97316',
    'SQL': '#06b6d4',
    'Jupyter Notebook': '#ea580c',
    'Power BI': '#f59e0b',
    'HTML': '#ef4444',
    'CSS': '#0ea5e9'
};

let allNormalizedProjects = [];
let currentFilter = 'all';
let showAllProjects = false;

function formatRepoTitle(name) {
    return name.replace(/[-_]+/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase());
}

function inferCategory(name) {
    const n = name.toLowerCase();
    if (n.includes('pipeline') || n.includes('kafka') || n.includes('dbt') || n.includes('snowflake')) return 'pipelines';
    if (n.includes('rag') || n.includes('llama') || n.includes('lang') || n.includes('mcp') || n.includes('recommend')) return 'ai';
    if (n.includes('analysis') || n.includes('analytics') || n.includes('powerbi') || n.includes('case')) return 'analytics';
    return 'other';
}

function normalizeRepo(repo) {
    const key = repo.name.toLowerCase();
    const meta = PROJECT_METADATA[key] || {};
    const category = meta.category || inferCategory(repo.name);
    return {
        name: repo.name,
        title: meta.title || formatRepoTitle(repo.name),
        url: repo.html_url,
        homepage: repo.homepage || '',
        description: meta.description || repo.description || 'Data engineering & analytics implementation built with clean, reproducible workflows.',
        category,
        priority: meta.priority || 99,
        icon: meta.icon || 'fa-folder-open',
        tags: meta.tags || ['Data Engineering'],
        language: repo.language || (key.includes('dbt') ? 'SQL' : key.includes('powerbi') ? 'Power BI' : 'Python'),
        stars: repo.stargazers_count || 0,
        forks: repo.forks_count || 0,
        updatedAt: repo.updated_at
    };
}

function formatMonthYear(isoString) {
    if (!isoString) return '';
    const d = new Date(isoString);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const toggleBtn = document.getElementById('toggle-more-projects');
    if (!grid) return;

    const filtered = currentFilter === 'all'
        ? allNormalizedProjects
        : allNormalizedProjects.filter(p => p.category === currentFilter);

    const limit = showAllProjects ? filtered.length : 6;
    const visibleProjects = filtered.slice(0, limit);

    grid.innerHTML = visibleProjects.map(p => {
        const dotColor = LANG_COLORS[p.language] || '#94a3b8';
        return `
            <article class="project-card">
                <div>
                    <div class="project-top">
                        <span class="project-folder"><i class="fas ${p.icon}"></i></span>
                        <div class="project-links">
                            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="View ${p.title} on GitHub">
                                <i class="fab fa-github"></i>
                            </a>
                            ${p.homepage ? `<a href="${p.homepage}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="Live demo for ${p.title}">
                                <i class="fas fa-arrow-up-right-from-square"></i>
                            </a>` : ''}
                        </div>
                    </div>
                    <h3 class="project-title">
                        <a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.title}</a>
                    </h3>
                    <p class="project-desc">${p.description}</p>
                    <div class="project-tags">
                        ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
                    </div>
                </div>
                <div class="project-meta mono">
                    <div class="project-meta-left">
                        <span class="lang-pill">
                            <span class="lang-dot" style="background:${dotColor};"></span>
                            ${p.language}
                        </span>
                        ${p.stars > 0 ? `<span><i class="fas fa-star"></i> ${p.stars}</span>` : ''}
                    </div>
                    <span>${formatMonthYear(p.updatedAt)}</span>
                </div>
            </article>
        `;
    }).join('');

    if (toggleBtn) {
        if (filtered.length > 6) {
            toggleBtn.hidden = false;
            toggleBtn.innerHTML = showAllProjects
                ? '<span>Show Fewer</span><i class="fas fa-chevron-up"></i>'
                : `<span>Show All (${filtered.length})</span><i class="fas fa-chevron-down"></i>`;
        } else {
            toggleBtn.hidden = true;
        }
    }
}

async function initProjects() {
    const sourceBadge = document.getElementById('projects-source');

    // Render static fallback immediately for zero layout shift / instant paint
    allNormalizedProjects = FALLBACK_REPOS.map(normalizeRepo).sort((a, b) => a.priority - b.priority);
    renderProjects();

    try {
        const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`);
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        const repos = await res.json();

        const valid = repos
            .filter(r => !r.fork && r.name && !EXCLUDED_REPOS.has(r.name.toLowerCase()))
            .map(normalizeRepo)
            .sort((a, b) => a.priority - b.priority || new Date(b.updatedAt) - new Date(a.updatedAt));

        if (valid.length > 0) {
            allNormalizedProjects = valid;
            renderProjects();
            if (sourceBadge) {
                sourceBadge.innerHTML = `<span class="source-dot"></span><span>Live from GitHub (${valid.length} repos)</span>`;
            }
        }
    } catch (_) {
        if (sourceBadge) {
            sourceBadge.innerHTML = `<span class="source-dot"></span><span>Cached snapshot (${allNormalizedProjects.length} repos)</span>`;
        }
    }
}

document.querySelectorAll('#project-filters .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        showAllProjects = false;
        document.querySelectorAll('#project-filters .filter-pill').forEach(b => {
            const active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', String(active));
        });
        renderProjects();
    });
});

const toggleMoreBtn = document.getElementById('toggle-more-projects');
if (toggleMoreBtn) {
    toggleMoreBtn.addEventListener('click', () => {
        showAllProjects = !showAllProjects;
        renderProjects();
    });
}

document.addEventListener('DOMContentLoaded', initProjects);

// 8. Copy Email + Toast
const copyEmailBtn = document.getElementById('copy-email-btn');
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        const email = copyEmailBtn.dataset.email;
        try {
            await navigator.clipboard.writeText(email);
            showToast(`Copied: ${email}`);
        } catch (_) {
            window.location.href = `mailto:${email}`;
        }
    });
}

// 9. Footer Year
const yearEl = document.getElementById('current-year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
