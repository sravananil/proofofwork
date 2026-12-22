/* Centralized Proof of Work (POW) case-study dataset.
 * Grounded strictly in verified repository inspection and portfolio_projects_knowledge_base.md.
 */
window.POW_PROJECTS = [
  {
    id: 'shortloom',
    number: '01',
    name: 'ShortLoom.ai',
    shortDesc: 'AI Short-Form Video Platform',
    category: 'Full-Stack • Computer Vision • Video Processing',
    icon: 'film',
    tagline: 'Turn long-form videos and YouTube links into publish-ready vertical shorts with vision scoring, offline captions, studio editing, and AI metadata.',
    overview: 'ShortLoom.ai ingests uploaded videos or YouTube URLs, runs an asynchronous Python/Flask processing pipeline to score faces, motion, and scene cuts, generates word-timed captions and vertical reframes, and opens clips in a browser multi-track studio editor.',
    tags: ['Full-Stack', 'Computer Vision', 'Video Processing', 'AI Metadata'],
    githubUrl: 'https://github.com/sravananil/shortloom',
    liveUrl: null,
    heroPreview: {
      badge: 'STUDIO + 3D B-ROLL',
      title: 'ShortLoom Creator & 3D Studio',
      subtitle: 'Thumbnail Studio, Depth-Anything-V2 B-Roll & Multi-Track Pipeline',
      highlights: [
        '500 MB upload & yt-dlp YouTube ingestion',
        'Up to 5 peak-scored clips (15–55s) with 9:16 / 16:9 / 1:1 reframe',
        'Offline Vosk SRT/VTT captions + Gemini/Mistral metadata'
      ],
      mediaType: 'image',
      mediaSrc: 'assets/proof_of_work_images/shortloom-ai/Screenshot 2026-12-17 173804.png'
    },
    problem: {
      before: [
        'Creators manually scrub 20–60 minute recordings to hunt for engaging moments.',
        'Switching between separate tools for downloading, clipping, captioning, reframing, and writing titles/hashtags breaks momentum.',
        'Fixed-interval slicing cuts mid-sentence and misses speaker faces or two-person podcast framing.',
        'Writing platform-specific SEO titles, hooks, and hashtags manually for YouTube Shorts, Reels, and TikTok is slow.'
      ],
      after: [
        'One integrated pipeline accepts local uploads or YouTube links and isolates up to 5 high-energy highlight clips automatically.',
        'Combines OpenCV face/optical-flow scoring, PySceneDetect cuts, and Vosk speech pauses before rendering.',
        'Reframes clips into 9:16, 16:9, or 1:1 with burned-in captions and opens them in a multi-track browser Studio editor.',
        'Synthesizes structured JSON titles, hooks, descriptions, and hashtags with local keyword fallback.'
      ]
    },
    techStack: [
      { name: 'React 19', icon: 'react', role: 'Builds the interactive upload, clip preview, and Studio editor UI.' },
      { name: 'TypeScript', icon: 'ts', role: 'Adds strict typing to clip state, API payloads, and editor controls.' },
      { name: 'Vite', icon: 'vite', role: 'Serves and bundles the frontend application with fast HMR.' },
      { name: 'Tailwind CSS', icon: 'tailwind', role: 'Styles responsive panels, timeline tracks, and creator modals.' },
      { name: 'Python', icon: 'python', role: 'Powers video analysis, speech processing, and rendering pipelines.' },
      { name: 'Flask', icon: 'flask', role: 'Exposes JWT-protected REST endpoints and coordinates async jobs.' },
      { name: 'SQLite', icon: 'sqlite', role: 'Persists user accounts, job metadata, and project state.' },
      { name: 'OpenCV', icon: 'opencv', role: 'Scores frames via Haar Cascade face detection and PyrLK optical flow.' },
      { name: 'PySceneDetect', icon: 'scene', role: 'Detects visual scene boundaries to avoid awkward mid-cut splits.' },
      { name: 'Vosk', icon: 'audio', role: 'Extracts offline speech transcripts and word-level caption timestamps.' },
      { name: 'PyTorch + Depth Anything V2', icon: 'pytorch', role: 'Supports monocular depth estimation for 3D parallax B-roll.' },
      { name: 'FFmpeg & MoviePy', icon: 'video', role: 'Trims, crops, watermarks, burns captions, and encodes MP4 outputs.' },
      { name: 'Three.js', icon: 'cube', role: 'Renders interactive 3D parallax B-roll previews in the browser.' },
      { name: 'Gemini / Mistral', icon: 'ai', role: 'Generates platform-tailored titles, hooks, descriptions, and hashtags.' },
      { name: 'yt-dlp', icon: 'download', role: 'Imports source videos from supported YouTube URLs.' },
      { name: 'Apify', icon: 'search', role: 'Explored for external trend scraping to inform metadata prompts.' }
    ],
    architecture: {
      nodes: [
        {
          id: 'ui',
          label: 'Browser UI (React + Vite)',
          icon: 'monitor',
          layer: 'Frontend',
          responsibility: 'Collects video uploads or YouTube URLs, polls background job status, and hosts the multi-track ClipEditorWindow.',
          input: 'User video file / URL, aspect ratio, platform target, and timeline edits.',
          processing: 'Validates inputs, manages JWT auth headers, polls job endpoints, and syncs editor state.',
          output: 'REST API requests, playback previews, and final export commands.',
          communicatesWith: 'Flask REST API (JWT / REST)'
        },
        {
          id: 'api',
          label: 'Flask REST API (JWT / REST)',
          icon: 'server',
          layer: 'Backend Gateway',
          responsibility: 'Authenticates users, validates media uploads (up to 500 MB), creates background jobs, and serves clip/SRT assets.',
          input: 'Multipart video uploads, YouTube URLs, auth credentials, and export parameters.',
          processing: 'Verifies HS256 JWT tokens, sanitizes filenames, dispatches async processing, and exposes polling endpoints.',
          output: 'Job IDs, progress updates, clip URLs, and AI metadata JSON.',
          communicatesWith: 'Browser UI, Async Job Worker, SQLite + Asset Store'
        },
        {
          id: 'worker',
          label: 'Async Job Worker',
          icon: 'cog',
          layer: 'Orchestration',
          responsibility: 'Decouples multi-minute video analysis and encoding from HTTP request timeouts.',
          input: 'Queued video job payload (file path, target aspect ratio, platform).',
          processing: 'Coordinates sequential CV analysis, ASR captioning, clip extraction, and scheduled 24h file cleanup.',
          output: 'Rendered MP4 clips, .srt/.vtt captions, and metadata records.',
          communicatesWith: 'Flask REST API, Processing Engines, SQLite + Asset Store'
        },
        {
          id: 'engines',
          label: 'Processing Engines',
          icon: 'cpu',
          layer: 'Media & AI Pipeline',
          subItems: ['OpenCV', 'PySceneDetect', 'Vosk', 'Depth Anything V2', 'FFmpeg'],
          responsibility: 'Scores visual engagement, detects scenes, transcribes speech offline, and renders cropped/captioned clips.',
          input: 'Source video frames and extracted 16kHz WAV audio track.',
          processing: '5 FPS CV + optical-flow scoring, find_peaks segmentation, Vosk word alignment, FFmpeg/MoviePy rendering, and LLM metadata.',
          output: 'Top 5 scored clip files, word-timed subtitles, and structured JSON metadata.',
          communicatesWith: 'Async Job Worker, SQLite + Asset Store'
        },
        {
          id: 'store',
          label: 'SQLite + Asset Store',
          icon: 'database',
          layer: 'Persistence',
          responsibility: 'Stores user credentials, job status, and project JSON alongside rendered MP4/SRT files on disk.',
          input: 'User rows, job state updates, project manifests, and media files.',
          processing: 'Commits structured records to SQLite and manages upload/static clip directories with automated cleanup.',
          output: 'Persisted user auth, job history, and static clip/caption streams.',
          communicatesWith: 'Flask REST API, Async Job Worker'
        }
      ]
    },
    executionFlow: [
      {
        step: '01',
        title: 'Upload Video or Paste YouTube URL',
        summary: 'User submits an MP4/MOV file (up to 500 MB) or YouTube link with platform & aspect settings.',
        tech: 'React + yt-dlp',
        detail: 'Frontend sends an authenticated POST request with JWT Bearer token; Flask validates file extensions or regex-checks YouTube URLs before staging media.'
      },
      {
        step: '02',
        title: 'Create Async Job & Poll Status',
        summary: 'Backend issues a job ID immediately so the browser tracks progress without HTTP timeouts.',
        tech: 'Flask + Threading',
        detail: 'Background worker starts processing while the React UI polls status endpoints for stage progress.'
      },
      {
        step: '03',
        title: 'Score Frames, Scenes & Speech',
        summary: 'VideoAnalyzer samples at 5 FPS, combining face detection, optical flow, and scene boundaries.',
        tech: 'OpenCV + PySceneDetect',
        detail: 'Calculates Laplacian sharpness, Haar Cascade face counts, and PyrLK motion vectors, smoothed before scipy.signal.find_peaks selects non-overlapping peaks.'
      },
      {
        step: '04',
        title: 'Extract Clips, Reframe & Caption',
        summary: 'Slices up to 5 highlight clips (15–55s), crops to 9:16 / 16:9 / 1:1, and generates offline subtitles.',
        tech: 'MoviePy + Vosk + FFmpeg',
        detail: 'Applies aspect-ratio center/face framing, overlays watermark, extracts audio, and runs Vosk KaldiRecognizer with word timestamps for .srt/.vtt captions.'
      },
      {
        step: '05',
        title: 'Synthesize Platform Metadata',
        summary: 'Produces SEO titles, descriptions, and hashtags tailored to YouTube, TikTok, or Instagram.',
        tech: 'Gemini / Mistral + Fallback',
        detail: 'Prompts LLM for strict JSON output with regex extraction and falls back to local keyword-frequency generation if no API key or invalid JSON occurs.'
      },
      {
        step: '06',
        title: 'Edit in Studio & Export MP4',
        summary: 'Creator refines cuts, captions, or 3D parallax B-roll in the multi-track editor and downloads MP4.',
        tech: 'ClipEditorWindow + Three.js',
        detail: 'Supports timeline edits, undo/redo, and final video export ready for short-form publishing.'
      }
    ],
    contributions: {
      summary: 'Designed and implemented the end-to-end architecture connecting the React/TypeScript frontend, Flask REST API, computer-vision highlight scorer, caption pipeline, and metadata fallback logic.',
      builtByMe: [
        {
          area: 'Full-Stack Workflow & Auth',
          detail: 'Implemented Flask REST routes (/upload, /youtube-upload, /register, /login, /refresh-token), HS256 JWT token verification, and React/TypeScript upload & clip studio views.'
        },
        {
          area: 'Vision & Peak-Selection Pipeline',
          detail: 'Built VideoAnalyzer in server.py sampling frames at 5 FPS using Haar face detection, Laplacian sharpness, PyrLK optical flow, moving-average smoothing, and peak selection.'
        },
        {
          area: 'Media Cropping, Watermarking & Captions',
          detail: 'Integrated MoviePy subclipping, 9:16 / 16:9 / 1:1 aspect cropping, watermark compositing, audio extraction, and Vosk word-level SRT generation.'
        },
        {
          area: 'Resilient AI Metadata Synthesis',
          detail: 'Created platform-specific prompt templates, regex-based JSON parsing, and deterministic keyword-frequency fallback so metadata generation never crashes the pipeline.'
        },
        {
          area: 'Persistence & Disk Hygiene',
          detail: 'Set up SQLite user storage and a daemon cleanup thread purging temporary uploaded and generated clips older than 24 hours.'
        }
      ],
      externalUsed: [
        'OpenCV, PySceneDetect, MoviePy, FFmpeg, and yt-dlp for low-level vision, scene cuts, and media encoding.',
        'Vosk, Whisper, PyTorch / Depth Anything V2, and Gemini / Mistral / Hugging Face Inference API for speech, depth, and text generation.'
      ],
      verificationNote: 'Confirmed directly from sravananil/shortloom and shortloom-AI- repositories; exact per-module ownership on advanced Studio 3D parallax / Apify branches should be verified against final commits.'
    },
    challenges: [
      {
        title: 'Long-Running Video Requests',
        whyDifficult: 'Downloading, analyzing, and encoding multi-hundred-MB videos far exceeds standard HTTP request timeouts.',
        approach: 'Decoupled request acceptance from media execution with job identifiers and polling.',
        decision: 'Returned immediate job IDs from Flask while running CV, ASR, and rendering asynchronously in background workers.'
      },
      {
        title: 'Aligning Captions with Clip Cuts',
        whyDifficult: 'Subtitles generated on the full video drift out of sync once clips are trimmed and reframed.',
        approach: 'Extract audio directly from each cropped/rendered clip before running word-level alignment.',
        decision: 'Run Vosk KaldiRecognizer per extracted clip WAV so .srt timestamps stay locked to frame 0.'
      },
      {
        title: 'Unpredictable LLM JSON Outputs',
        whyDifficult: 'Open-weight and hosted LLMs occasionally wrap JSON in markdown or prose, breaking frontend parsing.',
        approach: 'Never trust raw text directly or halt clip delivery when an external API fails.',
        decision: 'Applied regex JSON extraction with automatic fallback to local keyword-frequency titles and hashtags.'
      },
      {
        title: 'Disk Exhaustion from Large Media',
        whyDifficult: '500 MB uploads, intermediate cropped files, and extracted WAV tracks quickly fill local storage.',
        approach: 'Clean intermediate files immediately per clip and sweep stale artifacts periodically.',
        decision: 'Removed source/WAV intermediates right after rendering and added an hourly 24-hour TTL cleanup daemon.'
      }
    ],
    outcomes: {
      bullets: [
        'End-to-end long-form & YouTube-to-Short pipeline (upload up to 500 MB -> analyze -> clip -> caption -> export).',
        'Deterministic CV highlight scoring extracting up to 5 non-overlapping 15–55s segments.',
        'Multi-aspect output support (9:16 vertical, 16:9 widescreen, 1:1 square) with automated branding watermark.',
        'Offline Vosk word-level subtitle generation + multi-track Studio editor and platform-tuned AI metadata.'
      ],
      metrics: [
        { label: 'Max Highlight Clips', value: '5' },
        { label: 'Output Aspect Ratios', value: '3' },
        { label: 'Upload Ceiling', value: '500 MB' },
        { label: 'CV Sampling Rate', value: '5 FPS' }
      ]
    },
    media: [
      {
        type: 'image',
        title: '3D Frame Studio B-Roll (Depth Anything V2)',
        caption: '4-layer AI depth projection with camera motion presets, angle sweep, bokeh blur, and 60 FPS timeline placement.',
        src: 'assets/proof_of_work_images/shortloom-ai/Screenshot 2026-12-08 205643.png'
      },
      {
        type: 'image',
        title: 'Thumbnail Studio Canvas & Export Guides',
        caption: '1280×720 / 1080×1920 presets, snap tolerance, safe zones, and YouTube export optimization.',
        src: 'assets/proof_of_work_images/shortloom-ai/Screenshot 2026-12-17 173804.png'
      },
      {
        type: 'image',
        title: 'A–Z Creator Thumbnail Studio',
        caption: '1-click subject cutout & outline controls with gradient/blur backgrounds and multi-aspect switching.',
        src: 'assets/proof_of_work_images/shortloom-ai/Screenshot 2026-12-16 112847.png'
      },
      {
        type: 'image',
        title: '9:16 Shorts Elements & Layer Workspace',
        caption: 'Vertical 1080×1920 canvas with shapes, stickers, blur/glow effects, and active layer management.',
        src: 'assets/proof_of_work_images/shortloom-ai/thumbnail creator workspace.png'
      },
      {
        type: 'image',
        title: 'ShortLoom Landing & Upload Entry',
        caption: 'Primary creator entry point for video uploads, library access, and shorts generation.',
        src: 'assets/proof_of_work_images/shortloom-ai/Screenshot 2026-12-16 095011.png'
      },
      {
        type: 'video',
        title: 'ShortLoom.ai Animated Brand Intro (1080p)',
        caption: '1080p animated brand video asset from backend/ShortLoom.ai_logo_animation_video_1080p.mp4.',
        src: 'https://raw.githubusercontent.com/sravananil/shortloom/main/backend/ShortLoom.ai_logo_animation_video_1080p.mp4',
        poster: 'assets/proof_of_work_images/shortloom-ai/Screenshot 2026-12-16 095011.png'
      }
    ]
  },

  {
    id: 'niro',
    number: '02',
    name: 'Niro.ai',
    shortDesc: 'Windows AI Interview Copilot',
    category: 'Desktop App • Electron • Real-Time AI',
    icon: 'desktop',
    tagline: 'A transparent, always-on-top Windows desktop copilot that captures interview questions, retrieves your Knowledge Pocket notes, and streams answers privately.',
    overview: 'Niro.ai runs self-contained on Windows using Electron and React. It separates desktop window/privacy control in the main process from a live teleprompter renderer, routing context-grounded prompts across local GGUF or cloud AI providers.',
    tags: ['Electron Desktop', 'IPC Security', 'Knowledge Pocket', 'Multi-LLM Router'],
    githubUrl: 'https://github.com/sravananil/niro.ai',
    liveUrl: null,
    heroPreview: {
      badge: 'ELECTRON DESKTOP OVERLAY',
      title: 'Niro AI Copilot Teleprompter',
      subtitle: 'Transparent Always-on-Top Overlay + Typography & Glass Controls',
      highlights: [
        'Always-on-top transparent overlay with instant hide/privacy controls',
        'Knowledge Pocket & pre-interview context drawers for grounded answers',
        'Provider abstraction across OpenAI, Anthropic, Gemini & local models'
      ],
      mediaType: 'image',
      mediaSrc: 'assets/proof_of_work_images/niro-ai/Screenshot 2026-09-14 143226.png'
    },
    problem: {
      before: [
        'During live technical interviews, candidates must parse questions quickly while recalling specific project metrics and architecture details.',
        'Switching between notes, documentation, and browser AI chat tabs breaks eye contact and focus.',
        'Browser-based assistants cannot float natively over video-call windows or offer dedicated screen-sharing privacy toggles.',
        'Generic chatbots lack personal project context, resume bullets, and prepared scripts.'
      ],
      after: [
        'Runs as a native Windows Electron overlay that stays always-on-top with adjustable transparency and quick hide controls.',
        'Retrieves personal project context from Knowledge Pocket and Pre-Interview Context drawers before generating an answer.',
        'Streams responses cleanly into a multi-script teleprompter workspace without leaving the call.',
        'Abstracts AI providers behind BaseAIProvider so users can switch between OpenAI, Anthropic, Gemini, or custom/local endpoints.'
      ]
    },
    techStack: [
      { name: 'Electron', icon: 'electron', role: 'Provides the Windows desktop shell, always-on-top overlay, and window privacy controls.' },
      { name: 'React + Vite', icon: 'react', role: 'Renders the interview workspace, chat panel, teleprompter, and settings UI.' },
      { name: 'JavaScript / Node.js', icon: 'js', role: 'Powers Electron main-process services, preload bridges, and AI provider clients.' },
      { name: 'Secure IPC & Preload', icon: 'shield', role: 'Isolates renderer UI from privileged Node/OS APIs via explicit preload channels.' },
      { name: 'Speech / Mic Services', icon: 'audio', role: 'Captures microphone audio and detects interviewer questions in real time.' },
      { name: 'OpenAI / Anthropic / Gemini', icon: 'ai', role: 'Pluggable cloud LLM providers wrapped by BaseAIProvider.' },
      { name: 'Local GGUF / llama.cpp', icon: 'cpu', role: 'Described local model runtime option for offline inference (verify branch status).' },
      { name: 'Local Storage', icon: 'database', role: 'Persists Knowledge Pocket notes, scripts, and user display/provider settings.' }
    ],
    architecture: {
      nodes: [
        {
          id: 'shell',
          label: 'Electron Main & Preload',
          icon: 'desktop',
          layer: 'Desktop Runtime',
          responsibility: 'Owns native BrowserWindow creation, always-on-top/opacity behavior, hide toggles, and secure IPC channels.',
          input: 'Keyboard shortcuts, window state commands, and renderer IPC requests.',
          processing: 'Enforces contextIsolation via preload.js and coordinates OS-level overlay properties.',
          output: 'Protected desktop APIs and window visibility state changes.',
          communicatesWith: 'React Renderer (Overlay UI)'
        },
        {
          id: 'renderer',
          label: 'React Overlay & Teleprompter',
          icon: 'monitor',
          layer: 'Frontend UI',
          responsibility: 'Displays live transcript, streaming copilot answers, speed controls, and Knowledge Pocket drawers.',
          input: 'Audio transcription events, user prompts, and streamed token chunks.',
          processing: 'Updates InterviewContext state, manages script views, and renders teleprompter pacing controls.',
          output: 'Context-enriched prompt requests and saved notes/settings.',
          communicatesWith: 'Electron Main & Preload, Speech & Context Layer, AI Provider Router'
        },
        {
          id: 'context',
          label: 'Speech & Knowledge Pocket',
          icon: 'search',
          layer: 'Context Pipeline',
          responsibility: 'Captures audio via microphoneManager/speechService, detects questions, and pulls matching personal notes.',
          input: 'Live interview audio stream and stored project/interview notes.',
          processing: 'Runs STT provider & questionDetector, then retrieves relevant Knowledge Pocket snippets.',
          output: 'Structured question + personal context payload for prompting.',
          communicatesWith: 'React Overlay & Teleprompter, AI Provider Router'
        },
        {
          id: 'router',
          label: 'AI Provider Router',
          icon: 'ai',
          layer: 'Inference Abstraction',
          subItems: ['OpenAI', 'Anthropic', 'Gemini', 'Custom / Local'],
          responsibility: 'Normalizes streaming chat requests across multiple AI providers behind BaseAIProvider.',
          input: 'Question text, retrieved Knowledge Pocket context, and selected provider config.',
          processing: 'Dispatches request to OpenAIProvider, AnthropicProvider, GoogleGeminiProvider, or CustomProvider and streams tokens.',
          output: 'Progressive response stream rendered in AICopilotView.',
          communicatesWith: 'React Overlay & Teleprompter, Speech & Context Layer'
        }
      ]
    },
    executionFlow: [
      {
        step: '01',
        title: 'Launch Windows Desktop Overlay',
        summary: 'Electron main process opens a frameless, always-on-top window and loads the React renderer.',
        tech: 'Electron Main + preload.js',
        detail: 'Applies window transparency and privacy controls while keeping Node privileges behind the preload boundary.'
      },
      {
        step: '02',
        title: 'Load Personal Knowledge Pocket',
        summary: 'User stores project summaries, resume context, and interview scripts locally.',
        tech: 'KnowledgePocketDrawer + knowledgeService',
        detail: 'Prepares personal context snippets so answers reference the user’s real work instead of generic boilerplate.'
      },
      {
        step: '03',
        title: 'Capture & Detect Interview Question',
        summary: 'Microphone manager streams audio to the speech service and flags incoming questions.',
        tech: 'speechService + questionDetector',
        detail: 'Transcribed phrases are evaluated to distinguish interview questions from casual filler.'
      },
      {
        step: '04',
        title: 'Route to Selected AI Provider',
        summary: 'aiProvider delegates the grounded prompt to OpenAI, Anthropic, Gemini, or custom/local backend.',
        tech: 'BaseAIProvider',
        detail: 'Provider-specific adapters handle formatting and streaming tokens back through a single unified interface.'
      },
      {
        step: '05',
        title: 'Stream into Teleprompter Overlay',
        summary: 'Answer streams progressively with speed/display controls and instant hide support.',
        tech: 'AICopilotView + SpeedControlPill',
        detail: 'User controls readability, font size, and overlay visibility during screen sharing.'
      }
    ],
    contributions: {
      summary: 'Architected the self-contained Electron + React desktop workspace, modular provider router, Knowledge Pocket context workflow, and overlay privacy controls.',
      builtByMe: [
        {
          area: 'Electron Desktop Architecture',
          detail: 'Structured electron/main.js and preload.js to separate privileged desktop window controls (always-on-top, transparency) from the React renderer.'
        },
        {
          area: 'Multi-Provider AI Abstraction',
          detail: 'Implemented BaseAIProvider along with modular adapters for OpenAIProvider, AnthropicProvider, GoogleGeminiProvider, and CustomProvider.'
        },
        {
          area: 'Interview Workspace & Teleprompter UI',
          detail: 'Built InterviewWorkspace, AICopilotView, ScriptView, DisplayControlsPopover, and SpeedControlPill for readable live assistance.'
        },
        {
          area: 'Context & Speech Modules',
          detail: 'Created microphoneManager, speechService, questionDetector, and KnowledgePocketDrawer to ground prompts in personal notes.'
        }
      ],
      externalUsed: [
        'Electron, React, and Vite for desktop packaging and renderer UI.',
        'Third-party LLM APIs (OpenAI, Anthropic, Gemini) and local speech/GGUF runtime integrations where configured.'
      ],
      verificationNote: 'Active local Whisper and node-llama-cpp GGUF runtime completeness should be confirmed against the latest branch of sravananil/niro.ai.'
    },
    challenges: [
      {
        title: 'Main vs. Renderer Security Boundary',
        whyDifficult: 'Exposing full Node.js APIs directly to web UI code introduces desktop security risks.',
        approach: 'Use a strict preload bridge exposing only needed IPC actions.',
        decision: 'Separated electron/main.js and electron/preload.js from the React src/ renderer.'
      },
      {
        title: 'Non-Intrusive Live Overlay UX',
        whyDifficult: 'An interview assistant becomes distracting if it blocks video calls or looks cluttered.',
        approach: 'Keep controls compact with adjustable transparency, speed dial, and hide toggles.',
        decision: 'Built floating UtilityRail, DisplayControlsPopover, and always-on-top window controls.'
      },
      {
        title: 'Avoiding Vendor Lock-In Across LLMs',
        whyDifficult: 'Every LLM SDK/API uses different payload schemas and streaming formats.',
        approach: 'Decouple UI components from provider-specific request logic.',
        decision: 'Introduced BaseAIProvider with per-provider adapter classes under src/services/providers/.'
      },
      {
        title: 'Selective Context Grounding',
        whyDifficult: 'Dumping all personal notes into every prompt increases latency and dilutes relevance.',
        approach: 'Structure notes into dedicated pre-interview and Knowledge Pocket drawers.',
        decision: 'Built knowledgeService and PreInterviewContextDrawer to supply targeted context per session.'
      }
    ],
    outcomes: {
      bullets: [
        'Self-contained Windows Electron desktop application with React/Vite renderer.',
        'Modular provider abstraction supporting OpenAI, Anthropic, Gemini, and custom endpoints.',
        'Knowledge Pocket & Pre-Interview Context drawers for personalized answers.',
        'Teleprompter, speed controls, display popovers, and always-on-top privacy management.'
      ],
      metrics: [
        { label: 'Provider Adapters', value: '4' },
        { label: 'App Architecture', value: 'Electron + React' },
        { label: 'Context Modules', value: 'Knowledge Pocket' },
        { label: 'Deployment Model', value: 'Local Desktop' }
      ]
    },
    media: [
      {
        type: 'image',
        title: 'AI Copilot Teleprompter & Glass Controls',
        caption: 'Real-time interviewer question detection, suggested answer card, and live font size, width, auto-scroll, and glass opacity sliders.',
        src: 'assets/proof_of_work_images/niro-ai/Screenshot 2026-09-14 143226.png'
      },
      {
        type: 'image',
        title: 'Live Listening & AI Assistant Chat Drawer',
        caption: 'Knowledge Pocket context indicator, Gemini model selection, and interactive follow-up directive drawer.',
        src: 'assets/proof_of_work_images/niro-ai/Screenshot 2026-09-16 112348.png'
      },
      {
        type: 'image',
        title: 'Private Script & Auto-Scroll Teleprompter',
        caption: 'Structured personal introduction & STAR method script view with adjustable auto-scroll pacing bar.',
        src: 'assets/proof_of_work_images/niro-ai/Screenshot 2026-09-16 112258.png'
      },
      {
        type: 'image',
        title: 'Assistant Settings & About Modal',
        caption: 'Dedicated configuration tabs for Audio & Mic, AI Provider, Keyboard Shortcuts, and application info.',
        src: 'assets/proof_of_work_images/niro-ai/Screenshot 2026-09-16 112333.png'
      }
    ]
  },

  {
    id: 'journi',
    number: '03',
    name: 'JOURNI.ai',
    shortDesc: 'Personalized Deterministic Travel Planner',
    category: 'Full-Stack • Planning Algorithms • Constraints',
    icon: 'compass',
    tagline: 'Models multi-day travel planning as a constrained optimization problem—separating deterministic itinerary validation and repair from future LLM explanation.',
    overview: 'JOURNI transforms origin, destination, dates, pace, budget, diet, mobility, and transport constraints into a validated day-by-day schedule. A deterministic Python backend serves as the sole source of truth for places, coordinates, and timing.',
    tags: ['Deterministic Planner', 'Constraint Engine', 'Geographic Grouping', 'Validation & Repair'],
    githubUrl: 'https://github.com/sravananil/journi.ai',
    liveUrl: null,
    heroPreview: {
      badge: 'VALIDATED ITINERARY ENGINE',
      title: 'JOURNI Planner & Evidence UI',
      subtitle: 'Deterministic Schedule Validation + Data Transparency',
      highlights: [
        'Backend deterministic planner remains the strict source of truth',
        'Separates hard constraints (diet/avoid/mobility) from soft interest scoring',
        'Built-in validation and repair loop resolves schedule collisions before display'
      ],
      mediaType: 'image',
      mediaSrc: 'assets/proof_of_work_images/journi-ai/Screenshot 2026-09-29 181719.png'
    },
    problem: {
      before: [
        'Generic LLM itinerary generators often invent non-existent places, wrong opening hours, or unrealistic travel times.',
        'Simply listing top-rated attractions ignores geographic proximity, causing travellers to zigzag across a city.',
        'Hard constraints like dietary needs, walking tolerance, and categories to avoid are frequently violated.',
        'Over-packed day schedules ignore realistic meal breaks and daily pacing.'
      ],
      after: [
        'Separates planning authority from language generation: the deterministic Python planner builds and validates every itinerary.',
        'Applies hard constraint filtering before weighted scoring so invalid candidates never enter the schedule.',
        'Groups activities geographically and schedules meal slots and transit times around user pace.',
        'Runs an explicit validation and repair loop to fix time or constraint conflicts before returning the plan.'
      ]
    },
    techStack: [
      { name: 'Python', icon: 'python', role: 'Implements deterministic retrieval, constraints, scoring, scheduling, validation, and repair.' },
      { name: 'FastAPI', icon: 'fastapi', role: 'Serves planning endpoints for the frontend prototype (verify current branch).' },
      { name: 'SQLite', icon: 'sqlite', role: 'Stores curated destination data in the places table (18 curated Goa rows recorded).' },
      { name: 'React', icon: 'react', role: 'Renders trip input forms, daily timelines, cost/meal views, and validation evidence.' },
      { name: 'Deterministic Algorithms', icon: 'cpu', role: 'Enforces hard rules, geographic clustering, and conflict repair without hallucination.' },
      { name: 'Gemini (Planned)', icon: 'ai', role: 'Planned natural-language explanation & refinement layer (not confirmed completed).' }
    ],
    architecture: {
      nodes: [
        {
          id: 'input',
          label: 'Trip Input Frontend',
          icon: 'monitor',
          layer: 'Frontend',
          responsibility: 'Collects origin, destination, dates, nights, party type, budget, pace, diet, and transport constraints.',
          input: 'Traveller preferences and trip parameters.',
          processing: 'Structures form selections into a normalized planning request.',
          output: 'JSON planning payload sent to backend.',
          communicatesWith: 'Retrieval & Constraint Engine'
        },
        {
          id: 'retrieve',
          label: 'Retrieval & Constraint Engine',
          icon: 'shield',
          layer: 'Filtering & Data',
          responsibility: 'Queries SQLite places data and eliminates options violating hard traveller constraints.',
          input: 'Normalized preferences and SQLite places table.',
          processing: 'Filters by destination, dietary/mobility rules, and avoided categories, then scores remaining candidates.',
          output: 'Ranked, constraint-compliant candidate pool.',
          communicatesWith: 'Trip Input Frontend, Geo & Schedule Planner'
        },
        {
          id: 'planner',
          label: 'Geo & Schedule Planner',
          icon: 'compass',
          layer: 'Scheduling Core',
          responsibility: 'Groups candidates geographically, assigns day/time slots, adds meal suggestions, and estimates transit.',
          input: 'Scored candidate places, trip duration, and daily pace.',
          processing: 'Clusters nearby activities per day to reduce travel bottlenecks and builds timed day-by-day blocks.',
          output: 'Draft multi-day itinerary.',
          communicatesWith: 'Retrieval & Constraint Engine, Validation & Repair Loop'
        },
        {
          id: 'validator',
          label: 'Validation & Repair Loop',
          icon: 'cog',
          layer: 'Integrity Guard',
          responsibility: 'Verifies schedule feasibility and repairs recoverable constraint or time collisions.',
          input: 'Draft itinerary and hard rule invariants.',
          processing: 'Checks time overlaps, pacing, and missing constraints; swaps or adjusts invalid slots until valid.',
          output: 'Verified structured itinerary + evidence metadata.',
          communicatesWith: 'Geo & Schedule Planner, Trip Input Frontend'
        }
      ]
    },
    executionFlow: [
      {
        step: '01',
        title: 'Normalize Traveller Constraints',
        summary: 'Parses origin, destination, dates, party, budget, pace, walking tolerance, diet, and exclusions.',
        tech: 'React + Python Backend',
        detail: 'Separates non-negotiable hard constraints from soft preference weights.'
      },
      {
        step: '02',
        title: 'Retrieve & Filter Candidate Places',
        summary: 'Loads curated destination records from SQLite and removes constraint-violating spots.',
        tech: 'SQLite places table',
        detail: 'Ensures only real, structured place records enter scoring.'
      },
      {
        step: '03',
        title: 'Score & Group Geographically',
        summary: 'Ranks candidates by interest alignment and clusters nearby stops together.',
        tech: 'Scoring + Geo Reasoning',
        detail: 'Minimizes cross-town backtracking by organizing each day around coherent zones.'
      },
      {
        step: '04',
        title: 'Build Daily Schedule & Meals',
        summary: 'Assigns time blocks, travel-time estimates, and supported meal breaks.',
        tech: 'Itinerary Scheduler',
        detail: 'Adjusts daily density according to relaxed, moderate, or packed pace settings.'
      },
      {
        step: '05',
        title: 'Validate & Repair Conflicts',
        summary: 'Checks every day against timing and constraint invariants, repairing issues automatically.',
        tech: 'Validation + Repair Engine',
        detail: 'Returns structured itinerary evidence marking what is known, derived, or unavailable.'
      }
    ],
    contributions: {
      summary: 'Architected and built the deterministic multi-stage planning brain, SQLite places schema, and frontend/backend prototype separating planning validity from LLM text generation.',
      builtByMe: [
        {
          area: '7-Stage Deterministic Planning Brain',
          detail: 'Implemented separate stages for retrieval, hard constraints, candidate scoring, geographic grouping, daily scheduling, validation, and repair.'
        },
        {
          area: 'Data Layer & Evidence Semantics',
          detail: 'Structured SQLite storage (places table) and evidence tracking distinguishing known data from derived estimates.'
        },
        {
          area: 'Frontend/Backend Prototype',
          detail: 'Designed the traveller preference flow and itinerary breakdown UI (timeline, meals, travel times, validation).'
        }
      ],
      externalUsed: [
        'Python, SQLite, and React for application runtime and UI.',
        'Gemini is documented as the planned future LLM explanation/refinement layer and was not completed in the prior project status.'
      ],
      verificationNote: 'Prior project records note 18 curated Goa rows in backend/journi.db and confirm the deterministic engine is completed while the Gemini explanation layer remains planned/incomplete.'
    },
    challenges: [
      {
        title: 'Preventing LLM Hallucinations in Travel Data',
        whyDifficult: 'LLMs readily fabricate venues, opening hours, and travel durations when asked to generate full itineraries.',
        approach: 'Strip itinerary decision authority away from the language model completely.',
        decision: 'Made the deterministic Python engine the sole source of truth for places, timings, and validity.'
      },
      {
        title: 'Hard Constraints vs. Soft Preferences',
        whyDifficult: 'Treating dietary or mobility limits as soft weights allows invalid places to slip into high-scoring schedules.',
        approach: 'Enforce mandatory rules as a strict pre-filter before weighted ranking.',
        decision: 'Separated hard constraint elimination from interest/budget scoring.'
      },
      {
        title: 'Geographic Feasibility Across Multi-Day Trips',
        whyDifficult: 'Top-ranked attractions may sit at opposite ends of a region, making daily transitions unrealistic.',
        approach: 'Cluster candidates spatially before assigning time slots.',
        decision: 'Added an explicit geographic reasoning stage prior to day-by-day scheduling.'
      },
      {
        title: 'Recovering from Schedule Collisions',
        whyDifficult: 'Strict opening hours and meal windows can leave a generated day overbooked or invalid.',
        approach: 'Follow generation with an automated validation pass and corrective replanner.',
        decision: 'Implemented an iterative validation and repair loop rather than failing silently.'
      }
    ],
    outcomes: {
      bullets: [
        'Working frontend/backend travel-planning prototype backed by SQLite places data.',
        'Completed deterministic planning brain covering retrieval, constraints, scoring, geography, scheduling, validation, and repair.',
        'Explicit separation of deterministic itinerary generation from planned Gemini explanation layer.'
      ],
      metrics: [
        { label: 'Deterministic Stages', value: '7' },
        { label: 'Curated DB Rows (Goa)', value: '18' },
        { label: 'Planner Mode', value: 'Rule-Validated' },
        { label: 'LLM Layer Status', value: 'Planned' }
      ]
    },
    media: [
      {
        type: 'image',
        title: 'Validated Day-by-Day Itinerary & Ask JOURNI AI',
        caption: '6-night Kurnool → Visakhapatnam schedule showing Planner validation passed, dataset provenance, and Q&A assistant.',
        src: 'assets/proof_of_work_images/journi-ai/Screenshot 2026-09-29 181719.png'
      },
      {
        type: 'image',
        title: 'Evidence Semantics & Planner Assumptions',
        caption: 'Explicit FACT / DERIVED / UNKNOWN transparency cards, cost overview, and multi-day itinerary breakdown.',
        src: 'assets/proof_of_work_images/journi-ai/Screenshot 2026-09-29 181742.png'
      },
      {
        type: 'image',
        title: 'JOURNI Trip Planning Entry Interface',
        caption: 'Landing and planning workflow focused on personalized preferences, deterministic planning, and clear assumptions.',
        src: 'assets/proof_of_work_images/journi-ai/Screenshot 2026-10-03 200128.png'
      }
    ]
  },

  {
    id: 'payloop',
    number: '04',
    name: 'PayLoop',
    shortDesc: 'Deterministic Payment Recovery System',
    category: 'Backend • Fintech • Safety Policy',
    icon: 'shield',
    tagline: 'Evaluates recurring payment failures in real time—separating deterministic decisioning (Agent V2), MerchantPolicy safety overrides, and Shadow Mode execution.',
    overview: 'PayLoop sits alongside a payment gateway like Razorpay. Instead of blindly retrying failed charges, it verifies HMAC webhooks idempotently, diagnoses failure context, recommends Retry/Defer/Customer Action/Stop via Agent V2, enforces MerchantPolicy, and runs safely in Shadow Mode.',
    tags: ['Fintech Backend', 'Agent V2 Rules', 'MerchantPolicy', 'Shadow Mode'],
    githubUrl: 'https://github.com/sravananil/PayLoop-Deterministic-Payment-Recovery-Decision-System',
    liveUrl: null,
    heroPreview: {
      badge: 'SHADOW MODE DASHBOARD',
      title: 'PayLoop Monitoring & Audit UI',
      subtitle: 'Real-Time Recovery Overview + Deterministic Policy Firewall',
      highlights: [
        'Separates Decision (Agent V2), Policy (MerchantPolicy), and Execution Gateway',
        'Idempotent SQLite ingestion prevents duplicate webhook race conditions',
        '177 passing Pytest tests recorded in prior README review (re-run to verify)'
      ],
      mediaType: 'image',
      mediaSrc: 'assets/proof_of_work_images/PayLoop/Screenshot 2026-08-27 184538.png'
    },
    problem: {
      before: [
        'Traditional subscription recovery blindly retries every failed payment after a fixed timer.',
        'Retrying terminal failures like expired cards or revoked mandates wastes gateway calls and risks chargebacks.',
        'Retrying during a systemic gateway outage amplifies failures instead of deferring gracefully.',
        'Duplicate or out-of-order webhooks can trigger double-execution if state transitions are not concurrency-safe.'
      ],
      after: [
        'Treats a failed payment as a symptom requiring diagnosis: Agent V2 recommends Retry, Defer, Customer Action, or Stop.',
        'Enforces an independent MerchantPolicy firewall (retry caps, blackout windows, terminal failure blocks) that can override any decision.',
        'Persists events in transactional SQLite with idempotent ingestion and out-of-order reconciliation.',
        'Provides Shadow Mode execution interception so recovery flows are tested safely without moving real money.'
      ]
    },
    techStack: [
      { name: 'Python 3.12', icon: 'python', role: 'Implements Agent V2 decision trees, MerchantPolicy rules, and recovery workers.' },
      { name: 'FastAPI', icon: 'fastapi', role: 'Receives payment webhooks and serves dashboard case/audit APIs.' },
      { name: 'Pydantic', icon: 'shield', role: 'Validates normalized payment events, recovery actions, and policy schemas.' },
      { name: 'SQLite', icon: 'sqlite', role: 'Persists events, recovery cases, idempotency keys, and causal audit timelines.' },
      { name: 'Razorpay Webhooks', icon: 'api', role: 'Supplies HMAC-signed payment, subscription, and mandate failure events.' },
      { name: 'React + TypeScript', icon: 'react', role: 'Renders the monitoring dashboard showing cases, decisions, and audit trails.' },
      { name: 'Pytest', icon: 'check', role: 'Verifies deterministic policy overrides, concurrency locks, and webhook safety.' },
      { name: 'Docker', icon: 'docker', role: 'Packages backend and dashboard services for reproducible execution.' }
    ],
    architecture: {
      nodes: [
        {
          id: 'webhook',
          label: 'FastAPI Webhook Handler',
          icon: 'server',
          layer: 'Ingestion',
          responsibility: 'Receives asynchronous Razorpay events, verifies HMAC signatures, and normalizes payloads.',
          input: 'Raw gateway webhook HTTP POST + signature header.',
          processing: 'Validates HMAC signature, maps payload via Razorpay Adapter, and enforces idempotent insert.',
          output: 'Normalized internal domain event stored in SQLite.',
          communicatesWith: 'SQLite Persistence'
        },
        {
          id: 'db',
          label: 'SQLite Persistence & Audit',
          icon: 'database',
          layer: 'State & Locks',
          responsibility: 'Stores events, open recovery cases, transactional locks, and causal decision timelines.',
          input: 'Idempotent webhook events and worker state updates.',
          processing: 'Prevents duplicate event ingestion and protects concurrent workers via database transactions.',
          output: 'Open recovery cases and ordered audit logs.',
          communicatesWith: 'FastAPI Webhook Handler, Background Shadow Worker, React Monitoring UI'
        },
        {
          id: 'worker',
          label: 'Agent V2 + MerchantPolicy',
          icon: 'cpu',
          layer: 'Decision & Safety',
          responsibility: 'Evaluates failure context deterministically and enforces merchant safety invariants before execution.',
          input: 'Failure category, mandate/subscription state, retry history, and route health.',
          processing: 'Agent V2 recommends Retry/Defer/Customer Action/Stop; MerchantPolicy independently allows or blocks it.',
          output: 'Policy-approved recovery command.',
          communicatesWith: 'SQLite Persistence, Execution Gateway'
        },
        {
          id: 'exec',
          label: 'Execution Gateway (Shadow Mode)',
          icon: 'shield',
          layer: 'Execution Boundary',
          responsibility: 'Controls outbound gateway calls and intercepts/simulates operations when Shadow Mode is active.',
          input: 'Policy-authorized recovery command.',
          processing: 'Checks Shadow Mode flag: simulates execution safely or dispatches permitted gateway action and logs outcome.',
          output: 'Simulated or live execution receipt persisted to audit history.',
          communicatesWith: 'Agent V2 + MerchantPolicy, SQLite Persistence'
        }
      ]
    },
    executionFlow: [
      {
        step: '01',
        title: 'Receive & Verify Payment Webhook',
        summary: 'FastAPI accepts Razorpay failure webhooks and checks HMAC cryptographic signatures.',
        tech: 'FastAPI + HMAC',
        detail: 'Rejects tampered payloads before normalization or persistence.'
      },
      {
        step: '02',
        title: 'Idempotent Normalization & Persistence',
        summary: 'Normalizes gateway failure codes into domain types and stores unique events in SQLite.',
        tech: 'Pydantic + SQLite',
        detail: 'Duplicate webhook deliveries are safely ignored without spawning duplicate recovery cases.'
      },
      {
        step: '03',
        title: 'Analyze Failure via Agent V2',
        summary: 'Background worker inspects failure category, mandate state, and gateway health.',
        tech: 'Agent V2 (Deterministic)',
        detail: 'Rule-based tree (not an LLM) distinguishes transient timeouts from insufficient funds or terminal card/mandate failures.'
      },
      {
        step: '04',
        title: 'Enforce MerchantPolicy Firewall',
        summary: 'Independent policy layer verifies retry limits, blackout windows, and terminal stops.',
        tech: 'MerchantPolicy',
        detail: 'Can veto or override Agent V2 recommendations if any safety bound is violated.'
      },
      {
        step: '05',
        title: 'Intercept in Shadow Mode & Log Audit',
        summary: 'Execution Gateway simulates the action safely and appends the causal timeline for the dashboard.',
        tech: 'Shadow Worker + React UI',
        detail: 'Updates recovery case state and reconciles with any subsequent webhook confirmations.'
      }
    ],
    contributions: {
      summary: 'Designed and implemented PayLoop’s decoupled Decision → Policy → Execution architecture, deterministic Agent V2 strategy, MerchantPolicy safety gates, Shadow Mode worker, and monitoring UI.',
      builtByMe: [
        {
          area: 'Deterministic Agent V2 & MerchantPolicy',
          detail: 'Implemented failure-reason-aware decision logic (Retry, Defer, Customer Action, Stop) paired with an independent safety firewall.'
        },
        {
          area: 'Idempotent Webhook & State Layer',
          detail: 'Built HMAC signature verification, Razorpay event normalization, out-of-order reconciliation, and concurrency-safe SQLite persistence.'
        },
        {
          area: 'Shadow Mode & Execution Boundary',
          detail: 'Created the Background Shadow Worker and Execution Gateway to simulate end-to-end recovery safely without live money movement.'
        },
        {
          area: 'Audit Timeline, Dashboard & Tests',
          detail: 'Built causal decision timeline endpoints, the React monitoring dashboard, and automated safety/concurrency Pytest suites.'
        }
      ],
      externalUsed: [
        'Python 3.12, FastAPI, Pydantic, SQLite, React/Vite, Pytest, and Docker.',
        'Razorpay webhook payload specifications and sandbox event formats.'
      ],
      verificationNote: 'Agent V2 is strictly a deterministic rule-based engine, not a generative LLM. The 177 passing Pytest test figure comes from a prior README review and should be re-run to confirm on the latest commit.'
    },
    challenges: [
      {
        title: 'Duplicate & Out-of-Order Webhooks',
        whyDifficult: 'Payment gateways retry webhook deliveries and can deliver status updates out of chronological sequence.',
        approach: 'Use unique event IDs and state-machine reconciliation rules.',
        decision: 'Enforced idempotent SQLite ingestion and out-of-order state reconciliation checks.'
      },
      {
        title: 'Preventing Unsafe Retries on Terminal Failures',
        whyDifficult: 'Coupling retry logic directly to execution risks charging cancelled subscriptions or expired cards.',
        approach: 'Separate recommendation generation from policy authorization and execution.',
        decision: 'Inserted MerchantPolicy as an independent veto gate ahead of the Execution Gateway.'
      },
      {
        title: 'Concurrent Worker Race Conditions',
        whyDifficult: 'Multiple background workers polling the same open case could execute duplicate recovery attempts.',
        approach: 'Guard state transitions atomically inside the database layer.',
        decision: 'Used transactional SQLite locking/constraints to serialize case execution.'
      },
      {
        title: 'Testing Without Real Financial Side Effects',
        whyDifficult: 'Verifying full retry/reconciliation pipelines against live gateways risks real charges.',
        approach: 'Intercept outbound gateway calls at the final boundary while keeping the rest of the pipeline identical.',
        decision: 'Built Shadow Mode inside Execution Gateway so full cases can be simulated and audited.'
      }
    ],
    outcomes: {
      bullets: [
        'Decoupled Decision (Agent V2), Policy (MerchantPolicy), and Execution Gateway architecture.',
        'HMAC-verified, idempotent Razorpay webhook ingestion with out-of-order reconciliation.',
        'Shadow Mode simulation with full causal decision timeline and React monitoring dashboard.',
        'Comprehensive safety and concurrency test suite (177 Pytest tests recorded in prior README review).'
      ],
      metrics: [
        { label: 'Decision Actions', value: '4' },
        { label: 'Recorded Tests', value: '177*' },
        { label: 'Execution Safety', value: 'Shadow Mode' },
        { label: 'Decision Engine', value: 'Deterministic' }
      ]
    },
    media: [
      {
        type: 'image',
        title: 'PayLoop Shadow Mode Dashboard',
        caption: 'System overview with Shadow Mode active banner, payment recovery summary cards, and live subsystem health checks.',
        src: 'assets/proof_of_work_images/PayLoop/Screenshot 2026-08-27 184538.png'
      },
      {
        type: 'image',
        title: 'Agent V2 Deterministic Decisions Log',
        caption: 'Auditable decisions across bank failures, systemic degradation, and terminal expired instruments with MerchantPolicy approval.',
        src: 'assets/proof_of_work_images/PayLoop/Screenshot 2026-09-05 144129.png'
      },
      {
        type: 'image',
        title: 'Recovery Lifecycle & Causal Audit View',
        caption: 'End-to-end payment lifecycle trace from Razorpay Event and Failure Analysis through Agent V2, MerchantPolicy, and Execution Gateway.',
        src: 'assets/proof_of_work_images/PayLoop/Screenshot 2026-09-05 144207.png'
      },
      {
        type: 'image',
        title: 'Deterministic Causal Audit Log',
        caption: 'Traceable decision-to-execution attribution records across duplicate, transient, funds, and terminal failure cases.',
        src: 'assets/proof_of_work_images/PayLoop/Screenshot 2026-09-05 144152.png'
      },
      {
        type: 'image',
        title: 'PayLoop Brand Identity',
        caption: 'Official PayLoop mark from the project asset set.',
        src: 'assets/proof_of_work_images/PayLoop/Screenshot 2026-08-27 182441.png'
      }
    ]
  },

  {
    id: 'rateguard',
    number: '05',
    name: 'API RateGuard',
    shortDesc: 'Production API Rate Limiter',
    category: 'Backend Infrastructure • Redis Lua • FastAPI',
    icon: 'bolt',
    tagline: 'Single-host API rate-limiting gateway combining atomic Redis 7 Lua fixed-window counters, PostgreSQL API-key tiers, Prometheus metrics, and a React dashboard.',
    overview: 'RateGuard protects backend APIs from burst traffic and abuse. Hot request counters live in Redis 7 via single-invocation Lua scripts, while durable API keys, Free/Pro/Enterprise tiers, and 429 violation logs persist in PostgreSQL.',
    tags: ['FastAPI', 'Redis 7 Lua', 'PostgreSQL', 'Prometheus'],
    githubUrl: 'https://github.com/sravananil/api-rate-limiter',
    liveUrl: null,
    heroPreview: {
      badge: 'ATOMIC LUA + POSTGRESQL',
      title: 'RateGuard Gateway & Metrics',
      subtitle: 'Nginx → FastAPI Workers → Atomic Redis Lua + PostgreSQL',
      highlights: [
        'Fixed-window checks executed atomically in a single Redis Lua invocation',
        'PostgreSQL key lifecycle (create, validate, expire, rotate, revoke) across 3 tiers',
        'Prometheus /metrics, JSON request-ID logs, k6 load tests & Docker Compose'
      ],
      mediaType: 'blueprint',
      blueprintTitle: 'Client → Nginx → FastAPI Middleware → Redis Lua (Hot) + PostgreSQL (Durable)'
    },
    problem: {
      before: [
        'Unprotected APIs are vulnerable to single-client traffic spikes, noisy neighbors, and expensive endpoint abuse.',
        'In-memory process counters fail as soon as multiple Uvicorn/API workers run concurrently.',
        'Non-atomic Redis GET-then-INCR checks create race conditions under parallel bursts.',
        'Teams lack durable visibility into API-key tiers, expiry/revocation, and 429 violation history.'
      ],
      after: [
        'Shares request budgets across API workers using Redis 7 with atomic single-call Lua fixed-window execution.',
        'Manages API keys (one-time display, expiry, rotation, revocation) and Free/Pro/Enterprise tiers in PostgreSQL.',
        'Returns clean HTTP 429 responses with rate-limit headers and records violation rows without cluttering success traffic.',
        'Provides a React/TypeScript dashboard, Prometheus metrics, and Docker Compose deployment.'
      ]
    },
    techStack: [
      { name: 'Python 3.12 & FastAPI', icon: 'fastapi', role: 'Provides the asynchronous HTTP API, key-validation middleware, and Uvicorn workers.' },
      { name: 'Redis 7 & Lua', icon: 'redis', role: 'Executes atomic fixed-window counter increments and expiry checks in one round-trip.' },
      { name: 'PostgreSQL', icon: 'postgres', role: 'Stores durable API keys, subscription tiers (Free/Pro/Enterprise), and violation logs.' },
      { name: 'SQLAlchemy 2 & Alembic', icon: 'sqlite', role: 'Manages typed ORM models and versioned PostgreSQL schema migrations.' },
      { name: 'React 19 & TypeScript', icon: 'react', role: 'Powers the admin dashboard for usage, keys, tiers, violations, and dependency health.' },
      { name: 'Nginx (Unprivileged)', icon: 'server', role: 'Serves the static dashboard and reverse-proxies /api and health traffic.' },
      { name: 'Docker Compose', icon: 'docker', role: 'Orchestrates API, Redis AOF, PostgreSQL, Nginx, and isolated test profiles.' },
      { name: 'Prometheus & k6', icon: 'chart', role: 'Exposes bounded-label exposition metrics and validates concurrent 429 load behavior.' }
    ],
    architecture: {
      nodes: [
        {
          id: 'edge',
          label: 'Nginx Reverse Proxy',
          icon: 'server',
          layer: 'Edge Ingress',
          responsibility: 'Routes browser dashboard traffic and forwards /api and health endpoints to FastAPI workers.',
          input: 'Incoming HTTP client and dashboard requests.',
          processing: 'Terminates static routing and forwards trusted proxy headers on the private network.',
          output: 'Proxied API requests to Uvicorn/FastAPI.',
          communicatesWith: 'FastAPI RateGuard API'
        },
        {
          id: 'api',
          label: 'FastAPI RateGuard API',
          icon: 'bolt',
          layer: 'Middleware & Auth',
          responsibility: 'Validates API keys/IP identity, invokes Redis Lua limiter, and emits Prometheus metrics + request IDs.',
          input: 'HTTP requests with optional API key header.',
          processing: 'Checks key validity/expiry/tier against PostgreSQL (or IP fallback) and enforces fail-open/fail-closed policy.',
          output: '200 API response or HTTP 429 with rate-limit headers.',
          communicatesWith: 'Nginx Reverse Proxy, Redis 7 (Lua Script), PostgreSQL'
        },
        {
          id: 'redis',
          label: 'Redis 7 (Lua Script)',
          icon: 'redis',
          layer: 'Hot State',
          responsibility: 'Stores short-lived fixed-window counters and evaluates allow/reject atomically.',
          input: 'Client/key identifier, tier window size, and request ceiling.',
          processing: 'Runs fixed-window increment + TTL check in one atomic Lua invocation.',
          output: 'Allow/reject boolean and remaining window quota.',
          communicatesWith: 'FastAPI RateGuard API'
        },
        {
          id: 'pg',
          label: 'PostgreSQL (Keys & Violations)',
          icon: 'postgres',
          layer: 'Durable Storage',
          responsibility: 'Persists API keys, tier limits, and rejected 429 violation audit rows.',
          input: 'Key lookups, lifecycle mutations (rotate/revoke), and 429 violation events.',
          processing: 'Maintains relational integrity across identities, tiers, and violations via Alembic migrations.',
          output: 'Key tier metadata and dashboard audit queries.',
          communicatesWith: 'FastAPI RateGuard API'
        }
      ]
    },
    executionFlow: [
      {
        step: '01',
        title: 'Forward Request Through Nginx',
        summary: 'Client or dashboard request hits unprivileged Nginx and proxies to FastAPI.',
        tech: 'Nginx + Uvicorn',
        detail: 'Separates static UI serving from backend API workers on the Compose network.'
      },
      {
        step: '02',
        title: 'Resolve Identity & Subscription Tier',
        summary: 'Middleware checks supplied API key status (active, non-expired, non-revoked) or client IP.',
        tech: 'FastAPI + PostgreSQL',
        detail: 'Loads Free, Pro, or Enterprise request quota associated with that key.'
      },
      {
        step: '03',
        title: 'Execute Atomic Redis Lua Check',
        summary: 'Single Lua invocation reads, increments, and sets expiry on the window counter.',
        tech: 'Redis 7 + Lua',
        detail: 'Prevents race conditions when multiple concurrent requests arrive within the same millisecond.'
      },
      {
        step: '04',
        title: 'Allow or Reject with HTTP 429',
        summary: 'Within-budget requests proceed; excess requests return 429 and log a violation row.',
        tech: 'FastAPI + PostgreSQL + Prometheus',
        detail: 'Successful requests avoid DB write overhead; rejected requests record violation telemetry and update metrics.'
      }
    ],
    contributions: {
      summary: 'Built the RateGuard fixed-window rate-limiting service pairing FastAPI middleware, Redis 7 Lua counters, PostgreSQL key/tier management, Docker Compose setup, and React monitoring UI.',
      builtByMe: [
        {
          area: 'Atomic Fixed-Window Limiter',
          detail: 'Implemented Redis-backed fixed-window request counting via Lua to keep counter checks atomic across workers.'
        },
        {
          area: 'API-Key & Tier Lifecycle',
          detail: 'Built PostgreSQL + SQLAlchemy/Alembic persistence for key creation, one-time display, expiry, rotation, revocation, and Free/Pro/Enterprise limits.'
        },
        {
          area: 'Observability & Failure Policies',
          detail: 'Added configurable Redis fail-open/fail-closed behavior, dependency health checks, Prometheus metrics, and structured JSON request-ID logs.'
        },
        {
          area: 'Dashboard & Containerization',
          detail: 'Wired the React/TypeScript admin dashboard behind unprivileged Nginx and Docker Compose with an isolated test profile and k6 load tests.'
        }
      ],
      externalUsed: [
        'FastAPI, Uvicorn, Redis 7, PostgreSQL, SQLAlchemy, Alembic, React 19, Nginx, Prometheus client, Docker Compose, and k6.'
      ],
      verificationNote: 'Implements a Redis fixed-window algorithm (not Token Bucket or Sliding Window); readiness in repo docs is marked conditionally ready for a controlled single-host pilot.'
    },
    challenges: [
      {
        title: 'Race Conditions Under Burst Concurrency',
        whyDifficult: 'Separate GET then INCR commands allow concurrent workers to overshoot limits before counters update.',
        approach: 'Combine check, increment, and window expiry inside Redis itself.',
        decision: 'Executed fixed-window decisions inside a single atomic Redis 7 Lua script.'
      },
      {
        title: 'Hot Counter Speed vs. Durable Audits',
        whyDifficult: 'Writing every API call to PostgreSQL slows throughput, while Redis alone lacks durable key/violation history.',
        approach: 'Split hot ephemeral counters from durable relational records.',
        decision: 'Kept counters in Redis and persisted only keys, tiers, and 429 violations in PostgreSQL.'
      },
      {
        title: 'Shared State Across Multiple Workers',
        whyDifficult: 'In-process memory dictionaries diverge when running 2+ Uvicorn workers.',
        approach: 'Centralize rate-limit state in an external low-latency store.',
        decision: 'Used Redis with AOF persistence shared across all FastAPI workers.'
      },
      {
        title: 'Redis Dependency Resilience',
        whyDifficult: 'A Redis outage shouldn’t cause undefined crashes in protected API routes.',
        approach: 'Make outage behavior explicit and observable.',
        decision: 'Implemented configurable fail-open/fail-closed handling and dependency health endpoints.'
      }
    ],
    outcomes: {
      bullets: [
        'Atomic Redis 7 Lua fixed-window rate limiting with HTTP 429 response headers.',
        'PostgreSQL-backed API key management (create, expire, rotate, revoke) and 3 subscription tiers.',
        'React 19 + TypeScript operational dashboard with Prometheus metrics and JSON request-ID logging.',
        'Reproducible Docker Compose stack with non-root containers, file secrets, and k6 load testing.'
      ],
      metrics: [
        { label: 'Algorithm', value: 'Fixed-Window' },
        { label: 'Subscription Tiers', value: '3' },
        { label: 'Rejection Status', value: 'HTTP 429' },
        { label: 'Counter Execution', value: 'Atomic Lua' }
      ]
    },
    media: [
      {
        type: 'note',
        title: 'Dashboard & k6 Load-Test Captures Pending',
        caption: 'Add screenshots of the RateGuard React dashboard, Redis counters, and k6 429 output from sravananil/api-rate-limiter.',
        src: null
      }
    ]
  },

  {
    id: 'opticglide',
    number: '06',
    name: 'OpticGlide',
    shortDesc: 'Speech-to-Visual AI Teaching Assistant',
    category: 'AI Interface • Speech • Adaptive Visuals',
    icon: 'sparkles',
    tagline: 'Converts live spoken explanations into structured ConceptNode knowledge graphs and adaptive Short, Medium, and Long visual templates.',
    overview: 'OpticGlide helps teachers turn verbal explanations into visual aids without breaking lecture flow. Rather than letting an LLM emit raw HTML, the backend returns validated structured payloads rendered by deterministic React/TypeScript templates.',
    tags: ['React + TypeScript', 'Adaptive Templates', 'Knowledge Graph', 'Speech + RAG'],
    githubUrl: 'https://github.com/sravananil/optic-glide',
    liveUrl: null,
    heroPreview: {
      badge: 'CONCEPTNODE ORBIT UI',
      title: 'OpticGlide Live Visual Canvas',
      subtitle: 'Speech Transcript → Structured Slides + Circular Topic Orbit',
      highlights: [
        'Three adaptive templates (Short, Medium, Long) selected by content_weight',
        'Circular ConceptNode orbit graph with SVG links & topic restoration',
        'ImageDisplay with aspect preservation, fallback handling & voice blackboard mode'
      ],
      mediaType: 'image',
      mediaSrc: 'assets/proof_of_work_images/optic-glide-ai/Screenshot 2026-02-23 114042.png'
    },
    problem: {
      before: [
        'Spoken explanations alone often leave students struggling to picture complex technical concepts.',
        'Teachers interrupt their explanation flow when searching for images, switching slides, or drawing manually.',
        'Allowing LLMs to generate freeform HTML or directly mutate the DOM creates layout instability and brittle UIs.',
        'Revisiting earlier sub-topics during a live explanation is clumsy in linear slide decks.'
      ],
      after: [
        'Listens to live speech/topics and dynamically renders structured educational visuals in real time.',
        'Selects Short, Medium, or Long layouts automatically based on content_weight while keeping UI rendering 100% under React control.',
        'Organizes discussed topics into an interactive circular ConceptNode orbit with SVG connections so earlier concepts can be restored in one click.',
        'Supports voice-triggered fullscreen blackboard presentation and graceful image fallbacks.'
      ]
    },
    techStack: [
      { name: 'React & TypeScript', icon: 'react', role: 'Implements ConceptNode interfaces, RoomInterface, and typed TemplateRenderer.' },
      { name: 'Vite', icon: 'vite', role: 'Builds and serves the interactive classroom visualization frontend.' },
      { name: 'Framer Motion', icon: 'sparkles', role: 'Animates shared layout transitions, node balls, and blackboard mode.' },
      { name: 'SVG Graphics', icon: 'cube', role: 'Draws dynamic connection lines between active and minimized ConceptNodes.' },
      { name: 'Python / FastAPI', icon: 'fastapi', role: 'Powers backend AI engine, retrieval, and structured response endpoints.' },
      { name: 'RAG & Search', icon: 'search', role: 'Retrieves supporting educational context and visual image references.' }
    ],
    architecture: {
      nodes: [
        {
          id: 'speech',
          label: 'RoomInterface & Voice Controls',
          icon: 'audio',
          layer: 'Input & State',
          responsibility: 'Captures mic controls, live transcript text, voice commands (e.g., blackboard mode), and topic history.',
          input: 'Teacher speech / typed topic and node click interactions.',
          processing: 'Maintains ConceptNode list, minimized orbit coordinates, and voice command triggers.',
          output: 'Topic request to backend and active node state updates.',
          communicatesWith: 'Backend AI & Retrieval Engine, TemplateRenderer & Orbit Canvas'
        },
        {
          id: 'backend',
          label: 'Backend AI & Retrieval Engine',
          icon: 'server',
          layer: 'AI & Knowledge',
          responsibility: 'Retrieves relevant context/images and generates structured AIResponse JSON (description, key_facts, content_weight).',
          input: 'Spoken/typed topic context.',
          processing: 'Queries local/configured knowledge & image stores and formats typed JSON payload.',
          output: 'Structured AIResponse object.',
          communicatesWith: 'RoomInterface & Voice Controls, TemplateRenderer & Orbit Canvas'
        },
        {
          id: 'renderer',
          label: 'TemplateRenderer (3 Layouts)',
          icon: 'monitor',
          layer: 'Adaptive Presentation',
          responsibility: 'Maps content_weight ("short", "medium", "long") to ShortViewTemplate, MediumViewTemplate, or LongViewTemplate.',
          input: 'Validated ConceptNode / AIResponse fields.',
          processing: 'Selects deterministic React component layout and renders ImageDisplay with aspect preservation.',
          output: 'Structured visual slide + key facts grid.',
          communicatesWith: 'RoomInterface & Voice Controls, ConceptNode Orbit Graph'
        },
        {
          id: 'orbit',
          label: 'ConceptNode Orbit Graph',
          icon: 'cube',
          layer: 'Topic Memory',
          responsibility: 'Visualizes minimized previous concepts around the workspace with SVG links for instant restoration.',
          input: 'ConceptNode history array and active node ID.',
          processing: 'Computes circular orbit positions, hover tooltips, and SVG connector geometry.',
          output: 'One-click topic restoration into the main canvas.',
          communicatesWith: 'RoomInterface & Voice Controls, TemplateRenderer (3 Layouts)'
        }
      ]
    },
    executionFlow: [
      {
        step: '01',
        title: 'Capture Spoken Topic & Transcript',
        summary: 'Teacher speaks or enters a concept in RoomInterface with live transcript display.',
        tech: 'RoomInterface',
        detail: 'Mic controls and live transcript feed the active explanation context.'
      },
      {
        step: '02',
        title: 'Retrieve Context & Generate Structured JSON',
        summary: 'Backend produces typed description, key_facts, content_weight, and visual asset links.',
        tech: 'Backend ai_engine.py + RAG',
        detail: 'Enforces predictable JSON fields rather than freeform HTML output.'
      },
      {
        step: '03',
        title: 'Select Adaptive Content Template',
        summary: 'TemplateRenderer inspects content_weight to pick Short, Medium, or Long layout.',
        tech: 'TemplateRenderer + TypeScript',
        detail: 'Brief mentions render compact cards; deep topics render 50/50 split research layouts.'
      },
      {
        step: '04',
        title: 'Update Orbit Graph & Blackboard Mode',
        summary: 'Previous concepts minimize into connected orbit nodes; voice commands toggle fullscreen blackboard.',
        tech: 'Framer Motion + SVG',
        detail: 'Teachers can click any prior ConceptNode ball to restore its full visual explanation immediately.'
      }
    ],
    contributions: {
      summary: 'Designed and implemented OpticGlide’s ConceptNode TypeScript architecture, 3-tier adaptive template system, ImageDisplay with blackboard mode, circular orbit visualization, and structured backend schema.',
      builtByMe: [
        {
          area: 'TypeScript Schema & Template System',
          detail: 'Defined ConceptNode and AIResponse interfaces in frontend/src/types.ts and built ShortViewTemplate, MediumViewTemplate, LongViewTemplate, and TemplateRenderer.'
        },
        {
          area: 'Interactive Orbit Canvas & ImageDisplay',
          detail: 'Updated RoomInterface with circular orbit layout, SVG connection lines, hover tooltips, previous-topic restoration, and fullscreen blackboard mode.'
        },
        {
          area: 'Structured Backend AI Contract',
          detail: 'Updated backend/app/ai_engine.py to return structured description, key_facts, and content_weight fields for deterministic UI rendering.'
        }
      ],
      externalUsed: [
        'React, TypeScript, Vite, Framer Motion, Python, and configured speech/LLM/retrieval services.'
      ],
      verificationNote: 'Confirmed from optic-glide IMPLEMENTATION_SUMMARY.md and backend tree; verify exact active status of Ollama/CodeLlama/Apify integrations in current backend files.'
    },
    challenges: [
      {
        title: 'Preventing Unstructured LLM UI Chaos',
        whyDifficult: 'Freeform AI markup breaks layouts, responsiveness, and state synchronization.',
        approach: 'Constrain AI output strictly to typed JSON data fields.',
        decision: 'Decoupled AIResponse schema (description, key_facts, content_weight) from React TemplateRenderer.'
      },
      {
        title: 'Matching Layout to Concept Depth',
        whyDifficult: 'A passing mention and a deep technical topic look awkward in the same fixed slide layout.',
        approach: 'Drive template selection dynamically from content density.',
        decision: 'Built Short, Medium, and Long templates selected via content_weight.'
      },
      {
        title: 'Preserving Visual Aspect Ratios & Fallbacks',
        whyDifficult: 'External educational diagrams vary wildly in dimensions and occasionally fail to load.',
        approach: 'Handle aspect scaling and error states inside a dedicated media component.',
        decision: 'Created ImageDisplay with natural aspect-ratio preservation and placeholder fallback.'
      }
    ],
    outcomes: {
      bullets: [
        'Typed ConceptNode + AIResponse frontend/backend contract.',
        'Three adaptive React visual templates (Short, Medium, Long) with Framer Motion transitions.',
        'Circular ConceptNode orbit graph with SVG links and instant previous-topic restoration.',
        'Voice-triggered fullscreen blackboard mode and 2-column mic/transcript control panel.'
      ],
      metrics: [
        { label: 'Adaptive Templates', value: '3' },
        { label: 'Node Architecture', value: 'ConceptNode' },
        { label: 'Canvas Mode', value: 'Orbit + Blackboard' },
        { label: 'UI Ownership', value: 'React / TS' }
      ]
    },
    media: [
      {
        type: 'image',
        title: 'ConceptNode Orbit & Vertical Slide Canvas',
        caption: 'Dark blackboard workspace showing structured key facts, component tags, SVG topic orbit nodes, and live speech transcript.',
        src: 'assets/proof_of_work_images/optic-glide-ai/Screenshot 2026-02-23 114042.png'
      },
      {
        type: 'image',
        title: '50/50 Adaptive Visual & Key Facts Layout',
        caption: 'Anatomical diagram paired with structured facts, component badges, and connected topic nodes ready for instant restoration.',
        src: 'assets/proof_of_work_images/optic-glide-ai/Screenshot 2026-02-25 102538.png'
      },
      {
        type: 'image',
        title: 'Multi-Topic Orbit & Live Explanation Mode',
        caption: '9 active topic nodes in orbit with real-time speech-triggered visual fetching in the bottom-right transcript panel.',
        src: 'assets/proof_of_work_images/optic-glide-ai/Screenshot 2026-02-26 112425.png'
      }
    ]
  },

  {
    id: 'spotifycares',
    number: '07',
    name: 'SpotifyCares AI',
    shortDesc: 'Retrieval-Grounded Support Agent',
    category: 'NLP • Hybrid RAG • Safety Gate',
    icon: 'shield',
    tagline: 'End-to-end @SpotifyCares support agent pairing TF-IDF intent classification, MiniLM RAG over 29,558 historical threads, and a 4-phase deterministic safety gate.',
    overview: 'Built around the principle that generating a reply does not authorize sending it. Customer queries pass through intent classification, semantic retrieval + reranking, grounded generation, and a strict 4-phase safety gate that escalates risky billing or security cases to humans.',
    tags: ['TF-IDF + LogReg', 'MiniLM RAG', '4-Phase Safety Gate', 'Ollama Judge'],
    githubUrl: 'https://github.com/sravananil/SpotifyCares-AI-Support-Agent',
    liveUrl: null,
    heroPreview: {
      badge: 'GROUNDED RAG + SAFETY GATE',
      title: 'Classify → Retrieve → Generate → Gate',
      subtitle: '29,558 Historical Resolutions + 4-Phase Deterministic Escalation',
      highlights: [
        '7-class TF-IDF + Logistic Regression intent classifier',
        'all-MiniLM-L6-v2 hybrid RAG with intent-aware reranking',
        '4-phase safety gate intercepts billing, security & low-value replies'
      ],
      mediaType: 'blueprint',
      blueprintTitle: 'Query → TF-IDF Classifier → MiniLM RAG → Reply Generator → 4-Phase Safety Gate'
    },
    problem: {
      before: [
        'Customer support handles massive volumes of repetitive queries alongside sensitive billing and account-security issues.',
        'Unconstrained LLM chatbots hallucinate refund policies or attempt to resolve high-risk cases without human oversight.',
        'Historical support transcripts often contain noisy generic replies ("DM us") that fail to resolve the user’s problem.',
        'Without deterministic guardrails, a fluent-sounding reply can still violate support policy.'
      ],
      after: [
        'Classifies incoming queries into 7 support intents fast via TF-IDF + Logistic Regression.',
        'Retrieves grounded evidence from 29,558 historical resolution pairs using MiniLM embeddings + intent reranking.',
        'Evaluates every draft through a 4-phase deterministic safety gate intercepting billing, account security, and non-resolving patterns (DM_ONLY, ACKNOWLEDGEMENT, GENERIC, INSUFFICIENT).',
        'Escalates uncertain or sensitive tickets to humans with explicit reasons and surfaces metrics in a Flask proof dashboard.'
      ]
    },
    techStack: [
      { name: 'Python & Flask', icon: 'flask', role: 'Orchestrates the support agent pipeline and serves the interactive proof dashboard.' },
      { name: 'scikit-learn', icon: 'cpu', role: 'Runs the 7-class TF-IDF + Logistic Regression intent classifier.' },
      { name: 'Sentence Transformers', icon: 'ai', role: 'Encodes queries and 29,558 historical resolutions with all-MiniLM-L6-v2.' },
      { name: 'Hybrid RAG + Rerank', icon: 'search', role: 'Combines dense semantic similarity with intent-aware reranking.' },
      { name: 'Deterministic Safety Gate', icon: 'shield', role: 'Applies 4-phase rule checks to authorize auto-reply or human escalation.' },
      { name: 'Ollama (Gemma 3 4B)', icon: 'ai', role: 'Runs local LLM-as-a-judge quality evaluation alongside human-labelled benchmarks.' },
      { name: 'Pandas & Pytest', icon: 'check', role: 'Processes evaluation datasets and verifies routing/safety behavior in tests.' }
    ],
    architecture: {
      nodes: [
        {
          id: 'cls',
          label: 'Intent Classifier (TF-IDF)',
          icon: 'cpu',
          layer: 'NLU Triage',
          responsibility: 'Vectorizes customer message text and predicts one of 7 support intent classes.',
          input: 'Raw customer support tweet/message.',
          processing: 'Runs TF-IDF transform + Logistic Regression classification in intent_classifier.py.',
          output: 'Predicted intent label + class confidence.',
          communicatesWith: 'Hybrid RAG Retriever'
        },
        {
          id: 'rag',
          label: 'Hybrid RAG Retriever',
          icon: 'search',
          layer: 'Evidence Retrieval',
          responsibility: 'Finds relevant historical resolutions from 29,558 conversations using MiniLM + intent reranking.',
          input: 'Customer query and predicted intent.',
          processing: 'Computes dense cosine similarity via all-MiniLM-L6-v2 and boosts intent-aligned resolutions in retriever.py.',
          output: 'Top-k grounded historical resolution examples.',
          communicatesWith: 'Intent Classifier, Grounded Reply Generator'
        },
        {
          id: 'gen',
          label: 'Grounded Reply Generator',
          icon: 'ai',
          layer: 'Synthesis',
          responsibility: 'Drafts a structured support response grounded purely in retrieved resolution evidence.',
          input: 'Customer message, predicted intent, and retrieved historical examples.',
          processing: 'Synthesizes candidate reply in reply_generator.py without inventing unverified policies.',
          output: 'Draft candidate reply + cited evidence.',
          communicatesWith: 'Hybrid RAG Retriever, 4-Phase Safety Gate'
        },
        {
          id: 'gate',
          label: '4-Phase Safety Gate & Router',
          icon: 'shield',
          layer: 'Control & Escalation',
          responsibility: 'Decides whether to auto-handle or escalate to a human with an explicit audit reason.',
          input: 'Original query, intent, evidence scores, and draft reply.',
          processing: 'Checks billing/security triggers, unresolved complaints, and non-resolving patterns (DM_ONLY, GENERIC, etc.) in safety_gate.py & routing.py.',
          output: 'AUTO_HANDLE or HUMAN_ESCALATE decision logged to Proof Dashboard.',
          communicatesWith: 'Grounded Reply Generator, Flask Proof Dashboard'
        }
      ]
    },
    executionFlow: [
      {
        step: '01',
        title: 'Classify Support Intent',
        summary: 'Predicts customer intent across 7 support categories using TF-IDF + Logistic Regression.',
        tech: 'intent_classifier.py',
        detail: 'Provides fast, lightweight triage and feeds intent signals into downstream reranking.'
      },
      {
        step: '02',
        title: 'Retrieve & Rerank Historical Evidence',
        summary: 'Searches 29,558 historical support pairs via MiniLM embeddings and intent reranking.',
        tech: 'retriever.py (all-MiniLM-L6-v2)',
        detail: 'Prioritizes substantive historical resolutions matching both semantics and predicted intent.'
      },
      {
        step: '03',
        title: 'Synthesize Grounded Candidate Reply',
        summary: 'Generates a structured reply constrained to the retrieved support evidence.',
        tech: 'reply_generator.py',
        detail: 'Drafting a reply never bypasses the safety gate; it only produces a candidate.'
      },
      {
        step: '04',
        title: 'Run 4-Phase Deterministic Safety Gate',
        summary: 'Inspects risk rules and filters out DM_ONLY, ACKNOWLEDGEMENT, GENERIC, or INSUFFICIENT drafts.',
        tech: 'safety_gate.py + routing.py',
        detail: 'Routes sensitive billing/account-security queries and weak drafts to human agents with explicit reasons.'
      },
      {
        step: '05',
        title: 'Log Decision & Inspect in Dashboard',
        summary: 'Records evidence and routing decision in the Flask Proof Dashboard & evaluation engine.',
        tech: 'Flask + Ollama gemma3:4b',
        detail: 'Allows interactive testing in the playground alongside human-labelled and LLM-judge metrics.'
      }
    ],
    contributions: {
      summary: 'Built the full modular support agent pipeline—intent classification, MiniLM hybrid retrieval, grounded reply synthesis, 4-phase safety gate, evaluation harness, and Flask proof dashboard.',
      builtByMe: [
        {
          area: 'Classification & Hybrid RAG Pipeline',
          detail: 'Implemented intent_classifier.py (TF-IDF + Logistic Regression) and retriever.py (MiniLM embeddings + intent reranking over 29,558 pairs).'
        },
        {
          area: '4-Phase Deterministic Safety Gate',
          detail: 'Built safety_gate.py and routing.py to intercept billing/security queries and reject DM_ONLY, ACKNOWLEDGEMENT, GENERIC, and INSUFFICIENT responses.'
        },
        {
          area: 'Grounded Generation & Orchestration',
          detail: 'Wired reply_generator.py and support_agent.py to log evidence alongside every routing decision.'
        },
        {
          area: 'Evaluation Harness & Proof Dashboard',
          detail: 'Created the single-page Flask playground, 200-case human-labelled routing benchmark, Pytest suite, and local Ollama gemma3:4b judge integration.'
        }
      ],
      externalUsed: [
        'scikit-learn, Sentence Transformers (all-MiniLM-L6-v2), Flask, Pandas, Pytest, Ollama (Gemma 3 4B), and hosted LLM APIs.'
      ],
      verificationNote: 'Recorded evaluation figures (73% routing accuracy, 89.6% escalation recall, 75.2% escalation precision on 200 cases; 45% final-model intent accuracy; 22 unit tests) come from a prior repository review and should be re-run against the latest commit.'
    },
    challenges: [
      {
        title: 'Noisy Historical Support Tweets',
        whyDifficult: 'Many real support replies simply say "Please DM us your email" without containing actionable steps.',
        approach: 'Explicitly detect and block low-value response patterns after generation.',
        decision: 'Added pattern/quality checks in safety_gate.py flagging DM_ONLY, ACKNOWLEDGEMENT, GENERIC, and INSUFFICIENT outputs.'
      },
      {
        title: 'Safety vs. Automation Coverage Trade-Off',
        whyDifficult: 'Aggressive escalation keeps risk low but drops automation rate; loose thresholds risk unsafe billing replies.',
        approach: 'Measure escalation recall and precision explicitly on a human-labelled benchmark.',
        decision: 'Separated routing evaluation (73% accuracy, 89.6% escalation recall) from intent accuracy (45%) for transparent tuning.'
      },
      {
        title: 'Grounding Replies in Evidence',
        whyDifficult: 'Generic LLM replies easily invent unsupported account policies.',
        approach: 'Pair semantic similarity with intent reranking before passing examples to the generator.',
        decision: 'Built hybrid MiniLM + intent reranker in retriever.py to surface higher-relevance resolutions.'
      },
      {
        title: 'Objective Evaluation Without Only Self-Grading',
        whyDifficult: 'LLM-as-a-judge scores can carry bias and cannot replace human ground truth.',
        approach: 'Combine deterministic unit tests, a human-labelled routing set, and local LLM judging.',
        decision: 'Maintained separate 200-case human-labelled routing metrics, 22 Pytest unit tests, and 83-case Ollama judge checks.'
      }
    ],
    outcomes: {
      bullets: [
        '7-class TF-IDF + Logistic Regression classifier + MiniLM RAG over 29,558 historical resolutions.',
        '4-phase deterministic safety gate separating safe auto-replies from human escalation.',
        'Interactive Flask proof dashboard (localhost:5050) for live testing and evidence inspection.',
        'Recorded benchmark on 200 human-labelled cases: 73% routing accuracy, 89.6% escalation recall, 75.2% escalation precision, and 22 unit tests.'
      ],
      metrics: [
        { label: 'Routing Accuracy*', value: '73%' },
        { label: 'Escalation Recall*', value: '89.6%' },
        { label: 'RAG Corpus', value: '29,558' },
        { label: 'Unit Tests*', value: '22' }
      ]
    },
    media: [
      {
        type: 'note',
        title: 'Proof Dashboard Screenshots Pending Capture',
        caption: 'Add screenshots of the localhost:5050 Flask playground, safety-gate trace, and evaluation table from SpotifyCares-AI-Support-Agent.',
        src: null
      }
    ]
  }
];
