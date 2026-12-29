# MASTER BUILD PLAN — UTSAV JHA
**Project:** *The Universe of Utsav — From Nepal to the World*  
**Type:** Interactive Cinematic Personal Portfolio  
**Document Purpose:** Professional Creative Brief + Complete Implementation Blueprint for Antigravity Code  
**Target Stack:** Static HTML5 · CSS3 · Vanilla JavaScript · GSAP + ScrollTrigger · Lenis (CDN) · `/assets` (relative paths)  
**Identity Reference Asset:** `./Media/utsavpic.jpeg`  
**Status:** Draft for Approval (No code written yet)

---

> [!IMPORTANT]
> **Editorial Integrity & Anti-Fabrication Policy**  
> Everything in this portfolio must remain honest, grounded, and faithful to Utsav Jha's real journey. Do **not** invent awarding authorities, rankings beyond what is confirmed, professional employment history, client logos, arbitrary skill percentages, fake GitHub metrics, or unverified project capabilities. Missing items (email, LinkedIn, Instagram, PDF resume, certificate scans, and exact README details from GitHub) are explicitly flagged as configurable placeholders or scheduled for direct inspection from `https://github.com/Utsav-Jha07` before coding.

> [!NOTE]
> **Resolving Two Minor Brief Tensions (Confirm Before Build)**  
> 1. **Tech Stack:** Your original instruction mandates a pure static site (`index.html`, `style.css`, `script.js`, `/assets`, GSAP, ScrollTrigger, Lenis via CDN, **no React/Next.js/frameworks**). Your pasted Q5 brief mentioned React/Vite/Three.js/Tailwind. This plan uses the **pure static stack** and implements the interactive glowing 3D hero particle sphere using **zero-framework Canvas 2D / WebGL shaders** (with optional lightweight vanilla Three.js CDN only if desired).  
> 2. **Video Structure & Truncated Q12 Prompt:** In Q11 you asked for **3 separate videos showing different things**; Q12 ended mid-sentence after Scene 01 (`"The portal introduces the..."`) and described a continuous journey. This plan bridges both cleanly: **3 distinct 10-second 1080p clips** that showcase separate chapters (Origin, Builder, Horizon) **while sharing matching particle/portal entry-and-exit frames** so scrolling through the site feels like one cohesive cinematic universe.

---

# PART 1: CREATIVE BRIEF

## 1. Website Overview

**The Universe of Utsav** is an award-worthy, Awwwards-caliber interactive digital portfolio for **Utsav Jha** — a Computer Science and Engineering undergraduate from Nepal studying at **Delhi Technological University (DTU), India** on the prestigious **ICCR Scholarship**.

Rather than presenting a conventional student resume or grid of generic cards, the site unfolds like an intimate, futuristic sci-fi short film that visitors steer with their scroll wheel. It moves smoothly across three acts:

1. **Where I Started** — Academic excellence (4.0/4.0 GPA, top position in Nepal's Grade 10 board exams), Young Scientist Award, Red Cross leadership, and Eco Club roots in Nepal.
2. **What I Am Building Today** — Exploring AI, Machine Learning, Python, C++, and full-stack web engineering at DTU, participating in Neural AI, and shipping practical software projects (*Text To Speech* and *Bakeora*).
3. **Where I Aspire to Go** — Combining technology, curiosity, sustainability, and human impact to build products that matter.

**Central Tagline:** *"From Nepal to the world. Not just learning what's possible, but building it."*  
**Hero Line:** *"Curious by nature. Building by choice."*  
**Core Ethos:** *"I am not here to show a finished story. I am here to document the process of building one."*

---

## 2. Core Positioning

| Dimension | Strategic Definition |
| :--- | :--- |
| **Who It's For** | Tech companies, recruiters, internship leads, hackathon collaborators, research mentors, fellow student builders, and scholarship/community peers. |
| **What Utsav Helps People Do** | Turn real-world problems into clean web experiences and explore practical AI/ML solutions — proving his capabilities *through* the craft of the portfolio itself. |
| **Why It Exists** | To serve as a living proof-of-work hub — a single link companies and people can visit to immediately experience Utsav's curiosity, technical range, accomplishments, and trajectory. |
| **Key Differentiator** | Rare blend of **rigorous academic foundation** (4.0 GPA, ICCR Scholar, Young Scientist Award), **hands-on engineering exploration** (AI/ML + Web Dev), and **grounded human leadership** (Red Cross President, Hostel Sustainability Secretary) — told with playful futuristic craft instead of ego or buzzwords. |
| **Competitive Tone** | Not a corporate SaaS clone, not a flashy cyberpunk cliché, not a dry PDF resume. Think **calm cosmic curiosity** meets **tactile digital playground**. |

---

## 3. Brand Personality

Utsav's digital identity sits at the intersection of **futuristic precision** and **playful wonder**:

- **Curious** — Asks *how* and *why*; treats learning as exploration, not a checklist.
- **Grounded & Honest** — Proud of real milestones without pretending to have figured everything out.
- **Playfully Futuristic** — Subtle orbital micro-interactions, responsive particle fields, magnetic buttons, tactile card tilts, and clever easter-egg tooltips — refined enough for a senior engineer, joyful enough to make visitors smile.
- **Builder-First** — Every claim connects to something tangible (code, community initiatives, academic milestones).
- **Human & Purpose-Driven** — Cares about sustainability, mental well-being, community health, and technology that serves people.

**Voice & Copywriting Guidelines:**
- Short, punchy headlines with confident rhythm and crisp contrast.
- First-person, warm, direct prose — never third-person corporate bio speak.
- Avoid filler words (*"passionate ninja," "10x developer," "leveraging synergies," "cutting-edge guru"*).
- Frame technical skills as **active exploration & toolkit**, never inflated mastery percentages.

---

## 4. Visual Direction

**Concept:** *Deep-Space Observatory meets Himalayan Twilight.*  
Midnight void canvases let electric blue and vibrant violet light feel intentional, optical, and cinematic — never noisy or neon-soaked. Hairline frosted glass panels, soft silver-white typography, subtle animated film grain, and responsive volumetric glows create real spatial depth.

**Core Visual Motifs:**
1. **The Living Sphere / Particle Universe:** A glowing interactive particle sphere in the hero that gently orbits, breathes, and reacts to cursor velocity and scroll depth — symbolizing a mind forming connections across code, AI, and the world.
2. **Altitude & Horizon Lines:** Minimal topographic/orbital SVG arcs subtly nodding to the Himalayan skyline and planetary trajectories without falling into literal clipart.
3. **Optical Glass Surfaces:** Ultra-sparing glassmorphism (`backdrop-filter: blur(18px)`) with 1px inner specular borders for key interactive cards, navigation pill, and achievement modals.
4. **Cinematic Grain & Vignette:** A whisper-quiet SVG noise overlay (`opacity: 0.032`) gives digital gradients the tactile depth of 35mm cinema.
5. **Playful Micro-Delight:** Interactive cursor halo (desktop only), magnetic CTA pulls, soft spring-based hover tilts on project & achievement cards, and a subtle "flight coordinate / chapter" progress rail on the side (`01 · ORIGIN → 05 · CONTACT`).

---

## 5. Higgsfield Seedance 2.0 Asset Generation

All cinematic video clips are generated in **Higgsfield Seedance 2.0** and saved inside `./assets/videos/` using relative paths.

### Mandatory Identity Reference
- **Reference File:** `./Media/utsavpic.jpeg`
- **How to Apply:** Attach `./Media/utsavpic.jpeg` as the primary **Character / Subject Identity Reference** in every generation featuring Utsav.
- **Identity Lock Traits (Preserve Faithfully):** Young South Asian man in his late teens/early twenties; neat short black hair parted subtly to the side; thin dark rectangular eyeglasses; light mustache and clean jawline; warm, calm, intelligent expression; natural skin tone and medium-slim build. Do **not** alter facial structure, remove glasses, exaggerate age, or substitute a generic model.
- **Wardrobe Continuity Note:** Upgrade casually from the home polo in the reference photo into a sleek, minimalist **matte charcoal/obsidian crewneck or tailored tech jacket** (clean silhouette, zero logos, subtle blue/violet rim-light friendly fabric) so he fits naturally into the dark futuristic aesthetic while remaining unmistakably Utsav.

### Technical Export Specifications
| Parameter | Specification |
| :--- | :--- |
| **Model** | Higgsfield Seedance 2.0 |
| **Resolution** | `1920 × 1080` (1080p, 16:9 widescreen) |
| **Duration** | `8–12 seconds` per clip (`10s` sweet spot for smooth scroll scrubbing) |
| **Frame Rate** | `24 fps` (cinematic) or `30 fps` (extra-smooth scrub responsiveness) |
| **Encoding for Web** | H.264 `.mp4` (keyframe interval `GOP = 1` or every `0.25–0.5s` via FFmpeg `-g 6 -movflags +faststart` for buttery instant scroll scrubbing!) + optional `.webm` fallback |
| **Audio** | Strip audio tracks (`-an`) for fast, silent autoplay/scrub delivery |
| **Target File Size** | `4–8 MB` per compressed 1080p clip (`CRF 24–28`) |
| **Fallback Assets** | Extract high-res frame-001 `.webp` poster images for instant First Contentful Paint (`./assets/images/scene-0X-poster.webp`) |

> [!TIP]
> **Optional Image Sequence Upgrade:** For ultra-precision Safari/iOS scrubbing, each 10s clip can be extracted into 120–150 lightweight WebP frames (`./assets/frames/scene-01/frame_0001.webp`) painted onto a `<canvas>` — or use GOP-optimized MP4 `<video>` scrubbing on desktop with seamless animated poster fallback on data-saver / low-power mobile devices.

### Optional Supporting Still Assets (Higgsfield Image / Manual Upload)
| File Path | Purpose | Source |
| :--- | :--- | :--- |
| `./assets/images/scene-01-poster.webp` | Instant hero/scene-1 fallback poster | Frame 1 of Scene 01 video |
| `./assets/images/scene-02-poster.webp` | Scene 02 fallback poster | Frame 1 of Scene 02 video |
| `./assets/images/scene-03-poster.webp` | Scene 03 fallback poster | Frame 1 of Scene 03 video |
| `./assets/images/portrait-utsav.webp` | Editorial portrait crop for Story / Beyond Code | Processed/graded from `./Media/utsavpic.jpeg` |
| `./assets/images/cert-gpa-placeholder.webp` | Upload slot for Grade 10 4.0 GPA certificate | User upload later |
| `./assets/images/cert-ysa-placeholder.webp` | Upload slot for Young Scientist Award | User upload later |
| `./assets/images/cert-iccr-placeholder.webp` | Upload slot for ICCR Scholarship letter | User upload later |
| `./assets/images/project-bakeora.webp` | Real screenshot of Bakeora web app | Captured/pulled from GitHub repo |
| `./assets/images/project-tts.webp` | Real UI visual / code-stage preview of Text To Speech | Captured/pulled from GitHub repo |

---

## 6. Three Cinematic Scenes

Three distinct **10-second 1080p Higgsfield Seedance 2.0 clips** — each showcasing a different chapter of Utsav's story, **visually linked** by the shared color grade (`#080B14` void, `#367BFF` electric blue, `#8B5CF6` vibrant violet) and a subtle recurring particle motif so they work both independently and as one continuous voyage.

---

### SCENE 01 — *THE ORIGIN: WHERE EVERYTHING BEGINS*
- **File:** `./assets/videos/scene-01-origin.mp4` (`10s`, 1080p)
- **Website Placement:** Opening Scroll-Scrub Showcase right after/integrated beneath the Hero introduction
- **Identity Reference:** `./Media/utsavpic.jpeg`
- **Narrative Beat:** Darkness → Particle Planet → Himalayan Sunrise → Utsav Standing Calmly → Golden 4.0 Academic Medal → Particle Pathway to a Glowing Portal
- **Seedance 2.0 Prompt:**
  > *Cinematic 10-second sci-fi realism sequence, 16:9, 24fps, ultra-detailed 1080p. Starting from pure midnight black (#080B14), a single electric-blue (#367BFF) glowing particle ignites and rapidly attracts thousands of luminous blue and violet (#8B5CF6) stardust particles forming a sleek rotating wireframe-particle globe. Smooth continuous camera glide dives through wispy silver-blue clouds toward a dramatic, misty Himalayan mountain range at blue-hour sunrise with subtle cool gold rim light. The camera settles low over a mirror-like obsidian reflective floor revealing the exact young South Asian man from the reference image (./Media/utsavpic.jpeg — preserving exact face, short neat dark hair, thin dark rectangular eyeglasses, light mustache, calm intelligent expression), wearing a minimal matte charcoal tech crewneck jacket, standing relaxed with subtle confidence facing slightly toward camera. Beside him, a minimalist brushed-gold geometric academic medallion rises smoothly from the dark surface, rotates gently catching electric-blue and sunrise reflections, then dissolves into thousands of shimmering blue-violet particles streaming forward toward a glowing circular horizon portal. Photorealistic volumetric lighting, anamorphic shallow depth of field, calm awe-inspiring mood, zero text, zero watermarks, zero logos.*
- **Negative Prompt:** *cartoon, anime, altered face, missing glasses, exaggerated muscles, cheesy superhero pose, harsh neon rainbow, flickering text, subtitles, logos, extra limbs, distorted reflections.*
- **Key Scrub Text Overlays (HTML/GSAP Synced, NOT Baked into Video):**
  - `0%–25%`: `"EVERY JOURNEY BEGINS SOMEWHERE."`
  - `25%–55%`: `"UTSAV JHA — Curious by nature. Building by choice."`
  - `55%–82%`: `"4.0 / 4.0 GPA · Academic Excellence — Nepal"`
  - `82%–100%`: Portal dissolves into the **Stats Strip & Journey Chapter Transition**.

---

### SCENE 02 — *THE BUILDER: CODE, AI & CURIOSITY*
- **File:** `./assets/videos/scene-02-builder.mp4` (`10s`, 1080p)
- **Website Placement:** Sticky Scroll Showcase introducing the **Technology, Skills & Projects** zone
- **Identity Reference:** `./Media/utsavpic.jpeg`
- **Narrative Beat:** Emerging from the Electric-Blue Portal → Nighttime Futuristic Builder Workspace → Floating Minimal Holographic UIs (Code, Neural Graphs, Web Interfaces) → Playful Interaction → Confident Push-In
- **Seedance 2.0 Prompt:**
  > *Cinematic 10-second futuristic editorial shot, 16:9, 24fps, 1080p. Opening through the trailing edge of a glowing electric-blue (#367BFF) and violet (#8B5CF6) particle portal into a sleek, dark minimalist architectural studio at night (#080B14 / #111827). Slow dolly push-in on the exact young South Asian man from the reference image (./Media/utsavpic.jpeg — identical face, neat black hair, thin dark rectangular glasses, light mustache), wearing the same matte charcoal minimalist jacket, seated thoughtfully at a clean dark walnut-and-obsidian desk. Around him float translucent, ultra-clean glassmorphic holographic panes displaying abstract glowing neural network nodes, undulating audio-waveforms (nodding to speech AI), crisp minimalist code syntax lines, and geometric web layout wireframes in electric blue, violet, and crisp silver-white (#E8EDF7). With one relaxed, slightly playful gesture, he gently nudges a glowing floating node that ripples into a constellation of connected points. Soft rim lighting reflects delicately across his glasses. Sophisticated sci-fi realism inspired by Apple keynote films, zero readable gibberish text, zero cheesy sci-fi helmets, zero watermarks.*
- **Negative Prompt:** *messy clutter, neon green matrix rain, altered facial identity, missing eyeglasses, gibberish giant text, stock-photo fake smile, low-poly CGI look, watermark.*
- **Key Scrub Text Overlays (HTML/GSAP Synced):**
  - `0%–35%`: `"FROM NEPAL TO DTU, INDIA."`
  - `35%–70%`: `"LEARNING BY BUILDING — AI, ML & FULL-STACK WEB."`
  - `70%–100%`: Hands off gracefully into the **Interactive Skills Constellation & Featured Projects**.

---

### SCENE 03 — *THE HORIZON: IMPACT, COMMUNITY & WHAT'S NEXT*
- **File:** `./assets/videos/scene-03-horizon.mp4` (`10s`, 1080p)
- **Website Placement:** Atmospheric Transition leading into **Beyond Code, Future Direction & Final CTA**
- **Identity Reference:** `./Media/utsavpic.jpeg`
- **Narrative Beat:** Walking Forward Through a Luminous Obsidian Gallery → Soft Holographic Echoes of Science, Sustainability & Collaboration → Opening to a Vast Starlit Horizon → Calm Hero Pause
- **Seedance 2.0 Prompt:**
  > *Cinematic 10-second tracking shot, 16:9, 24fps, 1080p. Smooth backward gimbal tracking as the exact young South Asian man from the reference image (./Media/utsavpic.jpeg — same face, hair, thin dark rectangular eyeglasses, light mustache, warm approachable confidence), in the matte charcoal minimalist jacket, walks calmly forward down an open, dark obsidian architectural walkway flanked by tall translucent glass monoliths radiating soft electric-blue (#367BFF) and vibrant violet (#8B5CF6) reflections. Subtle abstract visuals glow inside the glass panes: delicate botanical/water-ripple geometry representing sustainability, interconnected human-network constellations representing community leadership, and glowing orbital globes representing global ambition. At the end of the walkway, the ceiling opens onto a breathtaking infinite midnight sky swirling with gentle blue-violet stardust and a faint distant horizon glow. He stops naturally, slightly smiles with quiet optimism, looking out toward the open future as particles drift upward past the lens. Ultra-clean photorealistic cinematography, warm humanity blended with futuristic calm, zero text, zero logos, zero watermarks.*
- **Negative Prompt:** *corporate boardroom, suit-and-tie motivational speaker, harsh strobe lighting, altered identity, distorted walking gait, clutter, lens dirt, watermark, text.*
- **Key Scrub Text Overlays (HTML/GSAP Synced):**
  - `0%–40%`: `"TECHNOLOGY WITH PURPOSE."`
  - `40%–75%`: `"SUSTAINABILITY · LEADERSHIP · COMMUNITY."`
  - `75%–100%`: `"THE NEXT CHAPTER IS BEING WRITTEN."`

> [!NOTE]
> If you have the missing second half of your Q12 prompt saved somewhere else, share it before approving and I will swap your exact Scene 02 / Scene 03 vision directly into these prompts.

---

## 7. Website Structure & Architecture

Single-page scroll-storytelling architecture (`index.html`) with silky anchor navigation, a persistent floating glass pill navbar, and a subtle vertical chapter indicator rail.

```text
00. Preloader               → Tiny particle ignition (0.9s max, skippable) + "Entering Utsav's Universe"
01. Hero Section            → Name, line, interactive 3D particle sphere, 3 highlights, 3 CTAs
02. Scene 01 (Scroll-Scrub) → "The Origin" — Himalayas, reflection, 4.0 GPA medal, portal
03. Animated Stats Strip    → 4.0/4.0 · 1 YSA · 1 ICCR · 2 Projects · 3+ Domains (infinite subtle ticker/counter)
04. Mission Section         → Central manifesto ("Not a finished story — building one in public")
05. Three Pillars Section   → AI & Tech · Software Dev & Projects · Leadership, Academics & Impact
06. Interactive Journey     → 5-Chapter Cinematic Timeline (Nepal → DTU → Tech → Leadership → Next)
07. Academic Achievements   → 3 interactive glass cards w/ certificate lightbox & upload slots
08. Scene 02 (Scroll-Scrub) → "The Builder" — Night studio, floating neural/web interfaces
09. Tech & Skills Universe  → Interactive node-cloud / orbital filter (NO progress bars or fake %)
10. Featured Projects       → Text To Speech & Bakeora (+ real GitHub inspect placeholder card)
11. Scene 03 (Scroll-Scrub) → "The Horizon" — Glass gallery, sustainability, open sky
12. Beyond Code (Human Side)→ Red Cross, Eco Club, DTU Hostel Secretary, youth & global impact
13. Future Direction / CTA  → "Have an idea? Let's build something." + minimal interactive form
14. Minimal Footer          → Quick links, socials, copyright, "Back to Orbit ↑"
```

---

## 8. Hero Section

- **Layout:** Full-viewport (`100svh`), deep midnight canvas (`#080B14`) with centered-left editorial typography paired with a **real-time interactive 3D glowing particle sphere** positioned right-of-center (stacks gracefully behind/above on mobile).
- **Interactive 3D Sphere:** Pure vanilla WebGL / Canvas 2D spherical Fibonacci particle lattice (~1,400 particles desktop, ~550 mobile) illuminated in `#367BFF` → `#8B5CF6` → `#E8EDF7` rim gradients, featuring subtle orbiting data-rings, mouse-parallax magnetic warping, scroll-driven expansion, and a playful click impulse ("ripple pulse"). Zero framework bloat.
- **Hierarchy & Exact Copy:**
  - Eyebrow Badge (pulsing blue dot): `NEPAL → DTU, INDIA · B.TECH CSE`
  - Giant Display Title (`h1`): **`UTSAV JHA`**
  - Kinetic Subheadline: **`Curious by nature. Building by choice.`**
  - Concise Intro: *"Computer Science undergraduate at Delhi Technological University. Exploring AI, engineering ideas and building technology for tomorrow."*
  - Three Compact Glass Highlight Chips:
    - `4.0/4.0 GPA` — Grade 10 Board Examinations
    - `ICCR Scholar` — From Nepal to DTU, India
    - `Neural AI` — Exploring AI & Machine Learning
  - CTA Row:
    - **Primary (Glow Electric Blue → Violet, Magnetic):** `Explore My Work` → smooth scroll `#projects`
    - **Secondary (Glass Ghost):** `Let's Connect` → smooth scroll `#contact`
    - **Tertiary Text Action (Download Icon):** `Download My Resume` → `./assets/Utsav-Jha-Resume.pdf` (configured cleanly as placeholder until PDF is placed in `/assets`)
  - Minimal bottom-left text cue: `Explore My Journey ↓` → `#scene-origin`
- **Entrance Motion:** Staggered character-mask reveal (`gsap.from`) completes inside `1.1s` so content is immediately readable; sphere ignites simultaneously.

---

## 9. Animated Stats Strip

A sleek, full-bleed dark glass band (`rgba(17, 24, 39, 0.45)`) framed by ultra-thin top/bottom gradient hairlines (`#367BFF` at 25% opacity fading to transparent).

**Five Verified Metrics (Zero Fabrication):**
1. **`4.0/4.0`** — Grade 10 GPA *(Nepal Board Exams)*
2. **`1`** — Young Scientist Award *(Nepal)*
3. **`1`** — ICCR Scholarship *(DTU, India)*
4. **`2`** — Featured Software Projects *(GitHub)*
5. **`3+`** — Areas of Exploration *(AI, Dev & Sustainability)*

**Interaction & Animation:**
- Scroll-triggered count-up (`4.0` increments cleanly to 1 decimal place; integers snap crisply with smooth ease-out).
- Subtle horizontal marquee drift on a thin secondary ticker beneath displaying crisp uppercase tags: `PYTHON · C++ · MACHINE LEARNING · FULL-STACK WEB · NEURAL AI · SUSTAINABILITY · RED CROSS ALUM · OPEN TO COLLABORATE`.
- Hovering pauses the ticker gracefully and illuminates the hovered stat with a faint electric-blue top beam.

---

## 10. Mission Section

Full-width editorial breathing room with huge kinetic scroll-scrubbed typography — words shift from muted slate (`rgba(232,237,247,0.22)`) to crisp silver-white (`#E8EDF7`) as the visitor scrolls line by line (classic Awwwards reading highlight).

- **Eyebrow:** `01 / THE MISSION`
- **Display Statement:**  
  *"From Nepal to the world. Not just learning what's possible — **building it.**"*
- **Supporting Copy:**  
  *"I don't want this portfolio to be a static resume hiding behind buzzwords. Every interaction, line of code, and experiment here is living proof of the skills I'm developing in web engineering and artificial intelligence — a place where companies, collaborators, and curious minds can see where I started, what I'm building today, and where I'm headed next."*
- **Pull Quote (italic mono-accented):**  
  *"I am not here to show a finished story. I am here to document the process of building one."*

---

## 11. Three Pillars Section

Asymmetric 3-column interactive bento/glass card deck (`repeat(3, 1fr)` on desktop, clean horizontal snap/stack on mobile) with cursor-tracking radial spotlight border glow and subtle 3D perspective tilt.

| # | Pillar Title | Core Focus | Highlight Tag |
| :-: | :--- | :--- | :--- |
| `01` | **Artificial Intelligence & Technology** | Exploring AI, Machine Learning, Python, C++, and emerging tech. Sharing experiments, curiosity, and problem-solving through code — alongside peers at Neural AI, DTU. | `AI · ML · DATA` |
| `02` | **Software Development & Projects** | Designing and shipping practical digital products, full-stack web apps, and software tools. Continuously leveling up engineering craft by turning ideas into working systems. | `WEB · NODE · CODE` |
| `03` | **Leadership, Academics & Social Impact** | Grounded in discipline from a 4.0/4.0 GPA in Nepal and an ICCR scholarship at DTU. Combining technical growth with Red Cross service, sustainability, and real-world responsibility. | `IMPACT · LEADERSHIP` |

Each card features a custom minimal animated **inline SVG geometric icon** (neural constellation, layered browser/code prism, orbital leaf-globe) that gently animates on hover — zero generic icon packs or stock illustrations.

---

## 12. Story Section (Interactive 5-Chapter Journey Timeline)

A cinematic vertical scroll-linked timeline with a glowing **energy spine** (SVG path whose `stroke-dashoffset` fills dynamically from `#367BFF` to `#8B5CF6` via ScrollTrigger as the user scrolls) and a sticky left-side chapter indicator + coordinate tag (e.g., `27.7172° N · NEPAL` → `28.7501° N · DTU, DELHI`).

| Chapter | Title | Location | Verified Milestones |
| :--- | :--- | :--- | :--- |
| **01** | **The Foundation** | Nepal | Perfect **4.0/4.0 GPA** & top position in Grade 10 board exams · Formal academic excellence recognition · **Young Scientist Award** · President, **Nepal Youth Red Cross Club** · **Eco Club** & Save Water initiative |
| **02** | **A New Beginning** | Nepal → India | Earned the **ICCR Scholarship** · Joined **Delhi Technological University (DTU)** · Began B.Tech in Computer Science & Engineering · Stepped outside familiar boundaries for academic and personal growth |
| **03** | **Discovering Technology** | DTU, Delhi | Explored **Python** and **C++** · Dove into **AI & Machine Learning** · Joined **Neural AI** (DTU's AI/ML society) · Started building practical software & web development projects |
| **04** | **Leadership & Responsibility** | DTU Campus | Appointed **Sustainable and Environment Secretary**, DTU hostel community · Continued commitment to sustainability, community initiatives, and purposeful leadership |
| **05** | **What's Next?** | The Open Horizon | Deepening AI/ML & full-stack engineering skills · Strengthening problem-solving & algorithms · Shipping useful software products · Exploring the intersection of **AI, technology, and sustainability** |

**Playful Detail:** Clicking any chapter pill smoothly Lenis-scrolls to it; each chapter node expands with subtle particle sparks and reveals crisp milestone badges.

### Paired Subsection — Academic Achievements (Interactive Cards + Upload Slots)
Three premium frosted cards with subtle rotating metallic CSS/SVG emblems (brushed-gold academic medallion, electric-blue prism trophy, violet orbital crest):
1. **Academic Excellence — `4.0 / 4.0 GPA`** (Grade 10 board exams, Nepal; top position; formal recognition)
2. **Young Scientist Award** (Recognized in Nepal; no unverified awarding authority invented)
3. **ICCR Scholarship** (Indian Council for Cultural Relations — supporting B.Tech CSE at DTU, India)

Each card includes a clean **"View Certificate / Upload Slot"** trigger opening an elegant modal viewer pointing to `./assets/images/cert-*-placeholder.webp`, clearly labeled so Utsav can drop in his real certificate photos anytime with zero code refactor.

---

## 13. Product / Service / Community Section (Interactive Skills Universe)

Instead of boring percentage progress bars (which misrepresent a student's real growth), we build an **Interactive Skills Constellation** — a playful, tactile exploration zone showing what Utsav is actively learning, using, and building with:

- **Category Filter Pills** (smooth FLIP/opacity transitions): `All` · `Programming` · `AI & Data Science` · `Web & Tools`
- **Verified Technologies:**
  - **Programming:** `Python`, `C++`
  - **AI & Data Science:** `Machine Learning`, `NumPy`, `Pandas`, `Scikit-learn`
  - **Development & Tooling:** `HTML`, `CSS`, `JavaScript`, `Node.js`, `Express.js`, `Git & GitHub`
- **Playful Interaction:** Nodes float subtly inside a dark orbital grid with gentle connecting SVG filaments. Hovering/tapping any node highlights related technologies (e.g., hovering `Scikit-learn` softly links `Python`, `NumPy`, `Pandas`, `Machine Learning`) and reveals a concise 1-line note on how Utsav explores it — *explicitly framed as "Currently Exploring & Building With," never fake mastery bars.*
- **Community Spotlight Banner:** Compact sleek strip directly underneath highlighting **Neural AI — DTU's AI/ML Society** and Utsav's collaborative builder mindset.

---

## 14. Featured Work / Content Section (`#projects`)

Primary CTA target (`Explore My Work`). Styled like a curated museum gallery with generous spacing, large index numerals (`01`, `02`), sleek device-framed visual previews, hover-activated ambient edge glows, and a clean **"Inspect Repo"** drawer/modal for extra detail.

### Project 01 — **Text To Speech**
- **Repository:** `https://github.com/Utsav-Jha07` *(exact repo URL to be verified during build)*
- **Summary:** A software project exploring text-to-speech synthesis and audio output workflows.
- **Tech Tags:** *Pulled directly from the repository README / GitHub languages during build — zero fabrication.*
- **Visual Preview:** `./assets/images/project-tts.webp` (real screenshot or clean stylized audio-wave preview if no screenshot exists in repo).
- **Links:** `View on GitHub ↗` · `Live Demo` *(only shown if confirmed in repo)*.

### Project 02 — **Bakeora**
- **Repository:** `https://github.com/Utsav-Jha07/bakeora`
- **Summary:** A web development project built to craft a clean, modern digital storefront/web experience.
- **Tech Tags:** *Pulled directly from the repository README / package files during build — zero fabrication.*
- **Visual Preview:** `./assets/images/project-bakeora.webp` (real screenshot pulled/captured from the repository or rendered live demo).
- **Links:** `View on GitHub ↗` · `Live Demo` *(only shown if confirmed in repo)*.

### Slot 03 — **Next Experiment In Progress** (Playful Dashed Ghost Card)
- Subtle animated blueprint grid card: **`COMING SOON · 03`** — *"Currently exploring new AI/ML & full-stack builds. Check my GitHub for live commits."* Links directly to `https://github.com/Utsav-Jha07`.

> [!IMPORTANT]
> **Pre-Build Verification Step:** When building, request/verify the live README and file structure of `https://github.com/Utsav-Jha07` and `https://github.com/Utsav-Jha07/bakeora` so **100%** of descriptions, tech tags, features, and demo links match real code. Never guess or fabricate.

---

### Beyond Code — The Human Side (Paired Editorial Section)
A warmer, more reflective split layout combining Utsav's graded portrait (`./assets/images/portrait-utsav.webp`, derived from `./Media/utsavpic.jpeg`) with curated interactive story pills highlighting the person behind the terminal:
- **Nepal Youth Red Cross Club (School President):** Blood donation awareness & camps, community health, mental well-being, civic engagement.
- **Eco Club — Save Water Initiative:** Grassroots environmental stewardship starting in Nepal.
- **Sustainable & Environment Secretary (DTU Hostel):** Continuing sustainability leadership inside college life in Delhi.
- **Youth Engagement & Global Curiosity:** Open to international opportunities, cross-cultural collaboration, and purpose-driven projects.

---

## 15. Final CTA Section (`#contact`)

Opens with a calm, cosmic breathing room above a luminous horizon arc — shifting smoothly from the end of Scene 03.

- **Section Lead (Future Direction Block):**
  - Giant Display Title: **`THE NEXT CHAPTER IS BEING WRITTEN.`**
  - Copy: *"I want to explore the possibilities of technology, work on challenging problems, collaborate with people who think differently and build products that matter. From academic excellence in Nepal to discovering technology at DTU, every chapter has taught me something new. I am still learning. Still experimenting. Still building. And this is only the beginning."*
- **Contact Headline:** **`Have an idea? Let's build something.`**
- **Action Row:**
  - `Download My Resume` button → `./assets/Utsav-Jha-Resume.pdf` (clearly configurable)
  - Direct social pills: **GitHub** (`https://github.com/Utsav-Jha07`) · **Email** *(configurable placeholder)* · **LinkedIn** *(configurable placeholder)* · **Instagram** *(optional configurable placeholder)*
- **Minimal Glass Contact Form:** Name, Email, Message, optional Topic chip (`AI/ML Collab` · `Web Dev Project` · `Internship / Role` · `Just Saying Hi`), and a magnetic **"Send Signal ↗"** submit button.
  - Because this is a static site, include client-side validation + smooth animated confirmation state + clear comment hook for plugging in **Formspree / Web3Forms / mailto** easily.

---

## 16. Footer

Ultra-clean, grounded midnight footer separated by a faint top hairline:
- **Left:** Subtle glowing `UJ` monogram + `"Utsav Jha — Nepal → DTU, India"` + live local-time widget (`IST · New Delhi`).
- **Center:** Compact anchor navigation (`Journey` · `Skills` · `Projects` · `Beyond Code` · `Contact`).
- **Right:** GitHub / LinkedIn / Email icons + playful pill button **`Back to Orbit ↑`** (Lenis smooth scroll to top).
- **Bottom micro-line:** `© 2026 Utsav Jha · Built with curiosity, caffeine & vanilla code.` (Plus a subtle muted credit slot if Utsav wants to note Higgsfield visuals.)

---

## 17. Complete Visual Style Guide

### Color Palette Tokens (CSS Custom Properties)
```css
:root {
  /* Core Surfaces */
  --bg-void:          #080B14; /* Deep midnight black — primary canvas */
  --bg-charcoal:      #111827; /* Secondary elevated sections & cards */
  --bg-glass:         rgba(17, 24, 39, 0.52);
  --bg-glass-hover:   rgba(24, 33, 52, 0.72);

  /* Brand Accents */
  --accent-blue:      #367BFF; /* Electric blue — primary energy & links */
  --accent-blue-glow: rgba(54, 123, 255, 0.35);
  --accent-violet:    #8B5CF6; /* Vibrant violet — cosmic depth & gradients */
  --accent-violet-gl: rgba(139, 92, 246, 0.32);
  --accent-gold:      #E5B95C; /* Used sparingly ONLY for the 4.0 GPA medal accent */

  /* Typography & Neutral Highlights */
  --text-primary:     #E8EDF7; /* Subtle silver-white */
  --text-secondary:   rgba(232, 237, 247, 0.68);
  --text-muted:       rgba(232, 237, 247, 0.42);
  --border-subtle:    rgba(232, 237, 247, 0.10);
  --border-active:    rgba(54, 123, 255, 0.48);

  /* Gradients */
  --grad-brand:       linear-gradient(135deg, #367BFF 0%, #8B5CF6 100%);
  --grad-text:        linear-gradient(120deg, #E8EDF7 15%, #93B8FF 55%, #C4B5FD 100%);
  --grad-hairline:    linear-gradient(90deg, transparent, rgba(54, 123, 255, 0.5), rgba(139, 92, 246, 0.5), transparent);

  /* Radii & Shadows */
  --radius-sm:        10px;
  --radius-md:        18px;
  --radius-lg:        28px;
  --radius-pill:      999px;
  --shadow-glow:      0 0 60px -15px rgba(54, 123, 255, 0.45);
  --shadow-card:      0 24px 60px -24px rgba(0, 0, 0, 0.75);

  /* Layout */
  --container-max:    1280px;
  --section-pad-y:    clamp(5.5rem, 11vw, 10rem);
  --gutter:           clamp(1.25rem, 4vw, 3rem);
}
```

### Surface & Lighting Rules
- **Grain Overlay:** Fixed `pointer-events: none` layer using lightweight inline SVG `<feTurbulence>` noise at `opacity: 0.032`.
- **Glassmorphism Rule:** Limit `backdrop-filter: blur(16px)` to the floating navbar, interactive achievement/project cards, skill tooltips, and modal — never on huge full-screen wrappers (protects GPU frame rates).
- **Glow Discipline:** Soft radial ambient blobs (`filter: blur(110px)`) placed sparingly behind hero, pillars, and CTA — maximum 2 visible simultaneously.

---

## 18. Typography

Loaded cleanly via **Google Fonts** in `index.html` with `display=swap` and crisp system fallbacks:

| Role | Font Family | Weight(s) | Tracking & Line-Height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Hero** | **Syne** *(or **Space Grotesk** — bold futuristic yet warm/playful)* | `600`, `700`, `800` | `-0.035em` / `0.94` | Hero `UTSAV JHA`, huge section headers, chapter titles, Scene overlays |
| **Body / UI** | **Plus Jakarta Sans** *(or **Inter**)* | `400`, `500`, `600` | `-0.01em` / `1.65` | Readable prose, cards, forms, buttons |
| **Tech / Meta / Coordinates** | **JetBrains Mono** | `400`, `500` | `0.08em` / `1.4` | Eyebrow tags, chapter indices (`01`), GPA/year metrics, coordinates, live IST clock |

**Fluid Type Scale (`clamp()`):**
- Hero Title (`h1`): `clamp(3.6rem, 11vw, 9.5rem)`
- Giant Statement / Section `h2`: `clamp(2.2rem, 5.8vw, 4.8rem)`
- Scene Scrub Overlay Headline: `clamp(1.9rem, 4.8vw, 4.2rem)`
- Card Title (`h3`): `clamp(1.3rem, 2.1vw, 1.75rem)`
- Body Copy: `clamp(0.98rem, 1.15vw, 1.12rem)`
- Eyebrow / Mono Label: `0.75rem` (`12px`), uppercase

*Contrast check:* `#E8EDF7` on `#080B14` exceeds **15:1**; secondary text `#E8EDF7` at `0.68` opacity exceeds **8:1** (WCAG AA/AAA compliant).

---

## 19. Animation Direction

**Signature Motion Personality:** *Zero-Gravity Precision* — soft acceleration, velvety long deceleration (`expo.out` / `power3.out`), subtle elastic playfulness on micro-interactions (`back.out(1.4)`), never jittery or frantic.

1. **Preloader Sequence (`≤ 0.9s`, respects reduced motion):** Minimal glowing particle dot expands into a hairline ring showing `00 → 100`, curtains lift smoothly revealing the Hero.
2. **Hero Kinetic Entry:** Character/line mask-up animation + glowing sphere scale-in (`0.88 → 1.0`).
3. **Scroll-Scrubbed Cinematic Video Scenes:** Each 10s Higgsfield video sits inside a `position: sticky` viewport container wrapped by a `260vh–320vh` scroll track. GSAP `ScrollTrigger` maps scroll progress (`0 → 1`) to **smoothed `video.currentTime`** (lerped inside `requestAnimationFrame` for silky forward AND reverse scrubbing) while fading HTML/GSAP text beats in and out cleanly.
4. **Word-by-Word Reading Reveal:** Mission statement progressively illuminates words from dim to bright silver-white as the visitor scrolls.
5. **Energy Spine Timeline:** Continuous vertical SVG gradient line draws downward synced directly to scroll position.
6. **Card & Section Entrances:** Subtle `y: 36px → 0`, `opacity: 0 → 1`, tiny `scale: 0.97 → 1` with `stagger: 0.08` — triggered once cleanly (`once: true`) so scrolling back up never hides content.
7. **Reduced Motion Support:** `@media (prefers-reduced-motion: reduce)` immediately disables parallax, smooth-scroll inertia, particle warping, and continuous scrubbing — displaying crisp static poster images and instant readable states.

---

## 20. Interaction Design

Playful yet refined — every interaction rewards curiosity:

- **Custom Magnetic Cursor (Desktop Fine Pointer Only):** Crisp 8px glowing dot + trailing 36px translucent ring that morphs into labeled pills (`VIEW`, `DRAG`, `GITHUB ↗`, `PLAY`) over interactive cards, buttons, and videos.
- **Magnetic Buttons:** Primary CTAs subtly lean toward the pointer within a `32px` radius and spring smoothly back on leave.
- **3D Tilt + Radial Border Spotlight:** Pillar, Achievement, and Project cards track cursor position to cast a soft `#367BFF`/`#8B5CF6` rim glow and subtle `rotateX/Y` tilt (`max ±6°`).
- **Interactive Hero Sphere:** Responds to mouse parallax; clicking triggers an expanding electric-blue shockwave ring (playful easter egg!).
- **Interactive Skills Constellation:** Tap/hover any skill to highlight connected nodes with glowing filament lines and show a concise learning note.
- **Certificate & Project Modals:** Smooth spring scale + backdrop blur modals with keyboard `ESC` close and proper focus trap/return.
- **Copy-to-Clipboard Email Convenience:** Clicking the email pill copies cleanly and pops a subtle toast notification (`"Email copied to clipboard — let's build!"`).
- **Playful Console Easter Egg:** A tasteful ASCII greeting + link to GitHub inside `DevTools Console` for curious engineers who inspect the site.

---

## 21. Scroll Behavior

- **Engine:** **Lenis** smooth scroll (`duration: 1.15`, `easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))`, `smoothWheel: true`) synced directly to **GSAP ScrollTrigger** via `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.add(...)` with `gsap.ticker.lagSmoothing(0)`.
- **Navigation Sync:** Fixed top pill navbar highlights the currently active section (`aria-current="true"`), hides slightly or compresses gently on deep scroll, and never blocks key visuals.
- **Anchor Links:** All `#projects`, `#journey`, `#skills`, `#contact` links trigger `lenis.scrollTo(target, { offset: -64 })`.
- **Progress Rail:** Thin right-edge scroll indicator (`2px` height track filled with electric-blue → violet gradient) + subtle clickable chapter dots on desktop (`1280px+`).
- **Scroll-Scrub Smoothing Math:** Target video time is damped each frame:  
  `displayedTime += (targetTime - displayedTime) * 0.14`  
  preventing micro-stutter on notched mouse wheels.

---

## 22. Mobile Behavior

Mobile must feel equally intentional and fast — never a broken shrunk desktop site:

- **Breakpoints:** Desktop `≥ 1200px`, Tablet `768px–1199px`, Mobile `< 768px`, Compact `< 480px`.
- **Hero Adaptation:** 3D particle sphere scales gracefully to `550` particles behind/above typography with soft dimmed contrast veil so text stays razor-legible.
- **Video Scenes on Mobile:**
  - If videos exist and device supports inline playback (`playsinline muted preload="auto"`), provide **gentle auto-looping ambient playback** OR short-height sticky scrub (`180vh`) — auto-switching cleanly to crisp animated **`.webp` poster frames with CSS Ken Burns depth** on slow connections (`navigator.connection?.saveData`) or low-power mode so the site never hangs or burns mobile data.
- **Custom Cursor & Tilt Disabled:** Strictly gated behind `@media (hover: hover) and (pointer: fine)`.
- **Navigation:** Top floating bar condenses to `UJ` monogram + minimal hamburger toggle opening a full-screen animated glass overlay menu.
- **Touch Targets:** Minimum `48×48px` tap targets on all buttons, pills, filter chips, and modal closes.
- **Zero Horizontal Overflow:** `overflow-x: clip` on `html, body` (never `overflow: hidden` which breaks `position: sticky`).

---

## 23. Technical Implementation (Antigravity Code Blueprint)

### Required Directory Structure (Strict Static Stack)
```text
/Portfolio
├── index.html                    # Semantic HTML5, SEO meta, Open Graph, CDN scripts
├── style.css                     # Design tokens, layout, glassmorphism, animations, responsive rules
├── script.js                     # Lenis, GSAP/ScrollTrigger, particle sphere, video scrub, modals, form
├── BUILD-PLAN.md                 # This master blueprint
├── Media/
│   └── utsavpic.jpeg             # Original identity reference image (untouched)
└── assets/
    ├── Utsav-Jha-Resume.pdf      # (Placeholder until real PDF is added)
    ├── videos/
    │   ├── scene-01-origin.mp4   # Higgsfield Seedance 2.0 (1080p, 10s, GOP-optimized)
    │   ├── scene-02-builder.mp4  # Higgsfield Seedance 2.0 (1080p, 10s, GOP-optimized)
    │   └── scene-03-horizon.mp4  # Higgsfield Seedance 2.0 (1080p, 10s, GOP-optimized)
    └── images/
        ├── scene-01-poster.webp
        ├── scene-02-poster.webp
        ├── scene-03-poster.webp
        ├── portrait-utsav.webp
        ├── project-bakeora.webp
        ├── project-tts.webp
        ├── cert-gpa-placeholder.webp
        ├── cert-ysa-placeholder.webp
        └── cert-iccr-placeholder.webp
```

### Approved CDN Dependencies (`index.html`)
No React. No Next.js. No npm build step. Pure CDN links with pinned versions:
```html
<!-- Google Fonts: Syne, Plus Jakarta Sans, JetBrains Mono -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&family=Syne:wght@600;700;800&display=swap" rel="stylesheet" />

<!-- Lenis Smooth Scroll -->
<script src="https://unpkg.com/lenis@1.1.18/dist/lenis.min.js" defer></script>

<!-- GSAP + ScrollTrigger -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js" defer></script>

<!-- Site Logic -->
<script src="./script.js" defer></script>
```

### Graceful Missing-Asset Architecture (CRITICAL)
The site **must look extraordinary immediately**, even before Higgsfield `.mp4` clips or certificate scans are dropped into `/assets/videos/`:
- Each `<video>` scene checks `canPlay` / `error` events gracefully. If `./assets/videos/scene-0X-*.mp4` is not yet generated, the container seamlessly displays an **interactive procedural Canvas 2D cinematic fallback animation** (Himalayan particle silhouette + rotating golden ring for Scene 01; floating neural-grid panes for Scene 02; illuminated perspective horizon corridor for Scene 03) paired with a tiny unobtrusive developer badge in console noting the exact file path to drop in.
- As soon as Utsav exports the 3 MP4s into `./assets/videos/`, they activate automatically with **zero code edits**.

### Central Config Object (Top of `script.js`)
Expose a clean, clearly documented `SITE_CONFIG` constant at line 1 of `script.js` so Utsav can update future links and assets in seconds:
```js
const SITE_CONFIG = {
  email: "YOUR_EMAIL_HERE",                  // Replace with real email
  linkedin: "",                              // Optional: https://linkedin.com/in/...
  instagram: "",                             // Optional: https://instagram.com/...
  github: "https://github.com/Utsav-Jha07",
  resumePdf: "./assets/Utsav-Jha-Resume.pdf",
  formEndpoint: "",                          // Optional Formspree / Web3Forms endpoint
  videos: {
    origin: "./assets/videos/scene-01-origin.mp4",
    builder: "./assets/videos/scene-02-builder.mp4",
    horizon: "./assets/videos/scene-03-horizon.mp4"
  }
};
```

### Performance, SEO & Accessibility Checklist
- **Video Optimization Command** (for reference after Higgsfield export):  
  `ffmpeg -i input.mp4 -an -c:v libx264 -crf 25 -g 6 -keyint_min 6 -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart scene-01-origin.mp4`
- **Lazy Loading:** `loading="lazy"` + `decoding="async"` on all below-the-fold images; `IntersectionObserver` pauses hero sphere rendering when scrolled completely out of view (`0%` wasted GPU).
- **SEO & Social Sharing:** Full `<title>`, `<meta name="description">`, canonical tag, Open Graph (`og:title`, `og:description`, `og:image`), Twitter Card, and `JSON-LD` `Person` schema (without invented employers/awards).
- **Accessibility:** Proper semantic landmarks (`<header>`, `<main>`, `<nav>`, `<section>`, `<footer>`), skip-to-content link, `aria-label` on icon buttons, full keyboard navigation for filters/modals/tabs, and `prefers-reduced-motion` compliance.
- **No Frameworks / Zero Build Step:** Opens directly via any static HTTP server (`npx serve`, VS Code Live Server, GitHub Pages, Netlify, or Vercel static deploy).

### Verification Plan After Build
1. Inspect `https://github.com/Utsav-Jha07` and `https://github.com/Utsav-Jha07/bakeora` to populate exact, verified project facts (tech stacks, descriptions, README features, demo links).
2. Build `index.html`, `style.css`, `script.js`, and populate `/assets/` (including processed portrait from `./Media/utsavpic.jpeg`).
3. Launch locally and verify in browser:
   - Zero console errors or broken relative asset paths
   - Smooth Lenis + GSAP ScrollTrigger transitions & scene scrubbing/fallbacks
   - Hero sphere responsiveness & click ripple
   - All navigation links, project/certificate modals, skill filter constellation, and contact form validation
   - Responsive layouts at desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`)
