/* Deterministic Portfolio AI Agent Engine (Zero external LLM APIs).
 * Combines intent classification, keyword/synonym matching, conversation context,
 * controlled response templates, and portfolio navigation/permission actions.
 */
(() => {
  class DeterministicPortfolioAgent {
    constructor() {
      this.state = {
        mode: 'general', // 'general' | 'recruiter'
        activeProjectId: null,
        lastIntent: null,
        turnCount: 0,
        shownFollowUps: new Set()
      };
    }

    setMode(mode) {
      this.state.mode = mode === 'recruiter' ? 'recruiter' : 'general';
    }

    getMode() {
      return this.state.mode;
    }

    normalize(text) {
      return String(text || '')
        .toLowerCase()
        .replace(/[^\w\s+.#/-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    isGibberishOrUnexpected(norm) {
      if (!norm || norm.length < 2) return 'empty';
      const letters = norm.replace(/[^a-z]/g, '');
      if (letters.length < 2) return 'unexpected';
      const words = norm.split(' ').filter(Boolean);
      if (words.length === 1 && letters.length > 14 && !/(javascript|typescript|postgresql|certifications|contributions)/.test(norm)) {
        return 'unexpected';
      }
      return null;
    }

    detectIntent(norm, matchedProject, matchedSkills) {
      const hasAny = (patterns) => patterns.some((p) => p.test(norm));

      if (hasAny([/\b(hi|hello|hey|greetings|good morning|good evening)\b/])) return 'greeting';
      if (hasAny([/\b(resume|cv|download resume|curriculum vitae)\b/])) return 'resume';
      if (hasAny([/\b(recruiter|evaluate|job description|jd|hire|worth interviewing|suitability|fit for)\b/])) {
        if (matchedSkills.length > 0) return 'skill_check';
        return 'recruiter_overview';
      }
      if (hasAny([/\b(limitation\w*|weakness\w*|missing|what doesn t|not know|gap|gaps)\b/])) return 'limitations';
      if (hasAny([/\b(github|git hub|source code|repo|repositor\w*)\b/]) && !matchedProject) return 'github';
      if (hasAny([/\b(linkedin|contact|email|reach|phone|hire him|connect)\b/])) return 'contact';
      if (hasAny([/\b(leetcode|coding profile|dsa|contest\w*|streak|problem solving)\b/])) return 'leetcode';
      if (hasAny([/\b(education|college|degree|b\.?tech|diploma|cgpa|gpa|gpcet|brindavan|school)\b/])) return 'education';
      if (hasAny([/\b(certif\w*|badge\w*|sap|aws|oracle|oci|microsoft|salesforce|google cloud|forage|simulation\w*|hackathon|aegispoint)\b/])) return 'credentials';
      if (hasAny([/\b(similar|another project|compare|other projects like|alternative\w*)\b/])) return 'similar_project';
      if (hasAny([/\b(contribut\w*|what did he build|built by him|his role|ownership|personally)\b/])) return 'contributions';
      if (hasAny([/\b(architect\w*|system design|diagram\w*|how does .* work|how it works|pipeline|workflow)\b/])) return 'architecture';
      if (hasAny([/\b(challeng\w*|difficult\w*|problem solved|tradeoff\w*|trade-off\w*)\b/])) return 'challenges';
      if (hasAny([/\b(tech|stack|technolog\w*|framework\w*|librar\w*|tools used)\b/]) && (matchedProject || this.state.activeProjectId)) {
        return 'project_tech';
      }
      if (hasAny([/\b(take me|go to|open|navigate|scroll|show me|back to)\b/])) {
        if (matchedProject) return 'open_project';
        if (hasAny([/\b(home|top|intro|introduction|start)\b/])) return 'nav_home';
        if (hasAny([/\b(skill\w*|stack|what he works with|tech|technolog\w*)\b/])) return 'nav_skills';
        if (hasAny([/\b(education|experience|college|timeline)\b/])) return 'education';
        if (hasAny([/\b(pow|proof of work|case stud\w*)\b/])) return 'nav_pow';
        if (hasAny([/\b(backend|server|api\w*)\b/])) return 'filter_backend';
        if (hasAny([/\b(ai|llm\w*|rag|machine learning|ml)\b/])) return 'filter_ai';
        if (hasAny([/\b(project\w*|strongest|best|work)\b/])) return 'project_list';
      }
      if (matchedProject) return 'project_detail';
      if (matchedSkills.length > 0) return 'skill_check';
      if (hasAny([/\b(who is|tell me about anil|about him|introduce|summary|what kind of developer|profile)\b/])) return 'about';
      if (hasAny([/\b(skill\w*|stack|technolog\w*|language\w*|know)\b/])) return 'skills_overview';
      if (hasAny([/\b(project\w*|built|portfolio)\b/])) return 'project_list';
      if (hasAny([/\b(help|what can you do|commands|options)\b/])) return 'help';

      return 'fallback';
    }

    buildFollowUps(candidates) {
      const fresh = candidates.filter((c) => !this.state.shownFollowUps.has(c.prompt));
      const picked = (fresh.length >= 2 ? fresh : candidates).slice(0, 3);
      picked.forEach((p) => this.state.shownFollowUps.add(p.prompt));
      return picked;
    }

    processQuery(rawText) {
      const kb = window.PortfolioKB;
      const norm = this.normalize(rawText);
      const anomaly = this.isGibberishOrUnexpected(norm);

      if (anomaly === 'empty') {
        return {
          outcomeState: 'unclear',
          text: 'Could you share a little more about what you want to explore? You can ask about Anil’s projects (like ShortLoom, Niro, or PayLoop), his tech stack, or ask me to open a section.',
          actions: [],
          suggestions: [
            { label: 'About Anil', prompt: 'Tell me about Anil' },
            { label: 'Strongest Projects', prompt: 'Show me his strongest projects' },
            { label: 'Python & Backend', prompt: 'Does he have Python and backend experience?' }
          ]
        };
      }

      if (anomaly === 'unexpected') {
        return {
          outcomeState: 'unexpected',
          text: 'That input looks a bit unusual, so I want to be sure I understand correctly! Are you looking to inspect Anil’s projects, check a technical skill, or open the Recruiter View?',
          actions: [],
          suggestions: [
            { label: 'Explore Projects', prompt: 'Which projects has he built?' },
            { label: 'Open Recruiter View', prompt: 'Open Recruiter View' }
          ]
        };
      }

      const matchedProject = kb.findProjectByQuery(norm);
      const matchedSkills = kb.findSkillsInText(norm);
      const intent = this.detectIntent(norm, matchedProject, matchedSkills);

      if (matchedProject) {
        this.state.activeProjectId = matchedProject.id;
      }
      const contextProject =
        matchedProject ||
        (this.state.activeProjectId ? kb.getProjects().find((p) => p.id === this.state.activeProjectId) : null);

      this.state.lastIntent = intent;
      this.state.turnCount += 1;

      const isRecruiter = this.state.mode === 'recruiter';
      const p = kb.profile;

      switch (intent) {
        case 'greeting':
          return {
            outcomeState: 'success',
            text: isRecruiter
              ? `Hello! I’m CAK’s portfolio assistant in Recruiter Mode. I can walk you through ${p.shortName}’s verified projects, map a job description against his evidence, or grab his resume. What role are you hiring for?`
              : `Hi there! I’m CAK, ${p.shortName}’s interactive portfolio guide. Ask me about his engineering projects, tech stack, education, or ask me to jump straight to any section.`,
            actions: [],
            suggestions: this.buildFollowUps([
              { label: 'Evaluate a Role / JD', prompt: 'Open Recruiter View' },
              { label: 'Strongest Projects', prompt: 'Show me his strongest projects' },
              { label: 'Download Resume', prompt: 'Can I download his resume?' }
            ])
          };

        case 'about':
          return {
            outcomeState: 'found',
            text: `${p.name} is a ${p.degree} undergraduate at ${p.college} (${p.graduation}, CGPA ${p.cgpa}). He builds full-stack web apps, deterministic backend systems, and practical AI integrations using Python, FastAPI, Flask, React, TypeScript, PostgreSQL, and Redis. ${isRecruiter ? 'He is targeting entry-level Software Engineer, Backend, and AI Systems roles.' : ''}`,
            actions: [
              { type: 'navigate', target: '#what-i-do', label: 'View Profile Section' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Explore Best Projects', prompt: 'Show me his strongest projects' },
              { label: 'Check Tech Skills', prompt: 'What are his strongest technical skills?' },
              { label: 'Open Proof of Work', prompt: 'Open Proof of Work' }
            ])
          };

        case 'education':
          return {
            outcomeState: 'found',
            text: `${p.shortName} is pursuing his ${p.degree} at ${p.college} (${p.graduation}, CGPA ${p.cgpa}). Prior to that, he completed a ${p.diploma}, and his ${p.school}. Let me scroll you to his Education Journey.`,
            actions: [
              { type: 'navigate', target: '#experience', label: 'Go to Education' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Certifications & Badges', prompt: 'Show me his certifications' },
              { label: 'LeetCode Progress', prompt: 'How is his LeetCode profile?' }
            ])
          };

        case 'credentials':
          return {
            outcomeState: 'found',
            text: `${p.shortName} holds industry certifications including SAP Certified Back-End Developer (ABAP Cloud), OCI AI Foundations Associate, AWS Technical & Cloud Practitioner Essentials, Microsoft Python Certification, Salesforce Agentblazer Champion '26, and 5 Google Cloud Skill Badges—plus Forage simulations with JPMorganChase, Wells Fargo, EA, and Deloitte, and Cognizant Technoverse Round 2 (AegisPoint).`,
            actions: [
              { type: 'navigate', target: '#credentials', label: 'View Credentials' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Inspect PayLoop', prompt: 'Tell me about PayLoop' },
              { label: 'Inspect ShortLoom', prompt: 'Tell me about ShortLoom' }
            ])
          };

        case 'leetcode':
          return {
            outcomeState: 'found',
            text: `${p.shortName} tracks daily algorithmic practice on LeetCode (@CAnilkumar), with live-synced metrics on this page (87–95 solved across Easy/Medium/Hard, 61–62 active days, 7-day max streak, and a 1,388 contest rating across 3 rated contests). Let me take you to the live LeetCode section.`,
            actions: [
              { type: 'navigate', target: '#leetcode', label: 'Go to LeetCode Live' },
              { type: 'external', url: p.leetcode, label: 'Open LeetCode Profile ↗' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'See Backend Projects', prompt: 'Show me the backend projects' },
              { label: 'Download Resume', prompt: 'Can I download his resume?' }
            ])
          };

        case 'resume':
          return {
            outcomeState: 'waiting_permission',
            permissionRequest: {
              kind: 'download',
              title: 'Download Resume PDF',
              description: `Ready to download ${p.resumeFilename} from this portfolio?`,
              url: p.resumePath,
              filename: p.resumeFilename
            },
            text: `I have ${p.shortName}’s latest SDE resume ready (${p.resumeFilename}). Please confirm below if you’d like me to start the PDF download.`,
            actions: [],
            suggestions: this.buildFollowUps([
              { label: 'Open Recruiter View', prompt: 'Open Recruiter View' },
              { label: 'Contact Anil', prompt: 'How can I contact him?' }
            ])
          };

        case 'github':
          return {
            outcomeState: 'found',
            text: `You can inspect ${p.shortName}’s public repositories on GitHub at ${p.github}, or open any of his 7 documented engineering case studies right inside Proof of Work.`,
            actions: [
              { type: 'external', url: p.github, label: 'Open GitHub ↗' },
              { type: 'navigate', target: '#pow', label: 'Open Proof of Work' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Inspect RateGuard', prompt: 'Tell me about API RateGuard' },
              { label: 'Inspect PayLoop', prompt: 'Tell me about PayLoop' }
            ])
          };

        case 'contact':
          return {
            outcomeState: 'found',
            text: `You can reach ${p.shortName} directly at ${p.email} (${p.phone}), connect on LinkedIn, or use the recruiter-friendly form in the Contact section. I’m taking you there now.`,
            actions: [
              { type: 'navigate', target: '#contact', label: 'Go to Contact Section' },
              { type: 'external', url: p.linkedin, label: 'LinkedIn ↗' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Download Resume', prompt: 'Can I download his resume?' },
              { label: 'Evaluate Job Fit', prompt: 'Open Recruiter View' }
            ])
          };

        case 'recruiter_overview':
          return {
            outcomeState: 'navigating',
            text: `Opening the Recruiter Intelligence View! There you can scan ${p.shortName}’s target roles, verified Skill → Project evidence links, and paste any Job Description for a deterministic gap & alignment analysis.`,
            actions: [
              { type: 'navigate', target: '#recruiter', label: 'Open Recruiter View' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Check Python Fit', prompt: 'Does he have Python experience?' },
              { label: 'What are his limitations?', prompt: 'What are his limitations?' }
            ])
          };

        case 'limitations':
          return {
            outcomeState: 'apologizing',
            text: `In the spirit of transparent engineering evidence: ${p.shortName} is an undergraduate (Class of 2027) whose experience comes from self-built projects, Forage simulations, and hackathons rather than full-time enterprise tenure. Also, specific features marked [VERIFY] in project notes—such as JOURNI’s planned Gemini layer, large-scale destination coverage beyond 18 Goa rows, and live production deployment benchmarks—are not claimed as production-shipped without verification.`,
            actions: [
              { type: 'navigate', target: '#recruiter', label: 'Run JD Analyzer' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Strongest Verified Work', prompt: 'Show me his strongest projects' },
              { label: 'Check Backend Evidence', prompt: 'Show me the backend projects' }
            ])
          };

        case 'project_list':
          return {
            outcomeState: 'navigating',
            text: `${p.shortName} has 7 documented engineering projects in Proof of Work—including ShortLoom.ai (video + CV + LLM pipeline), PayLoop (deterministic payment recovery), API RateGuard (FastAPI + Redis Lua), Niro.ai (Electron interview copilot), JOURNI.ai (deterministic trip planner), OpticGlide (speech-to-visual), and SpotifyCares AI (hybrid RAG + safety gate). Let me highlight them in Engineered Systems.`,
            actions: [
              { type: 'navigate', target: '#projects', highlight: '.project-card', label: 'View All Projects' },
              { type: 'navigate', target: '#pow', label: 'Open Full POW Case Studies' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Tell me about ShortLoom', prompt: 'Tell me about ShortLoom' },
              { label: 'Tell me about PayLoop', prompt: 'Tell me about PayLoop' },
              { label: 'Backend Projects', prompt: 'Show me the backend projects' }
            ])
          };

        case 'filter_backend':
          return {
            outcomeState: 'navigating',
            text: `For backend engineering, ${p.shortName}’s strongest evidence is **API RateGuard** (FastAPI, atomic Redis 7 Lua counters, PostgreSQL + Alembic), **PayLoop** (HMAC webhooks, idempotent SQLite, Agent V2 + MerchantPolicy), **JOURNI.ai** (7-stage deterministic planner), and **ShortLoom.ai** (async Flask job workers). Let me highlight his backend cards.`,
            actions: [
              { type: 'navigate', target: '#projects', highlight: '.project-card', label: 'Highlight Projects' },
              { type: 'navigate', target: '#pow/rateguard', label: 'Open API RateGuard POW' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Inspect PayLoop', prompt: 'Open PayLoop in POW' },
              { label: 'Inspect RateGuard Tech', prompt: 'What technologies did RateGuard use?' }
            ])
          };

        case 'filter_ai':
          return {
            outcomeState: 'navigating',
            text: `On the AI systems side, ${p.shortName} built **ShortLoom.ai** (OpenCV + Vosk + Depth Anything V2 + LLM metadata), **Niro.ai** (Electron multi-LLM copilot + Knowledge Pocket), **SpotifyCares AI** (TF-IDF + MiniLM RAG + 4-phase safety gate), and **OpticGlide** (speech-to-visual JSON templates). Let me open the projects section.`,
            actions: [
              { type: 'navigate', target: '#projects', highlight: '.project-card', label: 'Highlight AI Projects' },
              { type: 'navigate', target: '#pow/niro', label: 'Open Niro.ai POW' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Inspect SpotifyCares AI', prompt: 'Tell me about SpotifyCares AI' },
              { label: 'Inspect ShortLoom', prompt: 'Tell me about ShortLoom' }
            ])
          };

        case 'open_project':
        case 'project_detail': {
          const proj = contextProject;
          if (!proj) {
            return {
              outcomeState: 'unclear',
              text: 'Which project would you like me to open? You can pick ShortLoom.ai, Niro.ai, JOURNI.ai, PayLoop, API RateGuard, OpticGlide, or SpotifyCares AI.',
              actions: [],
              suggestions: [
                { label: 'ShortLoom.ai', prompt: 'Tell me about ShortLoom' },
                { label: 'Niro.ai', prompt: 'Open Niro project' },
                { label: 'PayLoop', prompt: 'Tell me about PayLoop' }
              ]
            };
          }
          return {
            outcomeState: 'found',
            text: `**${proj.name}** (${proj.shortDesc}): ${proj.tagline} Opening its full Proof of Work case study gives you its architecture diagram, execution flow, and ${p.shortName}’s exact contributions.`,
            actions: [
              { type: 'navigate', target: `#pow/${proj.id}`, label: `Open ${proj.name} Case Study` },
              { type: 'external', url: proj.githubUrl, label: 'GitHub Repo ↗' }
            ],
            suggestions: this.buildFollowUps([
              { label: `Tech used in ${proj.name}`, prompt: `What technologies did he use in ${proj.name}?` },
              { label: `What he built in ${proj.name}`, prompt: `What did he personally build in ${proj.name}?` },
              { label: 'Similar projects', prompt: 'Does he have another similar project?' }
            ])
          };
        }

        case 'project_tech': {
          const proj = contextProject;
          const techSummary = proj.techStack.slice(0, 8).map((t) => `${t.name} (${t.role})`).join('; ');
          return {
            outcomeState: 'found',
            text: `In **${proj.name}**, ${p.shortName} used: ${techSummary}.`,
            actions: [
              { type: 'navigate', target: `#pow/${proj.id}`, label: `Inspect ${proj.name} Stack` }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Architecture Explained', prompt: `How does ${proj.name} work?` },
              { label: 'His Contributions', prompt: `What did he personally build in ${proj.name}?` },
              { label: 'Similar Project', prompt: 'Does he have another similar project?' }
            ])
          };
        }

        case 'architecture': {
          if (!contextProject) {
            return {
              outcomeState: 'unclear',
              text: 'Which project’s architecture would you like me to break down? Mention ShortLoom, Niro, JOURNI, PayLoop, RateGuard, OpticGlide, or SpotifyCares.',
              actions: [],
              suggestions: [
                { label: 'How Niro works', prompt: 'How does Niro work?' },
                { label: 'How PayLoop works', prompt: 'How does PayLoop work?' }
              ]
            };
          }
          const nodes = contextProject.architecture.nodes.map((n, i) => `${i + 1}. ${n.label} — ${n.responsibility}`).join(' ');
          return {
            outcomeState: 'found',
            text: `**${contextProject.name} Architecture:** ${nodes}`,
            actions: [
              { type: 'navigate', target: `#pow/${contextProject.id}`, label: `Open Interactive Diagram` }
            ],
            suggestions: this.buildFollowUps([
              { label: 'My Contributions', prompt: `What did he build in ${contextProject.name}?` },
              { label: 'Engineering Challenges', prompt: `What challenges did he face in ${contextProject.name}?` }
            ])
          };
        }

        case 'contributions': {
          if (!contextProject) {
            return {
              outcomeState: 'found',
              text: `Across his projects, ${p.shortName} personally designed and built REST APIs, database persistence, deterministic scheduling/safety pipelines, Electron desktop IPC layers, and React/TypeScript frontends. Pick any project to inspect his exact module-level ownership.`,
              actions: [{ type: 'navigate', target: '#pow', label: 'Open Proof of Work' }],
              suggestions: [
                { label: 'ShortLoom Contributions', prompt: 'What did he build in ShortLoom?' },
                { label: 'PayLoop Contributions', prompt: 'What did he build in PayLoop?' }
              ]
            };
          }
          const items = contextProject.contributions.builtByMe.map((c) => `• ${c.area}: ${c.detail}`).join('\n');
          return {
            outcomeState: 'found',
            text: `**What ${p.shortName} built in ${contextProject.name}:**\n${items}`,
            actions: [
              { type: 'navigate', target: `#pow/${contextProject.id}`, label: 'See Full Contribution Breakdown' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Engineering Challenges', prompt: `What challenges did he face in ${contextProject.name}?` },
              { label: 'Similar Project', prompt: 'Does he have another similar project?' }
            ])
          };
        }

        case 'challenges': {
          if (!contextProject) {
            return {
              outcomeState: 'unclear',
              text: 'Tell me which project you’re curious about (for example ShortLoom, PayLoop, RateGuard, or Niro), and I’ll walk through the real engineering challenges he solved there.',
              actions: [],
              suggestions: [
                { label: 'ShortLoom Challenges', prompt: 'What challenges did he face in ShortLoom?' },
                { label: 'PayLoop Challenges', prompt: 'What challenges did he face in PayLoop?' }
              ]
            };
          }
          const topTwo = contextProject.challenges.slice(0, 2).map((c) => `• ${c.title}: ${c.decision}`).join('\n');
          return {
            outcomeState: 'found',
            text: `**Key Engineering Challenges in ${contextProject.name}:**\n${topTwo}`,
            actions: [
              { type: 'navigate', target: `#pow/${contextProject.id}`, label: 'Inspect All Challenges' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'See Results in Action', prompt: `Open ${contextProject.name}` },
              { label: 'Evaluate Job Fit', prompt: 'Open Recruiter View' }
            ])
          };
        }

        case 'similar_project': {
          const all = kb.getProjects();
          const current = contextProject || all[0];
          const currentTags = new Set(current.techStack.map((t) => t.name.toLowerCase()));
          const others = all
            .filter((item) => item.id !== current.id)
            .map((item) => ({
              project: item,
              overlap: item.techStack.filter((t) => currentTags.has(t.name.toLowerCase())).length
            }))
            .sort((a, b) => b.overlap - a.overlap)
            .slice(0, 2);

          const summary = others
            .map(({ project }) => `**${project.name}** (${project.shortDesc}) — ${project.tagline}`)
            .join('\n');

          return {
            outcomeState: 'found',
            text: `Related to **${current.name}**, you can also explore:\n${summary}`,
            actions: others.map(({ project }) => ({
              type: 'navigate',
              target: `#pow/${project.id}`,
              label: `Open ${project.name}`
            })),
            suggestions: this.buildFollowUps([
              { label: 'Open Recruiter View', prompt: 'Open Recruiter View' },
              { label: 'Download Resume', prompt: 'Can I download his resume?' }
            ])
          };
        }

        case 'skill_check': {
          const primary = matchedSkills[0];
          const lines = matchedSkills.slice(0, 3).map((sk) => {
            if (sk.projects.length > 0) {
              const projNames = sk.projects.map((pr) => pr.name).join(', ');
              return `• **${sk.label}** is demonstrated in ${sk.projects.length} project(s): ${projNames}.`;
            }
            if (sk.simulations?.length > 0) {
              return `• **${sk.label}** has simulation practice (${sk.simulations.map((s) => s.name).join(', ')}), though no standalone repo in POW yet.`;
            }
            return `• **${sk.label}** appears in ${p.shortName}’s profile/certifications${sk.certNote ? ` (${sk.certNote})` : ''}.`;
          });

          const firstProj = primary.projects[0];
          const actions = firstProj
            ? [
                { type: 'navigate', target: `#pow/${firstProj.id}`, label: `Inspect ${firstProj.name}` },
                { type: 'navigate', target: '#philosophy', label: 'View Tech Skills' }
              ]
            : [{ type: 'navigate', target: '#recruiter', label: 'Open JD Analyzer' }];

          return {
            outcomeState: 'found',
            text: `Based on verified portfolio evidence:\n${lines.join('\n')}`,
            actions,
            suggestions: this.buildFollowUps([
              { label: 'Analyze Full Job Description', prompt: 'Open Recruiter View' },
              { label: 'Check Backend Projects', prompt: 'Show me the backend projects' }
            ])
          };
        }

        case 'skills_overview':
          return {
            outcomeState: 'navigating',
            text: `${p.shortName}’s core stack centers on **Python, JavaScript, TypeScript, C++, and SQL**, with backend frameworks **FastAPI & Flask**, **React** on the frontend, **PostgreSQL, SQLite & Redis**, **Docker & GitHub Actions**, and applied **RAG, Embeddings, OpenCV & Speech** integrations. Taking you to Section 03.`,
            actions: [
              { type: 'navigate', target: '#philosophy', label: 'View Skills Ecosystem' },
              { type: 'navigate', target: '#recruiter', label: 'Map Skills in Recruiter View' }
            ],
            suggestions: this.buildFollowUps([
              { label: 'Python Evidence', prompt: 'Does he have Python experience?' },
              { label: 'React Evidence', prompt: 'Does he know React?' }
            ])
          };

        case 'nav_home':
          return {
            outcomeState: 'navigating',
            text: 'Taking you back to the top of the Home page.',
            actions: [{ type: 'navigate', target: '#home', label: 'Go to Home' }],
            suggestions: []
          };

        case 'nav_skills':
          return {
            outcomeState: 'navigating',
            text: 'Jumping straight to Section 03 — What I Work With.',
            actions: [{ type: 'navigate', target: '#philosophy', label: 'Go to Skills' }],
            suggestions: []
          };

        case 'nav_pow':
          return {
            outcomeState: 'navigating',
            text: 'Opening the dedicated Proof of Work (POW) case studies view.',
            actions: [{ type: 'navigate', target: '#pow', label: 'Open POW' }],
            suggestions: []
          };

        case 'help':
          return {
            outcomeState: 'success',
            text: 'You can ask me about Anil’s background, projects (ShortLoom, Niro, JOURNI, PayLoop, RateGuard, OpticGlide, SpotifyCares), specific technologies, his resume, or give navigation commands like "Open Niro" or "Open Recruiter View".',
            actions: [],
            suggestions: [
              { label: 'Tell me about Anil', prompt: 'Tell me about Anil' },
              { label: 'Open Recruiter View', prompt: 'Open Recruiter View' },
              { label: 'Download Resume', prompt: 'Can I download his resume?' }
            ]
          };

        default:
          return {
            outcomeState: 'apologizing',
            text: `I don’t have verified information about that yet. However, I can show you ${p.shortName}’s documented projects, technical skills, or open the Recruiter Evaluation View.`,
            actions: [
              { type: 'navigate', target: '#projects', label: 'Explore Projects' },
              { type: 'navigate', target: '#recruiter', label: 'Open Recruiter View' }
            ],
            suggestions: [
              { label: 'What projects has he built?', prompt: 'Which projects has he built?' },
              { label: 'Strongest Technical Skills', prompt: 'What are his strongest technical skills?' }
            ]
          };
      }
    }
  }

  window.CAKAgentEngine = new DeterministicPortfolioAgent();
})();
