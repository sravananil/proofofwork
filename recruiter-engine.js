/* Deterministic Job Description (JD) Analyzer & Evidence Mapper (Zero external LLMs).
 * Classifies extracted requirements into:
 *   1. Demonstrated Skills (backed by implemented projects in POW)
 *   2. Related / Partial Evidence (simulations, certifications, profile exposure)
 *   3. Not Yet Demonstrated (JD technologies absent from current portfolio evidence)
 */
(() => {
  const EXTERNAL_GAP_TERMS = [
    { label: 'Kubernetes', aliases: ['kubernetes', 'k8s', 'eks', 'gke'] },
    { label: 'Terraform / IaC', aliases: ['terraform', 'iac', 'cloudformation', 'pulumi'] },
    { label: 'GraphQL', aliases: ['graphql', 'apollo'] },
    { label: 'Go (Golang)', aliases: ['golang', ' go '] },
    { label: 'Rust', aliases: ['rust'] },
    { label: 'C# / .NET', aliases: ['c#', '.net', 'asp.net'] },
    { label: 'Angular', aliases: ['angular'] },
    { label: 'Vue.js', aliases: ['vue', 'vuejs', 'vue.js', 'nuxt'] },
    { label: 'Next.js', aliases: ['next.js', 'nextjs'] },
    { label: 'MongoDB', aliases: ['mongodb', 'mongo', 'nosql'] },
    { label: 'Elasticsearch', aliases: ['elasticsearch', 'opensearch'] },
    { label: 'RabbitMQ', aliases: ['rabbitmq'] },
    { label: 'Microsoft Azure', aliases: ['azure'] },
    { label: 'Google Cloud Platform (GCP)', aliases: ['gcp', 'google cloud platform', 'bigquery', 'cloud run'] },
    { label: 'Apache Spark / Airflow', aliases: ['spark', 'pyspark', 'airflow'] },
    { label: 'Ruby on Rails', aliases: ['ruby', 'rails'] },
    { label: 'PHP / Laravel', aliases: ['php', 'laravel'] }
  ];

  const SAMPLE_JDS = {
    backend: `Backend Software Engineer (Entry-Level)
We are looking for a Backend Engineer strong in Python, FastAPI or Flask, REST APIs, PostgreSQL, Redis, and Docker.
Responsibilities:
- Design reliable backend services, API rate limiting, and relational database schemas (SQL).
- Write unit and API tests (Pytest), debug concurrency issues, and maintain CI/CD pipelines via GitHub Actions.
- Bonus: Experience with Apache Kafka, Kubernetes, or AWS.`,

    ai: `AI Systems / Applied LLM Intern
Join our Applied AI team to build RAG pipelines, semantic search, and structured LLM workflows.
Requirements:
- Strong Python and REST API skills (FastAPI/Flask) with React or TypeScript UI experience.
- Hands-on experience with LLMs, prompt engineering, embeddings, RAG, and NLP/ML (scikit-learn or PyTorch).
- Focus on deterministic safety guardrails, evaluation, and latency debugging. Nice to have: OpenCV, Whisper/speech, or Terraform.`,

    fullstack: `Full-Stack Product Engineer
Build interactive web applications using React, TypeScript, Tailwind CSS, and Python backend services.
Requirements:
- Build modular UI components in React and TypeScript backed by FastAPI/Flask and SQLite or PostgreSQL.
- Implement authentication, async background jobs, and automated testing.
- Exposure to Docker, Git, and cloud fundamentals (AWS or OCI). Bonus: GraphQL or Next.js.`
  };

  const analyzeJobDescription = (jdText) => {
    const kb = window.PortfolioKB;
    const raw = String(jdText || '').trim();
    if (!raw || raw.length < 15) {
      return { error: 'Please paste a job description (at least a few requirements or technologies) to evaluate alignment.' };
    }

    const padded = ` ${raw.toLowerCase()} `;
    const matchedPortfolioSkills = kb.findSkillsInText(raw);

    const demonstrated = [];
    const related = [];
    const missing = [];

    matchedPortfolioSkills.forEach((sk) => {
      if (sk.projects.length > 0) {
        demonstrated.push({
          id: sk.id,
          label: sk.label,
          category: sk.category,
          evidenceType: 'Project Implementation',
          projects: sk.projects,
          note: `Implemented in ${sk.projects.map((p) => p.name).join(', ')}.`
        });
      } else if (sk.simulations?.length > 0 || sk.certNote) {
        const parts = [];
        if (sk.simulations?.length) parts.push(`Simulation: ${sk.simulations.map((s) => s.name).join(', ')}`);
        if (sk.certNote) parts.push(`Cert: ${sk.certNote}`);
        related.push({
          id: sk.id,
          label: sk.label,
          category: sk.category,
          evidenceType: sk.simulations?.length ? 'Job Simulation / Certification' : 'Certification / Profile',
          note: parts.join(' • ')
        });
      } else {
        related.push({
          id: sk.id,
          label: sk.label,
          category: sk.category,
          evidenceType: 'Profile Mention',
          note: 'Listed in resume/skills profile; no standalone project artifact linked yet.'
        });
      }
    });

    EXTERNAL_GAP_TERMS.forEach((term) => {
      const hit = term.aliases.some((alias) => {
        if (alias.startsWith(' ') && alias.endsWith(' ')) return padded.includes(alias);
        const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i').test(padded);
      });
      if (hit) {
        missing.push({
          label: term.label,
          note: 'Not currently demonstrated in verified portfolio projects or certifications.'
        });
      }
    });

    // Rank projects by number of matched demonstrated skills
    const projectScoreMap = new Map();
    demonstrated.forEach((sk) => {
      sk.projects.forEach((p) => {
        if (!projectScoreMap.has(p.id)) {
          const full = kb.getProjects().find((item) => item.id === p.id);
          projectScoreMap.set(p.id, { project: full, matchedSkills: [] });
        }
        projectScoreMap.get(p.id).matchedSkills.push(sk.label);
      });
    });

    const relevantProjects = Array.from(projectScoreMap.values()).sort(
      (a, b) => b.matchedSkills.length - a.matchedSkills.length
    );

    const totalDetected = demonstrated.length + related.length + missing.length;
    if (totalDetected === 0) {
      return {
        error: 'No specific technical skills or tools were recognized in that text. Try pasting the technical requirements or qualifications section of the JD.'
      };
    }

    const weightedScore = (demonstrated.length * 1.0 + related.length * 0.45) / totalDetected;
    let verdict = 'Limited Demonstrated Alignment';
    let verdictTone = 'low';
    let explanation = '';

    if (demonstrated.length >= 4 && weightedScore >= 0.6) {
      verdict = 'Strong Evidence of Alignment';
      verdictTone = 'strong';
      explanation = `${demonstrated.length} of ${totalDetected} extracted technical requirements have direct project implementation evidence (${relevantProjects.slice(0, 3).map((r) => r.project.name).join(', ')})${missing.length ? `, while ${missing.length} requirement(s) are not yet demonstrated.` : '.'}`;
    } else if (demonstrated.length >= 2 || weightedScore >= 0.35) {
      verdict = 'Partial Alignment';
      verdictTone = 'partial';
      explanation = `${demonstrated.length} requirement(s) are backed by implemented projects and ${related.length} have simulation/certification exposure, while ${missing.length} requirement(s) lack direct portfolio evidence.`;
    } else {
      verdict = 'Limited Demonstrated Alignment';
      verdictTone = 'low';
      explanation = `Only ${demonstrated.length} extracted requirement(s) map directly to Anil’s current projects; ${missing.length} requested technologies are outside his demonstrated stack.`;
    }

    return {
      totalDetected,
      verdict,
      verdictTone,
      explanation,
      demonstrated,
      related,
      missing,
      relevantProjects
    };
  };

  window.RecruiterEngine = {
    samples: SAMPLE_JDS,
    analyze: analyzeJobDescription
  };
})();
