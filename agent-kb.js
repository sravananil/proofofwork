/* Structured Portfolio Knowledge Base & Evidence Index.
 * Dynamically derives project/skill evidence from window.POW_PROJECTS + verified profile records.
 */
(() => {
  const PROFILE = {
    name: 'Chakali Anil Kumar',
    shortName: 'Anil',
    location: 'Kurnool, Andhra Pradesh, India (Open to Relocation & Remote)',
    degree: 'B.Tech in Computer Science and Engineering (Artificial Intelligence)',
    college: 'G. Pullaiah College of Engineering and Technology (GPCET)',
    graduation: 'Expected 2027 (Aug 2024 – Present)',
    cgpa: '7.19 / 10',
    diploma: 'Diploma in Computer Engineering, Brindavan Institute of Technology and Science (Jan 2021 – May 2024, 7.3 GPA / 75.78%)',
    school: '10th Grade, Sri Lakshmi E.M. High School (Jun 2020 – Apr 2021)',
    targetRoles: [
      'Software Engineer (Entry-Level / New Grad / Intern)',
      'Backend Engineer (Python, FastAPI, Flask, PostgreSQL, Redis)',
      'AI Systems / Applied LLM Engineer',
      'Full-Stack Product Engineer (React + TypeScript + Python)'
    ],
    email: 'sravananil75@gmail.com',
    phone: '+91 9494500548',
    github: 'https://github.com/sravananil',
    linkedin: 'https://linkedin.com/in/anilkumarchakali',
    leetcode: 'https://leetcode.com/u/CAnilkumar/',
    resumePath: 'assets/proof_of_work_images/chakali_Anil_Kumar_SDE.pdf',
    resumeFilename: 'Chakali_Anil_Kumar_SDE.pdf'
  };

  const CERTIFICATIONS = [
    { name: 'SAP Certified – Back-End Developer – ABAP Cloud', issuer: 'SAP', date: 'Issued Sep 2026 · Expires Sep 2027', url: 'https://www.credly.com/badges/1f850f52-aed7-48b3-8b0c-68fa7d1f52c8' },
    { name: 'Oracle Cloud Infrastructure (OCI) AI Foundations Associate', issuer: 'Oracle', date: 'Issued 2026' },
    { name: 'AWS Technical Essentials', issuer: 'Amazon Web Services', date: 'Issued 2026' },
    { name: 'AWS Cloud Practitioner Essentials', issuer: 'Amazon Web Services', date: 'Issued 2026' },
    { name: 'Microsoft Python Certification', issuer: 'Microsoft', date: 'Issued 2026' },
    { name: "Salesforce Agentblazer Champion '26", issuer: 'Salesforce', date: 'Issued 2026' },
    { name: 'Google Cloud Skill Badges (5 Badges: Prompt Design, LLMs, Responsible AI, Generative AI)', issuer: 'Google Cloud', date: 'Jun–Jul 2026', url: 'https://www.skills.google/public_profiles/19d56fdf-e9bf-4b1e-8a8c-67f6a6b08865' }
  ];

  const SIMULATIONS = [
    { name: 'JPMorganChase – Software Engineering Job Simulation', issuer: 'Forage', date: 'Nov 2025', skills: ['Java', 'Spring Boot', 'Kafka', 'Spring Data JPA', 'H2', 'REST APIs', 'Maven'] },
    { name: 'Wells Fargo – Software Engineering Job Simulation', issuer: 'Forage', date: 'Jul 2026', skills: ['Financial Data Modeling', 'ERD Design', 'Java / IntelliJ IDEA'] },
    { name: 'Electronic Arts – Software Engineering Virtual Experience', issuer: 'Forage', date: 'Dec 2025', skills: ['C++', 'UML Class Diagrams', 'Data Structures'] },
    { name: 'Deloitte Australia – Technology Job Simulation', issuer: 'Forage', date: 'Dec 2026', skills: ['Technology Consulting', 'Software Engineering'] }
  ];

  const ACHIEVEMENTS = [
    {
      name: 'Cognizant Technoverse Hackathon – Round 2 (AegisPoint)',
      detail: 'Built AegisPoint, a banking-focused AI security gateway prototype to intercept prompt injections and redact PII under 200ms. (No standalone GitHub repo recorded yet.)'
    },
    {
      name: 'LeetCode Coding Profile (@CAnilkumar)',
      detail: 'Synced coding profile with 87–95 solved problems across Easy, Medium, and Hard, 61–62 active days, and 1,388 contest rating across 3 rated contests.'
    }
  ];

  const SKILL_CATALOG = [
    { id: 'python', label: 'Python', category: 'Languages', aliases: ['python', 'py', 'python 3', 'python 3.12'], profileMention: true },
    { id: 'javascript', label: 'JavaScript', category: 'Languages', aliases: ['javascript', 'js', 'es6', 'ecmascript'], profileMention: true },
    { id: 'typescript', label: 'TypeScript', category: 'Languages', aliases: ['typescript', 'ts'], profileMention: true },
    { id: 'cpp', label: 'C++', category: 'Languages', aliases: ['c++', 'cpp'], profileMention: true },
    { id: 'java', label: 'Java', category: 'Languages', aliases: ['java', 'spring boot', 'spring', 'maven'], profileMention: true, simulationNote: 'Practiced in JPMorganChase Forage simulation (Spring Boot microservice).' },
    { id: 'sql', label: 'SQL', category: 'Languages & Data', aliases: ['sql', 'queries', 'relational database', 'rdbms'], profileMention: true },
    { id: 'react', label: 'React', category: 'Frontend', aliases: ['react', 'react 19', 'reactjs', 'react.js', 'jsx', 'tsx'], profileMention: true },
    { id: 'tailwind', label: 'Tailwind CSS', category: 'Frontend', aliases: ['tailwind', 'tailwindcss', 'css', 'html', 'html5', 'css3'], profileMention: true },
    { id: 'electron', label: 'Electron', category: 'Desktop', aliases: ['electron', 'desktop app', 'ipc', 'windows app'], profileMention: true },
    { id: 'fastapi', label: 'FastAPI', category: 'Backend', aliases: ['fastapi', 'uvicorn', 'pydantic'], profileMention: true },
    { id: 'flask', label: 'Flask', category: 'Backend', aliases: ['flask'], profileMention: true },
    { id: 'nodejs', label: 'Node.js / Express', category: 'Backend', aliases: ['node', 'nodejs', 'node.js', 'express'], profileMention: true },
    { id: 'rest', label: 'REST APIs', category: 'Backend', aliases: ['rest', 'rest api', 'restful', 'api', 'apis', 'webhooks', 'openapi', 'swagger'], profileMention: true },
    { id: 'postgresql', label: 'PostgreSQL', category: 'Databases', aliases: ['postgres', 'postgresql', 'sqlalchemy', 'alembic'], profileMention: true },
    { id: 'sqlite', label: 'SQLite', category: 'Databases', aliases: ['sqlite', 'sqlite3'], profileMention: true },
    { id: 'redis', label: 'Redis', category: 'Databases & Caching', aliases: ['redis', 'lua', 'caching', 'cache', 'rate limiting', 'rate limiter'], profileMention: true },
    { id: 'kafka', label: 'Apache Kafka', category: 'Messaging', aliases: ['kafka', 'apache kafka', 'streaming', 'event stream'], profileMention: true, simulationNote: 'Used in JPMorganChase Spring Boot simulation.' },
    { id: 'docker', label: 'Docker', category: 'DevOps & Tools', aliases: ['docker', 'docker compose', 'container', 'containers', 'nginx'], profileMention: true },
    { id: 'git', label: 'Git & GitHub Actions', category: 'DevOps & Tools', aliases: ['git', 'github', 'ci/cd', 'github actions', 'ci cd', 'linux'], profileMention: true },
    { id: 'testing', label: 'Testing & Debugging', category: 'Quality', aliases: ['pytest', 'testing', 'unit test', 'unit tests', 'k6', 'debugging', 'api testing'], profileMention: true },
    { id: 'rag', label: 'RAG & Embeddings', category: 'AI & ML', aliases: ['rag', 'retrieval', 'embeddings', 'semantic search', 'vector', 'minilm', 'sentence transformers'], profileMention: true },
    { id: 'llm', label: 'LLM Integration & Prompting', category: 'AI & ML', aliases: ['llm', 'llms', 'ai', 'generative ai', 'gemini', 'openai', 'claude', 'anthropic', 'ollama', 'langchain', 'langgraph', 'prompt engineering', 'huggingface', 'mistral'], profileMention: true },
    { id: 'nlp', label: 'NLP & ML Classification', category: 'AI & ML', aliases: ['nlp', 'scikit-learn', 'sklearn', 'tf-idf', 'logistic regression', 'pytorch', 'machine learning', 'ml'], profileMention: true },
    { id: 'vision', label: 'Computer Vision & Media', category: 'AI & Media', aliases: ['opencv', 'cv', 'ffmpeg', 'moviepy', 'video', 'depth anything', 'three.js', 'pyscenedetect'], profileMention: true },
    { id: 'speech', label: 'Speech-to-Text (ASR)', category: 'AI & Media', aliases: ['speech', 'vosk', 'whisper', 'stt', 'asr', 'transcription', 'audio'], profileMention: true },
    { id: 'aws', label: 'AWS & Cloud', category: 'Cloud', aliases: ['aws', 'amazon web services', 'oci', 'oracle cloud', 'cloud'], profileMention: true, certNote: 'AWS Technical & Cloud Practitioner Essentials, OCI AI Foundations Associate.' },
    { id: 'sap', label: 'SAP ABAP Cloud', category: 'Enterprise', aliases: ['sap', 'abap', 'rap', 'cds'], profileMention: true, certNote: 'SAP Certified – Back-End Developer – ABAP Cloud.' },
    { id: 'dsa', label: 'DSA & Algorithms', category: 'CS Fundamentals', aliases: ['dsa', 'algorithms', 'data structures', 'oop', 'dbms', 'system design'], profileMention: true }
  ];

  const PROJECT_ALIASES = {
    shortloom: ['shortloom', 'shortloom.ai', 'short loom', 'video', 'shorts', 'reels', 'tiktok', 'ffmpeg', 'thumbnail'],
    niro: ['niro', 'niro.ai', 'interview copilot', 'copilot', 'electron', 'teleprompter', 'desktop', 'knowledge pocket'],
    journi: ['journi', 'journi.ai', 'travel', 'itinerary', 'trip planner', 'goa'],
    payloop: ['payloop', 'payment recovery', 'ai revenue recovery simulator', 'revenue recovery', 'razorpay', 'shadow mode', 'merchantpolicy', 'agent v2'],
    rateguard: ['rateguard', 'rate guard', 'api rate limiter', 'rate limiter', 'rate limiting', 'redis lua', '429'],
    opticglide: ['opticglide', 'optic glide', 'optic-glide', 'teaching', 'blackboard', 'conceptnode', 'slides'],
    spotifycares: ['spotifycares', 'spotify', 'support agent', 'ai support agent', 'twitter support', 'safety gate']
  };

  const buildProjectSkillIndex = () => {
    const projects = window.POW_PROJECTS || [];
    const index = new Map();

    SKILL_CATALOG.forEach((skill) => {
      const matchedProjects = [];
      projects.forEach((proj) => {
        const haystack = [
          proj.name,
          proj.category,
          proj.tagline,
          proj.overview,
          ...(proj.tags || []),
          ...(proj.techStack || []).map((t) => `${t.name} ${t.role}`),
          ...(proj.contributions?.builtByMe || []).map((c) => `${c.area} ${c.detail}`),
          ...(proj.outcomes?.bullets || [])
        ]
          .join(' ')
          .toLowerCase();

        const hasMatch = skill.aliases.some((alias) => {
          const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i').test(haystack);
        });

        if (hasMatch) {
          matchedProjects.push({
            id: proj.id,
            name: proj.name,
            shortDesc: proj.shortDesc,
            githubUrl: proj.githubUrl,
            techRole:
              (proj.techStack || []).find((t) =>
                skill.aliases.some((a) => t.name.toLowerCase().includes(a) || t.role.toLowerCase().includes(a))
              )?.role || proj.tagline
          });
        }
      });

      const matchedSims = SIMULATIONS.filter((sim) =>
        sim.skills.some((s) => skill.aliases.some((a) => s.toLowerCase().includes(a)))
      );

      index.set(skill.id, {
        ...skill,
        projects: matchedProjects,
        simulations: matchedSims
      });
    });

    return index;
  };

  window.PortfolioKB = {
    profile: PROFILE,
    certifications: CERTIFICATIONS,
    simulations: SIMULATIONS,
    achievements: ACHIEVEMENTS,
    skills: SKILL_CATALOG,
    projectAliases: PROJECT_ALIASES,
    getProjects() {
      return window.POW_PROJECTS || [];
    },
    getSkillIndex() {
      return buildProjectSkillIndex();
    },
    findProjectByQuery(text) {
      const lower = String(text || '').toLowerCase();
      const projects = this.getProjects();
      for (const proj of projects) {
        const aliases = PROJECT_ALIASES[proj.id] || [proj.name.toLowerCase()];
        if (aliases.some((a) => lower.includes(a))) {
          return proj;
        }
      }
      return null;
    },
    findSkillsInText(text) {
      const lower = String(text || '').toLowerCase();
      const index = this.getSkillIndex();
      const found = [];
      for (const skill of SKILL_CATALOG) {
        const hit = skill.aliases.some((alias) => {
          const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i').test(lower);
        });
        if (hit) found.push(index.get(skill.id));
      }
      return found;
    }
  };
})();
