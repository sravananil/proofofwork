# Portfolio Projects — Engineering Knowledge Base

**Purpose:** A reusable, human-readable and AI-readable reference for the Proof of Work (POW) portfolio page, technical interviews, project documentation, and future AI-assisted editing.

**Owner / GitHub:** `sravananil` — https://github.com/sravananil

**Document status:** Consolidated from project information shared in conversation and available project summaries. Treat implementation details marked **[VERIFY]** as requiring confirmation against the current repository before publishing them as completed features. Do not turn planned, experimental, or proposed architecture into implementation claims.

---

## How to use this document

For every project, preserve this case-study structure:

1. **Problem — Before:** What users or systems struggled with.
2. **What I built:** The solution and the user's actual contribution.
3. **Technology stack:** Each technology's role, kept concise.
4. **System architecture:** Components and their relationships.
5. **Architecture explained:** What each component is responsible for.
6. **How it works:** End-to-end execution flow.
7. **Engineering challenges:** Difficulties and the engineering decisions used to address them.
8. **Outcome & delivered:** Implemented capabilities and measurable results, where verified.
9. **Results in action:** Reserved for real screenshots, videos, recordings, and demos.

### Evidence and accuracy rules

- A repository link is not proof that every feature described here is currently implemented.
- Keep **implemented**, **experimental**, **planned**, and **unverified** details separate.
- Do not invent performance numbers, user counts, accuracy, deployment status, or test counts.
- Do not describe an LLM as the decision-maker when the system uses deterministic rules.
- Do not claim a payment was actually executed when the system was operating in Shadow Mode.
- Add screenshots and demo evidence only when they show the actual project.
- Replace every `[VERIFY]` marker after checking the corresponding source code, README, tests, or live demo.

---

# 1. ShortLoom.ai — AI-Powered Long-Form to Short-Form Video Platform

**Repository:** [Repository link to verify](https://github.com/sravananil/ShortLoom)  
**Resume stack:** Python, Flask, React, TypeScript, SQLite, FFmpeg  
**Category:** Full-stack application / video processing / AI-assisted content creation

## 1.1 Problem — Before

Creators who want to turn long videos, podcasts, or YouTube content into short-form videos often have to do several tasks manually:

- Find engaging moments in a long recording.
- Identify scene changes and useful segments.
- Transcribe speech and locate timestamps.
- Trim and render each clip.
- Add captions, titles, descriptions, and hashtags.
- Repeatedly switch between video-editing and content-research tools.

This workflow takes time and requires both editing skills and multiple tools.

## 1.2 What I built

ShortLoom.ai is a full-stack platform that processes uploaded long-form videos or supported YouTube URLs and helps turn them into short-form clips.

The application uses a background-job workflow: the backend accepts a video-processing request, returns a job ID, performs the longer-running work asynchronously, and exposes job status for the frontend to poll.

The platform combines media processing, speech recognition, AI-assisted metadata generation, and an interactive editing experience.

### My contribution

The project work described in the available notes includes:

- Building the full-stack application flow across React/TypeScript and Flask/Python.
- Implementing asynchronous processing jobs, job IDs, and status polling.
- Integrating video and audio processing steps.
- Integrating speech recognition and transcript/timestamp handling.
- Connecting transcript-based AI metadata generation.
- Persisting structured project/job information and generated outputs.
- Building the frontend experience for generated clips and editing.

**[VERIFY]** Confirm exact ownership of each module and the final state of authentication, YouTube ingestion, trend research, and each AI provider before using those as personal contribution claims.

## 1.3 Technology stack

| Technology | Role |
|---|---|
| React | Builds the interactive frontend and reusable UI components. |
| TypeScript | Adds types to frontend data, props, and application logic. |
| Vite | Runs and bundles the frontend application. |
| Tailwind CSS | Provides utility-based interface styling. **[VERIFY]** |
| Python | Implements backend processing and application logic. |
| Flask | Exposes REST endpoints and coordinates backend operations. |
| SQLite | Stores structured application records, users, jobs, and metadata. **[VERIFY schema]** |
| FFmpeg | Trims, encodes, and renders video/audio output. |
| MoviePy | Provides Python-level video editing and composition operations. **[VERIFY]** |
| OpenCV | Supports frame and visual analysis. **[VERIFY]** |
| PySceneDetect | Detects scene boundaries in video. **[VERIFY]** |
| Vosk | Performs speech recognition and transcript/timestamp extraction. **[VERIFY]** |
| Gemini / Gemma | Supports AI-assisted transcript-based metadata generation. **[VERIFY provider/model actually used]** |
| yt-dlp | Supports importing videos from supported YouTube URLs. **[VERIFY]** |
| Apify | Supports external trend/content research in the explored workflow. **[VERIFY active integration]** |

## 1.4 System architecture

```mermaid
flowchart TD
    U[User] --> UI[React + TypeScript Frontend]
    UI --> API[Flask REST API]
    API --> JOB[Create Processing Job]
    JOB --> DB[(SQLite)]
    JOB --> Q[Background Processing Worker]
    UI --> POLL[Poll Job Status using Job ID]
    POLL --> API
    Q --> INGEST[Video Upload / URL Ingestion]
    INGEST --> ANALYSIS[Video and Scene Analysis]
    ANALYSIS --> ASR[Speech Recognition and Transcript]
    ASR --> CLIPS[Clip Candidate Generation]
    CLIPS --> META[AI Metadata Generation]
    META --> RENDER[FFmpeg / MoviePy Rendering]
    RENDER --> STORE[Generated Video and Metadata Files]
    STORE --> DB
    DB --> API
    API --> UI
    UI --> EDIT[Studio Editor / Export Experience]
```

**Architecture note:** This is the consolidated project flow from the available notes. Confirm actual worker implementation, storage paths, and whether each analysis component is enabled in the current branch.

## 1.5 Architecture explained

- **Frontend:** Collects video input, starts jobs, polls processing status, displays generated clips, and provides the editing experience.
- **Flask API:** Validates requests, creates job records, returns job identifiers, and exposes job status and result endpoints.
- **Job processing:** Moves time-consuming video analysis and rendering away from the immediate HTTP request so the user does not have to wait for one long request.
- **Video ingestion:** Accepts uploaded media and, where enabled, retrieves media from a supported URL.
- **Media analysis:** Uses visual and scene-analysis tools to identify useful video segments.
- **Speech recognition:** Converts audio into text and associates transcript information with timestamps.
- **Clip generation:** Combines candidate segment boundaries and content information to produce short clips.
- **Metadata generation:** Uses transcript context to produce titles, descriptions, captions, or hashtags.
- **Rendering:** Uses FFmpeg and related media tooling to generate output files.
- **Persistence:** Stores job state and structured metadata in SQLite; large media files may be stored separately.
- **Studio/editor:** Lets the user inspect generated clips and perform supported edits or exports.

## 1.6 How it works — end-to-end

1. The user uploads a long video or provides a supported video URL.
2. The frontend sends a processing request to the Flask backend.
3. The backend creates a job and returns a job ID.
4. The frontend polls the job-status endpoint using that ID.
5. A background process handles the longer-running media workflow.
6. The system analyses the video and identifies candidate scenes or segments.
7. Speech recognition produces transcript text and timing information.
8. The application uses the analysis and transcript to identify short-form clip candidates.
9. AI-assisted processing generates relevant metadata such as titles, descriptions, or hashtags.
10. FFmpeg and/or MoviePy render the selected clips.
11. Job status and generated metadata are persisted.
12. The frontend displays the generated clips in the Studio/editor.
13. The user reviews, edits, and exports the final result.

## 1.7 Engineering challenges

- **Long-running requests:** Video processing can take much longer than a normal API request. The job-ID and status-polling approach separates request acceptance from processing completion.
- **Media pipeline coordination:** Video analysis, speech recognition, clip selection, and rendering must pass consistent timestamps and file references.
- **Timestamp accuracy:** Transcript timing and clip boundaries need to align with the original media.
- **Large-file handling:** Video files should not be treated like small JSON API payloads; storage and processing need separate handling.
- **Frontend state:** The UI must represent queued, processing, completed, and failed jobs without losing the user's job context.
- **Generated metadata quality:** Titles and descriptions should be based on transcript context rather than unrelated generic text.
- **Editor/render consistency:** The exported output should reflect the selected clip and supported editing options.

## 1.8 Outcome & delivered

The available project notes describe:

- A full-stack long-form/YouTube-to-short-form workflow.
- Video-processing job creation and job-ID status polling.
- Video and audio processing integration.
- Speech-recognition/transcript handling.
- AI-assisted metadata generation.
- Generated clip presentation and an editing workflow.
- Backend persistence for structured application data.

**[VERIFY]** Add exact test results, supported input formats, clip-generation metrics, deployment details, and completed editor features only after checking the repository.

## 1.9 Results in action

**Reserved for real evidence:**

- Upload/import screen.
- Processing state and job-status polling.
- Generated clips.
- Transcript/caption output.
- Studio Editor.
- Final exported short-form video.

---

# 2. JOURNI.ai — Personalized Deterministic Travel Planner

**Repository:** https://github.com/sravananil/journi.ai  
**Category:** Full-stack application / planning algorithms / constraint-based scheduling

## 2.1 Problem — Before

Planning a multi-day trip involves more than finding popular destinations. A useful itinerary must reconcile:

- Origin, destination, dates, and trip duration.
- Traveller type and interests.
- Budget and comfort preferences.
- Diet, mobility, and transport constraints.
- Opening hours, travel times, and geographic proximity.
- A realistic daily pace and time allocation.

Simple itinerary generators can produce attractive-looking plans that are geographically inefficient, violate user constraints, or schedule too many activities in one day.

## 2.2 What I built

JOURNI.ai is a personalized trip-planning prototype with a deterministic planning engine and a frontend/backend application.

The deterministic planning system was developed around separate stages for:

- Retrieval.
- Constraint handling.
- Scoring.
- Geographic reasoning.
- Scheduling.
- Validation.
- Repair.

The goal is to make the itinerary structurally valid and constraint-aware before relying on an LLM for natural-language interpretation or explanation.

### My contribution

The project context describes the user as the architect/developer of the backend and frontend prototype, with a deterministic planning brain implemented.

- Designed the trip-input and preference flow.
- Built the backend/frontend prototype.
- Implemented deterministic retrieval, constraints, scoring, geography, scheduling, validation, and repair stages.
- Structured the data layer around SQLite and a `places` table.
- Identified the separation between deterministic planning and a future LLM layer.

**Important status distinction:** The deterministic brain is described as completed. The LLM brain — Gemini integration for interpretation, explanation, and refinement — was not completed in the prior project status. Do not present that layer as shipped without checking current code.

## 2.3 Technology stack

| Technology | Role |
|---|---|
| React | Builds the trip-planning frontend. |
| TypeScript / JavaScript | Handles typed or interactive frontend logic. **[VERIFY exact usage]** |
| Python | Implements backend planning logic. |
| FastAPI | Provides backend APIs. **[VERIFY current implementation]** |
| SQLite | Stores curated place data. |
| Deterministic algorithms | Apply constraints, scoring, geography, scheduling, validation, and repair. |
| Gemini | Planned LLM layer for interpretation, explanation, and refinement; not confirmed as completed. |

## 2.4 System architecture

```mermaid
flowchart TD
    USER[Traveller] --> UI[Trip Input Frontend]
    UI --> API[Backend API]
    API --> INPUT[Normalize Trip Preferences]
    INPUT --> RET[Place Retrieval]
    RET --> DB[(SQLite places table)]
    RET --> CON[Constraint Engine]
    CON --> SCORE[Candidate Scoring]
    SCORE --> GEO[Geographic Reasoning]
    GEO --> SCHED[Itinerary Scheduling]
    SCHED --> VALID[Validation]
    VALID -->|Valid| PLAN[Structured Itinerary]
    VALID -->|Invalid| REPAIR[Repair Stage]
    REPAIR --> VALID
    PLAN --> UI
    PLAN -. Future / incomplete .-> LLM[LLM Interpretation and Explanation]
```

## 2.5 Architecture explained

- **Trip input:** Collects origin/destination, dates or month and number of nights, traveller type, interests, pace, budget/comfort, diet, mobility, and transport preferences.
- **Retrieval:** Finds candidate places from the available place dataset.
- **Constraint engine:** Removes or penalizes options that conflict with hard user requirements.
- **Scoring:** Ranks suitable candidate places based on user interests and preferences.
- **Geographic reasoning:** Considers location and distance so the itinerary is not just a list of unrelated places.
- **Scheduling:** Assigns candidate activities to days and time slots while considering trip duration and pace.
- **Validation:** Checks whether the resulting plan satisfies required constraints and scheduling rules.
- **Repair:** Attempts to correct invalid or conflicting plans rather than immediately returning an unusable itinerary.
- **LLM layer:** Intended to interpret natural-language requests and explain/refine a deterministic itinerary. The previous status says this was not yet completed.

## 2.6 How it works — end-to-end

1. The traveller enters trip details and preferences.
2. The frontend sends the structured request to the backend.
3. The backend normalizes the input.
4. Retrieval finds candidate places from the available dataset.
5. The constraint stage applies mandatory requirements.
6. Scoring ranks the remaining candidates.
7. Geographic reasoning considers proximity and travel practicality.
8. Scheduling places selected activities into the trip.
9. Validation checks the itinerary against constraints and time rules.
10. If validation fails, the repair stage attempts to resolve the issue.
11. The backend returns the structured itinerary to the frontend.
12. The frontend displays the resulting trip plan.

## 2.7 Engineering challenges

- **Hard vs. soft constraints:** Mandatory requirements should not be treated like ordinary preferences.
- **Geographic feasibility:** A list of individually attractive places can still make a poor itinerary if the locations are far apart.
- **Scheduling conflicts:** Activities must fit within realistic day/time boundaries.
- **Invalid candidate combinations:** Validation and repair are needed when multiple constraints interact.
- **Data coverage:** The prior project context recorded only 18 curated Goa place rows in `backend/journi.db`. Do not claim broad nationwide destination coverage or silently fall back to Goa for other destinations.
- **Deterministic vs. LLM responsibilities:** Keep itinerary validity in the deterministic layer; use an LLM for interpretation and explanation only when that layer is actually implemented.

## 2.8 Outcome & delivered

The prior project status describes:

- A working frontend/backend prototype.
- SQLite place storage.
- A deterministic planning pipeline.
- Retrieval and constraint handling.
- Candidate scoring.
- Geographic reasoning.
- Scheduling.
- Validation and repair stages.

**Not confirmed as delivered:** Gemini-based interpretation, natural-language explanation, and refinement. These were identified as the unfinished LLM brain in the prior status.

## 2.9 Results in action

**Reserved for real evidence:**

- Trip preference input.
- Candidate place selection.
- Constraint/scoring output.
- Day-by-day itinerary.
- Validation/repair example.
- Final itinerary UI.

---

# 3. Niro.ai — Windows Desktop AI Interview Copilot

**Repository:** http://github.com/sravananil/niro.ai  
**Category:** Windows desktop application / Electron / real-time AI assistance

## 3.1 Problem — Before

During technical interviews, candidates may need to understand a question, recall relevant project details, structure an answer, and communicate clearly under time pressure.

Switching between notes, documentation, AI chat windows, and interview applications can interrupt concentration.

A generic chatbot also lacks the user's own project context, interview notes, and prepared scripts.

## 3.2 What I built

Niro is a Windows desktop AI interview copilot designed as a transparent, always-on-top overlay.

The application is intended to provide context-aware assistance while keeping interview preparation material and personal knowledge available.

The project description includes:

- Real-time interview-question transcription/understanding.
- AI-assisted answer generation.
- Local and online AI provider options.
- Knowledge Pocket retrieval from personal notes and project knowledge.
- Streaming answers.
- Multi-script teleprompter.
- Screen-sharing privacy controls and hide toggle.
- API/provider settings.
- Local persistence.

### My contribution

The available project context describes the user as building Niro in Antigravity and designing its modular desktop architecture:

- Electron main process and preload/IPC boundary.
- React/Vite renderer.
- AI-provider abstraction.
- Local AI runtime integration.
- Persistent local storage.
- Knowledge Pocket and interview context workflows.
- Privacy controls and teleprompter experience.

**[VERIFY]** Confirm which providers and local model runtimes are currently functional in the public repository. The project history includes both implemented architecture and provider options/settings that may not all be production-ready.

## 3.3 Technology stack

| Technology | Role |
|---|---|
| Electron | Packages the application as a Windows desktop app and manages desktop capabilities. |
| React | Builds the overlay interface. |
| Vite | Runs and bundles the renderer frontend. |
| JavaScript | Implements application and UI logic. |
| Node.js | Runs Electron's main-process environment and local services. |
| Python | Supports selected local AI or processing workflows. **[VERIFY active use]** |
| Whisper | Provides local speech-to-text in the described architecture. **[VERIFY current integration]** |
| node-llama-cpp | Connects the app to local GGUF language models. **[VERIFY current integration]** |
| GGUF model | Supplies local language-model inference. |
| Gemini / OpenAI / Claude | Online provider options described in the settings; verify which are actually connected. |
| IPC | Allows the renderer and Electron main process to communicate through controlled messages. |
| Local persistent storage | Saves user settings, notes, and context. **[VERIFY exact database/file mechanism]** |

## 3.4 System architecture

```mermaid
flowchart TD
    USER[User / Interview Audio] --> DESKTOP[Electron Desktop Shell]
    DESKTOP --> MAIN[Electron Main Process]
    MAIN --> PRELOAD[Preload + Secure IPC Bridge]
    PRELOAD --> UI[React + Vite Renderer]
    USER --> AUDIO[Audio Capture]
    AUDIO --> STT[Speech Recognition]
    STT --> CONTEXT[Interview Context Builder]
    NOTES[Knowledge Pocket / Notes / Scripts] --> CONTEXT
    CONTEXT --> ROUTER[AI Provider Abstraction]
    ROUTER --> CLOUD[Online AI Provider]
    ROUTER --> LOCAL[Local Model Runtime]
    LOCAL --> MODEL[GGUF Model via llama.cpp]
    CLOUD --> STREAM[Streaming Answer]
    MODEL --> STREAM
    STREAM --> UI
    UI --> STORAGE[Persistent Local Storage]
    MAIN --> PRIVACY[Overlay / Always-on-top / Hide Controls]
```

## 3.5 Architecture explained

- **Electron main process:** Owns desktop-level functionality such as windows, application lifecycle, and privileged operations.
- **Preload and IPC:** Provides a controlled bridge between the renderer and desktop capabilities instead of exposing unrestricted Node.js access to the UI.
- **React renderer:** Displays the overlay, transcript, generated assistance, scripts, and settings.
- **Audio/transcription layer:** Captures interview audio and converts speech to text where the speech-recognition integration is enabled.
- **Context builder:** Combines the current question with saved notes, scripts, and project knowledge.
- **Knowledge Pocket:** Retrieves relevant personal/project context to make answers more specific.
- **Provider abstraction:** Separates the UI and answer workflow from the specific AI provider.
- **Local AI runtime:** Runs supported local GGUF models through the local inference integration.
- **Online providers:** Connect to supported cloud AI services when configured.
- **Streaming answer layer:** Displays generated content progressively.
- **Persistence:** Saves settings and user context locally.
- **Privacy controls:** Let the user hide or control the overlay during screen sharing.

## 3.6 How it works — end-to-end

1. The user opens Niro on Windows.
2. Electron creates the desktop overlay and loads the React renderer.
3. The user enables the required audio/input workflow.
4. Speech recognition converts the interviewer's question into text where configured.
5. The context builder combines the question with relevant saved notes, scripts, and project information.
6. The provider abstraction selects the configured local or online AI provider.
7. The selected model generates an answer.
8. The application streams the answer into the overlay.
9. The user reads and uses the assistance while controlling the overlay's visibility.
10. User settings and relevant context are stored locally for later sessions.

## 3.7 Engineering challenges

- **Desktop and web boundary:** Electron's main process and renderer need a controlled communication boundary.
- **Always-on-top overlay:** The app must remain accessible without unnecessarily obstructing the interview.
- **Screen-sharing privacy:** Visibility controls are important when the user shares their screen.
- **Local vs. cloud inference:** Different providers have different setup, latency, and resource requirements.
- **Streaming UI:** Partial model output must be displayed smoothly.
- **Context relevance:** Personal notes and project information should be retrieved selectively rather than dumping all stored context into every prompt.
- **Local persistence:** User settings and context should survive application restarts.
- **Provider abstraction:** Provider-specific logic should not be tightly coupled to UI components.

## 3.8 Outcome & delivered

The project description and prior context include:

- Windows Electron desktop overlay.
- React/Vite interface.
- Always-on-top application experience.
- AI-provider abstraction.
- Interview context and Knowledge Pocket concepts.
- Streaming answer experience.
- Multi-script teleprompter.
- Provider/API settings.
- Privacy and hide controls.
- Local AI runtime and speech-recognition integrations in the described architecture.

**[VERIFY]** Confirm actual local Whisper, GGUF inference, each cloud provider, and persistent-storage implementation in the current code before describing them as fully delivered.

## 3.9 Results in action

**Reserved for real evidence:**

- Niro desktop overlay.
- Live transcript.
- Streaming answer.
- Knowledge Pocket retrieval.
- Teleprompter scripts.
- Provider settings.
- Screen-sharing hide/show behavior.

---

# 4. API Rate Limiter / API RateGuard — Backend Traffic Protection

**Repository:** https://github.com/sravananil/api-rate-limiter  
**Category:** Backend infrastructure / API reliability / Redis

## 4.1 Problem — Before

Public APIs can receive too many requests from one client or identity in a short period.

Without rate limiting, a service can experience:

- Excessive traffic from a single client.
- Resource exhaustion.
- Unfair usage between clients.
- Increased latency for legitimate users.
- Abuse of expensive endpoints.
- Reduced service availability.

A rate limiter provides a controlled request budget and rejects requests that exceed the configured policy.

## 4.2 What I built

API RateGuard is described as an API rate-limiting service that uses Redis-backed fixed-window request counting.

The core responsibility is to check a client's request count against a configured limit within a time window and decide whether to allow or reject the request.

**Algorithm accuracy:** The prior repository review described the implemented approach as a Redis fixed-window limiter. Do not claim Token Bucket or Sliding Window implementation unless the current source code proves it.

### My contribution

The available project summary supports describing work on the API rate-limiting implementation and Redis-backed request control. Exact middleware, authentication, deployment, dashboard, and test contributions need confirmation from the current repository.

## 4.3 Technology stack

| Technology | Role |
|---|---|
| Python | Implements backend rate-limiting logic. **[VERIFY]** |
| Redis | Stores request counters and expiration state. |
| Fixed-window algorithm | Limits requests within a defined time interval. |
| API framework | Exposes or protects API endpoints. **[VERIFY exact framework]** |
| Docker | Packages services where configured. **[VERIFY]** |
| Pytest | Tests rate-limit behavior where configured. **[VERIFY]** |

## 4.4 System architecture

```mermaid
flowchart TD
    CLIENT[API Client] --> API[Protected API Endpoint]
    API --> MW[Rate Limit Middleware / Dependency]
    MW --> KEY[Build Client or Identity Key]
    KEY --> REDIS[(Redis Counter + Expiry)]
    REDIS --> CHECK{Request Count Within Limit?}
    CHECK -->|Yes| INC[Increment / Update Counter]
    INC --> APP[Application Handler]
    APP --> RESP[Normal API Response]
    CHECK -->|No| REJECT[Reject Request]
    REJECT --> HTTP[HTTP 429 Too Many Requests]
```

## 4.5 Architecture explained

- **API client:** Sends requests to a protected endpoint.
- **Rate-limit middleware/dependency:** Intercepts the request before the business handler.
- **Identity/key builder:** Determines which client or identity should share a request budget. **[VERIFY exact identity strategy]**
- **Redis:** Stores the request count and expiry information.
- **Fixed-window decision:** Checks whether the count is within the configured limit for the current time window.
- **Application handler:** Receives requests that pass the rate-limit check.
- **429 response:** Rejects requests that exceed the allowed budget.

## 4.6 How it works — end-to-end

1. A client sends a request to a protected API.
2. The rate-limiting layer identifies the client or configured rate-limit key.
3. The system reads the corresponding counter from Redis.
4. The fixed-window policy checks the current request count.
5. If the request is within the limit, the counter is updated and the request continues.
6. If the limit has been exceeded, the request is rejected.
7. The client receives an HTTP `429 Too Many Requests` response.
8. When the window expires, Redis expiry allows the counter to reset for the next window.

**[VERIFY]** Confirm whether the implementation uses an atomic Redis operation, Lua script, transaction, or another approach before making concurrency guarantees.

## 4.7 Engineering challenges

- **Shared state:** Multiple API workers need to observe a common request count; Redis provides shared counter storage.
- **Window expiry:** Counter lifetime must match the configured rate-limit window.
- **Client identification:** The key strategy determines whether limits apply per IP, user, API key, or another identity.
- **Concurrency:** Simultaneous requests can race if read/update operations are not atomic.
- **Failure behavior:** The service needs an explicit policy for Redis outages. **[VERIFY]**
- **Correct HTTP behavior:** Rejected requests should return a clear rate-limit response and, where implemented, useful retry metadata.

## 4.8 Outcome & delivered

The available project summary identifies Redis-backed fixed-window rate limiting as the core implementation.

**[VERIFY]** Add exact limits, endpoint coverage, concurrency guarantees, response headers, test counts, deployment details, and benchmark results only after checking source code and tests.

## 4.9 Results in action

**Reserved for real evidence:**

- API request examples.
- Requests allowed within the configured window.
- HTTP 429 response after the limit is exceeded.
- Redis counter/expiry inspection.
- Automated test or concurrency demonstration.

---

# 5. OpticGlide — Real-Time Speech-to-Visual AI Teaching Assistant

**Repository:** https://github.com/sravananil/optic-glide  
**Category:** AI application / speech interaction / visual education

## 5.1 Problem — Before

When a teacher explains a complex concept, speech alone may not be enough for students to understand it.

A teacher may need to manually search for images, open slides, draw diagrams, or switch between applications while explaining.

These interruptions break the flow of teaching.

## 5.2 What I built

OpticGlide is an AI-assisted teaching and presentation interface designed to turn spoken explanations into structured educational visuals.

The documented interface includes:

- Speech input and live transcription.
- AI-assisted topic understanding.
- Structured educational content.
- Knowledge-node visualization.
- Adaptive short, medium, and long content templates.
- Image presentation.
- Fullscreen blackboard mode.
- Voice-triggered interactions.
- Previous-topic restoration.

The key design principle is to convert AI output into structured data and let application-controlled React components render the interface, rather than rendering arbitrary model-generated HTML.

### My contribution

The available repository summary describes work on the educational visualization interface, structured AI response handling, adaptive templates, node-based topic history, and visual interactions.

**[VERIFY]** The prior discussion also mentioned a broader architecture involving FastAPI, CodeLlama, Ollama, RAG, Apify, and Pydantic. Confirm each integration in the current code before presenting it as active or completed.

## 5.3 Technology stack

| Technology | Role |
|---|---|
| React | Builds the interactive teaching interface. |
| TypeScript | Defines structured content and component data. |
| Vite | Runs and bundles the frontend. |
| Framer Motion | Animates interface transitions. |
| SVG | Draws knowledge-node connections. |
| Python | Supports backend processing where configured. **[VERIFY]** |
| FastAPI | Provides API functionality in the described architecture. **[VERIFY]** |
| CodeLlama / Ollama | Local model architecture discussed in project context. **[VERIFY]** |
| RAG | Retrieves relevant context in the described architecture. **[VERIFY]** |
| Pydantic | Validates structured data in the described architecture. **[VERIFY]** |
| Apify | External retrieval integration discussed in project context. **[VERIFY]** |

## 5.4 System architecture

```mermaid
flowchart TD
    INPUT[Teacher Speech or Text] --> AUDIO[Audio Processing / Transcription]
    AUDIO --> CONTEXT[Topic and Context Processing]
    CONTEXT --> RET[Knowledge Retrieval]
    RET --> AI[AI Content Generation]
    AI --> VALIDATE[Structured Response Validation]
    VALIDATE --> RENDER[React Template Renderer]
    RENDER --> SHORT[Short Template]
    RENDER --> MEDIUM[Medium Template]
    RENDER --> LONG[Long Template]
    RENDER --> NODES[Knowledge Nodes and Topic History]
    RENDER --> IMAGE[Educational Images / Visual Content]
    NODES --> RESTORE[Restore Earlier Topic]
```

## 5.5 Architecture explained

- **Input layer:** Receives teacher speech or typed content.
- **Audio processing:** Converts speech to text where the speech integration is enabled.
- **Context processing:** Identifies the subject and prepares relevant context.
- **Retrieval:** Finds supporting knowledge where the retrieval integration is enabled.
- **AI generation:** Produces structured educational content.
- **Validation:** Checks the response against the expected data structure.
- **Template renderer:** Selects a short, medium, or long content layout using content-weight information.
- **Knowledge nodes:** Shows the current topic and previous topics as connected visual nodes.
- **Image display:** Shows relevant educational visuals and supports fullscreen presentation.
- **Topic restoration:** Lets the user return to an earlier topic.

## 5.6 How it works — end-to-end

1. The teacher speaks or enters a topic.
2. Speech is transcribed where speech recognition is enabled.
3. The application identifies the topic and prepares context.
4. Relevant knowledge is retrieved where configured.
5. The AI generates structured educational content.
6. The response is validated.
7. The renderer selects the appropriate content template.
8. React displays the explanation, facts, and visual material.
9. The knowledge-node history is updated.
10. The teacher can revisit earlier topics or use fullscreen presentation.

## 5.7 Engineering challenges

- **Structured model output:** Model responses need predictable fields before they can drive UI components.
- **Adaptive layouts:** Different amounts of content need different templates.
- **Topic history:** Nodes, links, and positions must remain synchronized.
- **State restoration:** Selecting a previous topic must restore the relevant content.
- **Image handling:** Visuals need stable aspect ratios and graceful error handling.
- **Voice-triggered actions:** Voice commands must map to controlled application actions.
- **Separation of AI and UI:** Model output should describe content; application code should own rendering and interaction.

## 5.8 Outcome & delivered

The available repository summary describes:

- React/TypeScript educational interface.
- Structured response handling.
- Three adaptive content templates.
- Dynamic template selection.
- Knowledge-node visualization.
- SVG connections.
- Previous-topic restoration.
- Image display and fallback handling.
- Fullscreen blackboard interactions.
- Animated transitions and application states.

**[VERIFY]** Confirm the final active speech-recognition, backend, model, and retrieval integrations.

## 5.9 Results in action

**Reserved for real evidence:**

- Live speech/transcript.
- Generated educational visual.
- Short/medium/long template examples.
- Knowledge-node graph.
- Previous-topic restoration.
- Fullscreen blackboard demonstration.

---

# 6. SpotifyCares AI Support Agent — Retrieval-Grounded Customer Support with Safe Escalation

**Repository:** https://github.com/sravananil/SpotifyCares-AI-Support-Agent  
**Category:** NLP / RAG / support automation / safety evaluation

## 6.1 Problem — Before

Customer support teams receive large volumes of messages. Some requests are repetitive and straightforward, while others involve payments, account access, or potentially sensitive situations.

A basic chatbot can generate generic or unsupported answers and may attempt to automate cases that should be reviewed by a human.

The system needs to distinguish routine support from risky or uncertain cases.

## 6.2 What I built

SpotifyCares AI Support Agent is a customer-support automation workflow designed around the `@SpotifyCares` support use case.

It combines:

- Intent classification.
- Semantic retrieval from historical support conversations.
- Intent-aware reranking.
- Evidence-grounded reply generation.
- A deterministic safety gate.
- Human escalation routing.
- An evaluation framework and proof dashboard.

The central principle is:

**Generating a response does not automatically authorize the system to send it.**

### My contribution

The project repository summary describes an integrated workflow connecting classification, retrieval, generation, safety decisions, routing, and evaluation.

- Implemented the intent-classification stage using TF-IDF and Logistic Regression.
- Built a hybrid retrieval workflow using semantic embeddings and intent reranking.
- Integrated evidence-grounded reply generation.
- Implemented deterministic safety and escalation decisions.
- Built evaluation and dashboard functionality.

**[VERIFY]** Confirm the current source files and exact ownership of every module before publishing contribution claims.

## 6.3 Technology stack

| Technology | Role |
|---|---|
| Python | Implements the support pipeline. |
| Flask | Provides backend/dashboard API functionality. |
| scikit-learn | Implements TF-IDF and Logistic Regression classification. |
| Sentence Transformers | Generates semantic embeddings. |
| all-MiniLM-L6-v2 | Encodes historical support messages into vectors. |
| RAG | Retrieves relevant historical support evidence. |
| LLM provider | Generates support replies grounded in retrieved evidence. |
| Ollama | Runs the local evaluation model. |
| Gemma 3 4B | Evaluates generated responses in the documented evaluation setup. |
| Pandas | Processes datasets and evaluation results. |
| Pytest | Tests application behavior. |
| HTML/CSS/JavaScript | Builds the proof dashboard. |
| Pydantic | Structures and validates data where used. |

## 6.4 System architecture

```mermaid
flowchart TD
    MSG[Customer Message] --> CLS[Intent Classifier]
    CLS --> RET[Hybrid RAG Retriever]
    CORPUS[(Historical Support Conversations)] --> RET
    RET --> RERANK[Intent-Aware Reranking]
    RERANK --> GEN[Grounded Reply Generator]
    GEN --> SAFETY[Deterministic Safety Gate]
    SAFETY --> ROUTE{Routing Decision}
    ROUTE -->|Safe| AUTO[Auto-handle Candidate]
    ROUTE -->|Risky / Uncertain| HUMAN[Human Escalation]
    AUTO --> LOG[Decision and Evidence Log]
    HUMAN --> LOG
    LOG --> DASH[Proof Dashboard]
    LOG --> EVAL[Evaluation Engine]
    EVAL --> JUDGE[Optional LLM Judge]
```

## 6.5 Architecture explained

- **Intent classifier (`intent_classifier.py`):** Converts incoming text into TF-IDF features and predicts the support intent using Logistic Regression.
- **Hybrid retriever (`retriever.py`):** Uses MiniLM embeddings for semantic similarity and intent-based reranking to retrieve relevant historical support resolutions.
- **Reply generator (`reply_generator.py`):** Generates a structured response using retrieved evidence.
- **Safety gate (`safety_gate.py`):** Applies deterministic checks to decide whether the response is suitable for automation.
- **Routing (`routing.py`):** Selects automatic handling or human escalation and records the reason.
- **Support agent (`support_agent.py`):** Coordinates the end-to-end workflow.
- **Evaluation engine:** Measures classification and routing behavior against labelled examples.
- **LLM judge:** Provides supplementary response-quality assessment; it is not the same as human ground truth.
- **Dashboard:** Displays example inputs, generated responses, evidence, and routing outcomes.

## 6.6 How it works — end-to-end

1. A customer sends a support message.
2. The intent classifier predicts the message category.
3. The retriever searches historical support conversations.
4. Semantic similarity and intent information rank the retrieved examples.
5. The reply generator creates a response grounded in retrieved evidence.
6. The safety gate evaluates whether the response is suitable for automation.
7. The routing layer selects automatic handling or human escalation.
8. The system records the response, evidence, and routing decision.
9. The dashboard displays the result.
10. The evaluation framework measures system performance.

## 6.7 Engineering challenges

- **Intent overlap:** Similar messages may belong to different support categories.
- **Noisy historical data:** Historical replies may be generic or fail to resolve the original issue.
- **Retrieval relevance:** Similar wording does not guarantee that a historical resolution is appropriate.
- **Grounding:** The reply should not invent policies that are absent from the retrieved evidence.
- **Safety/coverage trade-off:** More conservative rules can reduce unsafe automation but increase unnecessary escalation.
- **Evaluation limitations:** An LLM judge is not equivalent to human review and may introduce its own bias.

## 6.8 Outcome & delivered

The repository summaries record:

- Seven-class intent classification.
- Hybrid semantic RAG retrieval.
- Historical support-resolution search.
- Grounded reply generation.
- Four-phase deterministic safety gate.
- Human escalation routing.
- Interactive proof dashboard.
- Human-labelled evaluation dataset.
- Local LLM-as-a-judge evaluation.
- Automated tests.

### Recorded evaluation figures — verify against the latest run

A previous repository review recorded the following results on a 200-case human-labelled evaluation set:

| Metric | Recorded value |
|---|---:|
| Routing accuracy | 73% |
| Escalation recall | 89.6% |
| Escalation precision | 75.2% |
| Passing unit tests | 22 |

The same review recorded 45% final-model intent accuracy and a separate LLM-judge evaluation on 83 cases.

**Interpretation:** Do not call 73% routing accuracy the intent-classification accuracy. Keep the metrics and their evaluation sets distinct. Re-run the evaluation before publishing these numbers.

## 6.9 Results in action

**Reserved for real evidence:**

- Customer support query.
- Predicted intent.
- Retrieved historical evidence.
- Generated reply.
- Safety-gate decision.
- Auto-handle vs. human escalation.
- Evaluation dashboard.

---

# 7. PayLoop — Deterministic Payment Recovery Decision System

**Repository:** https://github.com/sravananil/PayLoop-Deterministic-Payment-Recovery-Decision-System  
**Category:** Backend engineering / fintech / deterministic decision systems

## 7.1 Problem — Before

Recurring payments can fail for different reasons:

- Temporary bank or gateway timeouts.
- Insufficient funds.
- Expired cards or payment credentials.
- Cancelled subscriptions.
- Revoked mandates.
- Gateway-wide incidents.

A simplistic recovery workflow may retry every failed payment after a fixed delay.

That can cause pointless retries, duplicate operations, unnecessary gateway traffic, or attempts to charge a customer when the subscription or mandate is no longer valid.

## 7.2 What I built

PayLoop is a deterministic payment recovery decision system designed to evaluate payment-failure context before recommending or allowing a recovery action.

It separates three responsibilities:

1. **Decision:** Determine the recommended recovery action.
2. **Policy:** Check whether that action is allowed.
3. **Execution:** Control whether an external payment operation can actually happen.

The system includes Agent V2, a failure-reason-aware deterministic strategy, MerchantPolicy, webhook handling, a background Shadow Worker, an execution gateway, persistence, and a monitoring dashboard.

Shadow Mode allows the recovery workflow to be exercised without making real payment execution calls.

### My contribution

The project documentation describes work on:

- Deterministic recovery decision logic.
- Failure-reason-aware decision handling.
- MerchantPolicy safety enforcement.
- Razorpay webhook processing.
- Idempotent event ingestion.
- Background recovery processing.
- Shadow Mode and execution interception.
- State persistence and audit/decision history.
- Monitoring dashboard and automated tests.

**[VERIFY]** Check the latest repository for the exact status of each component and the current test count.

## 7.3 Technology stack

| Technology | Role |
|---|---|
| Python 3.12 | Implements backend and recovery logic. |
| FastAPI | Exposes payment and recovery APIs. |
| Pydantic | Validates and structures domain data. |
| React | Builds the monitoring dashboard. |
| TypeScript / JavaScript | Implements frontend logic. |
| Vite | Builds and runs the frontend. |
| SQLite | Persists payment and recovery state. |
| Razorpay | Provides payment infrastructure and webhook events. |
| Pytest | Tests recovery, policy, and concurrency behavior. |
| Docker | Packages the application environment. |

## 7.4 System architecture

```mermaid
flowchart TD
    GATEWAY[Razorpay Gateway] --> WH[FastAPI Webhook Handler]
    WH --> VERIFY[HMAC Signature Verification]
    VERIFY --> NORMALIZE[Event Normalization]
    NORMALIZE --> DB[(SQLite Persistence)]
    DB --> WORKER[Background Shadow Worker]
    WORKER --> ADAPTER[Razorpay Adapter / Failure Analysis]
    ADAPTER --> AGENT[Agent V2 Deterministic Strategy]
    AGENT --> POLICY[MerchantPolicy Safety Firewall]
    POLICY --> EXEC[Execution Gateway]
    EXEC --> MODE{Shadow Mode?}
    MODE -->|Enabled| SIM[Intercept / Simulate]
    MODE -->|Disabled| REAL[Permitted Gateway Operation]
    SIM --> STATE[Update Recovery State and Audit]
    REAL --> STATE
    GATEWAY -. Later webhook confirmation .-> WH
    STATE --> DB
    DB --> API[Dashboard API]
    API --> UI[React Monitoring Dashboard]
```

## 7.5 Architecture explained

- **Webhook handler:** Receives payment, subscription, and mandate events and verifies HMAC signatures.
- **Event normalization:** Converts gateway-specific payloads into internal domain objects.
- **SQLite persistence:** Stores events and recovery cases and supports idempotent event ingestion.
- **Background Shadow Worker:** Polls and processes open recovery cases independently of the incoming webhook request.
- **Razorpay Adapter:** Maps gateway-specific failure information into internal failure categories.
- **Agent V2:** Evaluates failure category, payment history, mandate state, subscription state, and gateway incident context to recommend a deterministic action.
- **MerchantPolicy:** Independently checks whether the proposed action is allowed under safety and merchant rules.
- **Execution Gateway:** Controls outbound operations and provides a boundary for execution.
- **Shadow Mode:** Intercepts execution so the workflow can be tested without moving real money.
- **Audit/state layer:** Persists recovery state and the reasoning/history associated with decisions.
- **Dashboard:** Displays payment events, cases, decisions, and audit information.

## 7.6 How it works — end-to-end

1. A payment fails and the gateway sends a webhook.
2. FastAPI receives the event.
3. The handler validates the webhook signature.
4. The adapter/normalizer converts the raw event into an internal representation.
5. SQLite records the event while preventing duplicate ingestion.
6. The background worker finds an open recovery case.
7. Failure analysis determines the relevant failure category and context.
8. Agent V2 recommends an action such as retry, wait, request customer action, or stop recovery.
9. MerchantPolicy checks whether the action is allowed.
10. The execution gateway receives the authorized action.
11. In Shadow Mode, the action is intercepted or simulated instead of being sent as a real payment operation.
12. The system updates recovery state and records the decision history.
13. Later webhook events can reconcile the payment state.
14. The dashboard displays the case and its decision history.

## 7.7 Engineering challenges

- **Duplicate webhooks:** The same event may arrive more than once. Unique event identifiers and idempotent ingestion help prevent duplicate processing.
- **Out-of-order events:** Events can arrive in an order different from the real-world sequence. Reconciliation logic is needed to avoid stale state.
- **Concurrent workers:** Multiple workers can contend for the same recovery case. Database transactions and constraints help protect state transitions.
- **Unsafe retries:** The decision engine must be separated from the final execution authorization.
- **Merchant-specific policy:** A recommended action must still pass an independent policy check.
- **Testing without real payments:** Shadow Mode enables workflow testing without physically executing payment operations.
- **Explainability:** A decision timeline makes it possible to understand why an action was recommended, allowed, blocked, or simulated.

## 7.8 Outcome & delivered

The repository summary describes:

- Deterministic Agent V2 decision engine.
- Failure-reason-aware recovery strategy.
- MerchantPolicy safety firewall.
- Razorpay webhook integration.
- HMAC signature verification.
- Idempotent event ingestion.
- Out-of-order event reconciliation.
- Background Shadow Worker.
- Execution Gateway.
- Shadow Mode.
- SQLite persistence.
- Causal decision timeline.
- React monitoring dashboard.
- Automated safety and concurrency tests.

### Recorded test result — verify against current repository

A previous review of the README recorded **177 passing Pytest tests**. Re-run the current test suite before publishing this number.

**Important:** Agent V2 is a deterministic rule-based decision engine, not a generative LLM agent. Shadow Mode is not evidence of real payment execution.

## 7.9 Results in action

**Reserved for real evidence:**

- Payment failure webhook.
- Recovery case creation.
- Agent V2 decision.
- MerchantPolicy allow/block result.
- Shadow Mode execution interception.
- Recovery state and audit timeline.
- Monitoring dashboard.

---

# Cross-project portfolio summary

| Project | Main problem domain | Engineering focus |
|---|---|---|
| ShortLoom.ai | Long videos are time-consuming to turn into short clips | Full-stack workflows, asynchronous jobs, media processing |
| JOURNI.ai | Travel plans can violate constraints and geographic/time feasibility | Deterministic algorithms, scheduling, validation, repair |
| Niro.ai | Interview support is fragmented across tools and notes | Desktop application, IPC, AI provider abstraction, local context |
| API RateGuard | Uncontrolled API traffic can affect reliability and fairness | Redis-backed fixed-window rate limiting |
| OpticGlide | Speech-only teaching can make complex topics harder to understand | Structured AI content, adaptive visual rendering |
| SpotifyCares | Generic support automation can hallucinate or mishandle risky cases | NLP, hybrid RAG, deterministic safety and escalation |
| PayLoop | Blind payment retries can be unsafe or wasteful | Deterministic recovery, policy enforcement, idempotency |

## Suggested POW page structure

Use the same reusable case-study page layout for all projects. Only the project data and diagrams should change.

```text
POW
├── Project Navigation (left sidebar)
│   ├── ShortLoom.ai
│   ├── JOURNI.ai
│   ├── Niro.ai
│   ├── API RateGuard
│   ├── OpticGlide
│   ├── SpotifyCares AI Support Agent
│   └── PayLoop
│
└── Selected Project (main content)
    ├── Project title, category, GitHub link
    ├── Overview
    ├── 01. The Problem — Before
    ├── 02. What I Built / My Contributions
    ├── 03. Technology Stack (compact technology tiles)
    ├── 04. System Architecture (diagram)
    ├── 05. Architecture Explained
    ├── 06. How It Works (end-to-end flow)
    ├── 07. Engineering Challenges
    ├── 08. Outcome & Delivered
    └── 09. Results in Action (real images/videos)
```

## Instructions for AI assistants using this file

When answering questions about these projects:

1. Treat this document as a project knowledge base, not as permission to invent missing implementation details.
2. Prefer exact source code and current README content over older summaries.
3. Preserve the distinction between implemented and planned/experimental features.
4. Explain technical concepts in clear, interview-friendly language without removing important engineering detail.
5. When asked about personal contribution, use the contribution section for the relevant project and flag anything that still needs verification.
6. Do not claim metrics unless they are explicitly recorded and the evaluation context is included.
7. For architecture explanations, explain both the component's responsibility and how data moves to the next component.
8. For portfolio writing, use first-person ownership only where the contribution is supported.
9. Keep the technology stack concise: technology name plus its specific role.
10. Keep the Results in Action section as a placeholder until real screenshots, videos, or demo evidence are supplied.

---

**End of project knowledge base.**
