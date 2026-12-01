export interface RecognitionItem {
  label: string;
  outlet: string;
  category: string;
  date: string;
  url: string;
  featured: boolean;
}

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  status: string;
  tagline: string;
  summary: string;
  image?: string;
  backdropColor: string;
  interactiveType?: 'nebula' | 'afterlab';
  featuredOnHome?: boolean;
  overview: string[];
  details: { label: string; value: string }[];
  highlights: string[];
}

export interface SideEffectEntry {
  id: string;
  type: 'experiment' | 'note';
  slug: string;
  title: string;
  prompt?: string;
  status?: 'Completed' | 'In progress';
  date: string;
  readTime: string;
  summary: string;
  body: string[];
  metrics?: { label: string; value: string }[];
}

export interface AfterlabPart {
  id: 'devices' | 'agent' | 'context' | 'interfaces';
  kicker: string;
  title: string;
  description: string;
  countLabel: string;
  relationLabel: string;
  components: string[];
  connectedTo: ('devices' | 'agent' | 'context' | 'interfaces')[];
}

export interface CareerEntry {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
}

export const ASSETS = {
  heroPortrait: '/src/assets/images/hero_portrait_sandra_1796120503380.jpg',
  pixelVoice: '/src/assets/images/project_pixel_voice_1796120504161.jpg',
  neura: '/src/assets/images/project_neura_1796120505404.jpg',
  churritos: '/src/assets/images/project_churritos_1796120504806.jpg',
  pocketAdv: '/src/assets/images/project_pocket_adv_1796120506064.jpg',
};

export const SYNFIELD_RECOGNITION: RecognitionItem[] = [
  {
    label: 'Winner, Website Design Awards',
    outlet: 'Website Design Awards',
    category: 'Experimental',
    date: 'Oct 2026',
    url: 'https://websitedesignawards.com/site/synfield',
    featured: true,
  },
  {
    label: 'Winner, Orpetron',
    outlet: 'Orpetron',
    category: 'Free',
    date: 'Nov 2026',
    url: 'https://orpetron.com/sites/synfield/',
    featured: true,
  },
  {
    label: 'Nominee, CSS Winner',
    outlet: 'CSS Winner',
    category: 'Nominee',
    date: 'Nov 2026',
    url: 'https://www.csswinner.com/details/synfield-shape-the-invisible/19536',
    featured: false,
  },
];

export const SYNFIELD_PRESS = [
  { name: 'Sketchure Magazine', url: 'https://sketchure.net/synfield-sandra-bamboo/' },
  { name: 'mesh3d', url: 'https://mesh3d.gallery/experiment/synfield' },
  { name: "Creativity's UK", url: 'https://creativitys.uk/synfield-sandra-bamboo-worlds-of-light-browser/' },
  { name: '[ANTI]MATERIA', url: 'https://anti-materia.org/eyecandy-1/2026/11/5/semana-5241-synfield' },
];

export const AFTERLAB_PARTS: AfterlabPart[] = [
  {
    id: 'devices',
    kicker: 'Signals',
    title: 'Devices',
    description: 'Seven firmware devices and the PC agents, over MQTT or a paired device token.',
    countLabel: '8 devices',
    relationLabel: 'Devices publish their state to the Agent over MQTT, or over HTTPS with a device token, and consume the wider system’s.',
    components: [
      'Lab Node',
      'Door Node',
      'Meteolab',
      'AfterDeck',
      'Pixel V1',
      'Pixel CrowPanel',
      'Afterlab ADV',
      'PC agents',
    ],
    connectedTo: ['agent'],
  },
  {
    id: 'agent',
    kicker: 'Core',
    title: 'Afterlab Agent',
    description: 'The operational authority: owns every write, never runs arbitrary shell.',
    countLabel: '4 services, consumed',
    relationLabel: 'The Agent samples the host every five minutes and keeps 90 days of history; durable data is written only by the Agent.',
    components: ['Mosquitto', 'Ollama', 'Uptime Kuma', 'Docker (read only)'],
    connectedTo: ['devices', 'context', 'interfaces'],
  },
  {
    id: 'context',
    kicker: 'Knowledge',
    title: 'Context',
    description: '90 days of host history, Project Memory and the Knowledge Vault.',
    countLabel: '4 sources',
    relationLabel: 'Pixel composes the current state with that history, project memory and the Vault.',
    components: ['Host history', 'Project Memory', 'Knowledge Vault', 'Supabase'],
    connectedTo: ['agent', 'interfaces'],
  },
  {
    id: 'interfaces',
    kicker: 'Actions',
    title: 'Interfaces',
    description: 'Pixel in chat and voice, Mission Control, the private web panel.',
    countLabel: '4 surfaces',
    relationLabel: 'Pixel and Mission Control read the lab through the Agent: deterministic reads first; the web panel only through the tunnel and two gates.',
    components: ['Pixel', 'Telegram', 'Mission Control', 'Afterlab Web'],
    connectedTo: ['agent', 'context'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    slug: 'synfield',
    title: 'Synfield',
    category: 'Interactive audiovisual experience',
    year: '2026',
    status: 'Active development',
    tagline: 'Shape the invisible.',
    summary:
      'An interactive artwork of worlds made of light, matter and sound. No goals, no levels, no scores — movement becomes light, and the only thing to do is explore.',
    backdropColor: '#07080a',
    interactiveType: 'nebula',
    featuredOnHome: true,
    overview: [
      'Synfield started with a simple question: what happens when an interface gives up every rule of a game—no objectives, no scoreboards, no failure states—and leaves only responsive matter and sound?',
      'Across twenty distinct worlds, pointer velocity, touch gestures, and optional webcam hand tracking shape luminous particle fields and harmonic synthesis in real time.',
      'Nebula, embedded live on the home page, demonstrates the core physics: tens of thousands of particles drifting along fluid curl currents, parting under movement and slowly settling back into equilibrium.',
    ],
    details: [
      { label: 'Discipline', value: 'WebGL · GLSL · Generative Audio' },
      { label: 'Status', value: '2026 — Active development' },
      { label: 'Worlds', value: '20 interactive environments' },
      { label: 'Input', value: 'Pointer, touch & MediaPipe hand tracking' },
    ],
    highlights: [
      'Winner, Website Design Awards (Experimental · Oct 2026)',
      'Winner, Orpetron Site of the Day (Free · Nov 2026)',
      'Nominee, CSS Winner (Nov 2026)',
      'Featured in Sketchure Magazine, mesh3d, Creativity’s UK & [ANTI]MATERIA',
    ],
  },
  {
    index: '02',
    slug: 'afterlab',
    title: 'Afterlab',
    category: 'Personal lab · AI & automation',
    year: '2026',
    status: 'Active development',
    tagline: 'Complexity, made readable.',
    summary:
      'A self-hosted personal lab where infrastructure, physical devices, telemetry and AI share one system, so it can observe its own state and remember what has happened.',
    backdropColor: '#121213',
    interactiveType: 'afterlab',
    featuredOnHome: true,
    overview: [
      'Self-hosted infrastructure tends to accumulate blind spots: cron scripts, isolated sensors, dashboards nobody opens, and chatbots with no actual context of what is running.',
      'Afterlab enforces a strict single-authority rule. Every device publishes state over MQTT or paired device tokens; only the Afterlab Agent owns durable writes and never executes arbitrary shell commands.',
      'By unifying 90 days of host telemetry, Project Memory, and a curated Knowledge Vault, every surface—from Telegram to Pixel on the desk—shares one grounded view of reality.',
    ],
    details: [
      { label: 'Architecture', value: 'Single-authority event & telemetry bus' },
      { label: 'Status', value: '2026 — Active development' },
      { label: 'Topology', value: '4 layers · 20 connected components' },
      { label: 'Transport', value: 'MQTT · Paired HTTPS · Private Tunnel' },
    ],
    highlights: [
      '8 physical ESP32 nodes & PC telemetry agents',
      'Local inference via Ollama + deterministic host reads first',
      '90-day rolling host history with structured Project Memory',
      'Zero arbitrary shell execution surface on agent boundaries',
    ],
  },
  {
    index: '03',
    slug: 'pixel-voice-assistant',
    title: 'Pixel Voice Assistant',
    category: 'Embedded voice interface',
    year: '2026',
    status: 'Active development',
    tagline: 'A desk companion that hears the lab.',
    summary:
      'A touchscreen desk companion that brings voice interaction, live lab context and a glanceable interface to Afterlab.',
    image: ASSETS.pixelVoice,
    backdropColor: '#4a392b',
    overview: [
      'Pixel sits beside the keyboard—not as a generic smart speaker connected to an ad network, but as a physical surface for the personal lab.',
      'Built on ESP32-S3 hardware with an integrated circular/panel display, local Whisper speech-to-text running on a local RX 590 GPU, and custom domain-vocabulary biasing so Spanish commands for local devices like "Meteolab" or "web caída" resolve reliably under 650 ms.',
      'When idle, it presents calm glanceable telemetry: room climate, active services, and upcoming focus blocks.',
    ],
    details: [
      { label: 'Hardware', value: 'ESP32-S3 · CrowPanel Touch Display' },
      { label: 'Status', value: '2026 — Active development' },
      { label: 'Speech Engine', value: 'Local Whisper + Custom Lab Lexicon' },
      { label: 'Latency', value: '638 ms median local transcript' },
    ],
    highlights: [
      '100% local voice pipeline with zero cloud wake-word audio',
      'Domain-lexicon prompting raised accuracy from 70% to 90%',
      'Glanceable ambient mode synchronized with Afterlab Agent',
    ],
  },
  {
    index: '04',
    slug: 'neura',
    title: 'Neura',
    category: 'Digital product · Neurodiversity',
    year: '2026',
    status: 'Paused',
    tagline: 'Calm structure without cognitive tax.',
    summary:
      'A calm digital space for neurodivergent people, connecting self-knowledge, practical tools and community through a modular experience that works without AI.',
    image: ASSETS.neura,
    backdropColor: '#252527',
    overview: [
      'Most productivity tools assume linear energy, consistent executive function, and enthusiasm for streaks and notifications. For many neurodivergent people, those mechanics create friction and guilt rather than clarity.',
      'Neura was designed as a quiet modular environment: energy-aware task pacing, sensory-friendly low-contrast themes, and reflective check-ins that work deterministically without requiring generative AI.',
    ],
    details: [
      { label: 'Domain', value: 'Product Design · Accessibility' },
      { label: 'Status', value: '2026 — Paused' },
      { label: 'Philosophy', value: 'Zero streaks · Deterministic · Low-stimulation' },
      { label: 'Core Modules', value: 'Self-knowledge · Pacing · Community' },
    ],
    highlights: [
      'Modular blocks adapt to daily cognitive bandwidth',
      'Strictly non-punitive scheduling with zero red-badge guilt',
      'Works offline and without opaque AI recommendations',
    ],
  },
  {
    index: '05',
    slug: 'churritos',
    title: 'churritOS',
    category: 'Narrative game · Fictional OS',
    year: '2026',
    status: 'Paused',
    tagline: 'Every file is a clue.',
    summary:
      'A narrative investigation game that turns a fictional desktop, messages and personal records into clues to an unfolding story.',
    image: ASSETS.churritos,
    backdropColor: '#1e2229',
    overview: [
      'Instead of telling a mystery through cutscenes, churritOS places the player inside an abandoned workstation.',
      'By cross-referencing timestamped chat threads, draft invoices, corrupted audio notes, and hidden system logs, players reconstruct what happened—and why the system was left unlocked.',
    ],
    details: [
      { label: 'Format', value: 'Interactive Fiction · Fictional Desktop OS' },
      { label: 'Status', value: '2026 — Paused' },
      { label: 'Mechanics', value: 'File forensics · Cross-referencing · Logs' },
      { label: 'Interface', value: 'Windowed retro-modern workstation' },
    ],
    highlights: [
      'Non-linear storytelling driven by curiosity rather than waypoints',
      'Authentic filesystem, mail client, and terminal artifacts',
      'Custom sound design tied to window focus and disk reads',
    ],
  },
  {
    index: '06',
    slug: 'afterlab-pocket-adv',
    title: 'Afterlab Pocket ADV',
    category: 'Embedded handheld · Native firmware',
    year: '2026',
    status: 'Active development',
    tagline: 'Lab telemetry in a pocket chassis.',
    summary:
      'A handheld Afterlab companion that brings lab access, voice interaction, radio awareness and pocket tools into native firmware.',
    image: ASSETS.pocketAdv,
    backdropColor: '#1a1a1c',
    overview: [
      'Built for carrying outside the desk, Afterlab Pocket ADV condenses lab telemetry, quick voice memos, and ambient RF/Wi-Fi signal awareness into a pocketable ESP32-based handheld.',
      'Written in native C++ firmware with an ultra-crisp monochrome OLED UI and tactile rotary/button navigation so every tool feels immediate.',
    ],
    details: [
      { label: 'Platform', value: 'Native C++ Firmware · ESP32' },
      { label: 'Status', value: '2026 — Active development' },
      { label: 'Display', value: 'High-contrast monochrome OLED' },
      { label: 'Capabilities', value: 'Lab status · Voice capture · RF scan' },
    ],
    highlights: [
      'Sub-second wake from deep sleep to live lab telemetry',
      'Hardware tactile controls operable without looking at the screen',
      'Paired device token authentication with Afterlab Agent',
    ],
  },
];

export const HOME_ARCHIVE_PROJECTS = PROJECTS.filter((p) => !p.featuredOnHome);

export const SIDE_EFFECTS: SideEffectEntry[] = [
  {
    id: 'AI.001',
    type: 'experiment',
    slug: 'training-a-language-model-from-scratch-on-4gb-of-vram',
    title: 'Training a language model from scratch on 4GB of VRAM',
    prompt:
      'Can I train a language model entirely from random initialization on a consumer laptop with only 4 GB of VRAM, and get it to learn measurable language structure?',
    status: 'Completed',
    date: '12 Oct 2026',
    readTime: '6 min read',
    summary:
      'Building a clean byte/BPE transformer from random weights on a GTX 1650 laptop to see where real architectural limits sit.',
    metrics: [
      { label: 'Hardware', value: 'GTX 1650 · 4 GB VRAM' },
      { label: 'Parameters', value: '18.4M (FP16 + Grad Accum)' },
      { label: 'Validation Loss', value: '3.42 -> 1.89' },
      { label: 'Outcome', value: 'Coherent syntax & local structure' },
    ],
    body: [
      'Most modern AI tutorials begin with a pip install and a 7-billion-parameter checkpoint downloaded from someone else’s cluster. I wanted to feel what happens when a model knows literally nothing at step zero.',
      'On a consumer laptop with 4 GB of VRAM, memory bandwidth—not ideas—is the boss. Using mixed precision, careful gradient accumulation, and a compact 8k BPE vocabulary trained on curated prose, the model progressed from pure uniform noise to recognizable punctuation, rhythm, and syntactic clauses within a few hours.',
      'It will never compete with frontier models, and that was never the point. Measuring every byte of activation memory teaches you more about how transformers actually behave than prompting a hosted API ever could.',
    ],
  },
  {
    id: 'AI.004',
    type: 'experiment',
    slug: 'raru-autonomous-curiosity',
    title: 'An experiment in autonomous curiosity',
    prompt: 'What does freedom mean to an agent that has no wants of its own?',
    status: 'In progress',
    date: '1 Dec 2026',
    readTime: '5 min read',
    summary:
      'Observing what a bounded autonomous agent explores when stripped of productivity tasks and given only an open library and memory.',
    metrics: [
      { label: 'State', value: 'Running · Cycle 42' },
      { label: 'Memory', value: 'Append-only journal + graph' },
      { label: 'Constraint', value: 'No external goals or rewards' },
      { label: 'Last Entry', value: '1 Dec 2026' },
    ],
    body: [
      'Almost every agent framework optimizes for task completion: book a flight, summarize a repo, close a ticket. What happens if you remove the ticket queue completely?',
      'In RARU, an agent wakes on a slow interval with access to a curated local archive, its own past notes, and a simple question: what seems worth noticing next? Without a human rubric, patterns emerge in how it circles back to unresolved contradictions.',
      'So far, the most revealing finding isn’t autonomy—it’s how strongly base-model helpfulness resists aimlessness unless you design the environment to protect open inquiry.',
    ],
  },
  {
    id: 'N.008',
    type: 'note',
    slug: 'the-marketing-of-not-marketing',
    title: 'The marketing of not marketing',
    date: '18 Oct 2026',
    readTime: '4 min read',
    summary:
      'Why the sharpest positioning often looks like quiet engineering clarity rather than louder persuasion.',
    body: [
      'A lot of modern marketing confuses volume with clarity. When a product is genuinely coherent, explaining how it works—and openly stating what it refuses to do—builds more trust than any funnel sequence.',
      'Across client work and personal projects alike, the highest-leverage marketing decision is almost always architectural: removing friction, showing real proof adjacent to the claim, and trusting the reader’s intelligence.',
    ],
  },
  {
    id: 'N.007',
    type: 'note',
    slug: 'can-a-website-feel-like-a-fidget-toy',
    title: 'Can a website feel like a fidget toy?',
    date: '14 Oct 2026',
    readTime: '4 min read',
    summary:
      'Notes on tactile responsiveness, micro-physics, and why playful restraint beats ornamental scroll-jacking.',
    body: [
      'When you pick up a well-machined anodized toggle or spin a brass dial, nobody has to put a tooltip on it saying "Interactive!". Your hand feels the resistance and return immediately.',
      'On the web, most motion is decorative—things sliding in once and locking in place. A fidget-toy interface respects zero-latency availability: everything remains readable, while surfaces respond softly when touched and mend themselves when you leave.',
    ],
  },
  {
    id: 'AI.003',
    type: 'experiment',
    slug: 'can-an-ai-planner-choose-the-right-evidence',
    title: 'Can an AI planner choose the right evidence?',
    prompt: 'When an agent has multiple telemetry sources, does it pick the deterministic read over plausible guessing?',
    status: 'Completed',
    date: '28 Sep 2026',
    readTime: '5 min read',
    summary:
      'Benchmarking deterministic tool selection inside Afterlab so Pixel never hallucinates server state when a real check exists.',
    body: [
      'In a personal lab, guessing that a service is healthy is worse than saying you don’t know. This experiment tested prompt contracts and typed tool schemas against ambiguous human questions.',
      'Result: explicit precedence rules ("deterministic read before semantic memory") reduced fabricated status answers to zero across 60 test prompts.',
    ],
  },
  {
    id: 'AI.002',
    type: 'experiment',
    slug: 'can-domain-context-improve-local-speech-recognition',
    title: 'Can domain context improve local speech recognition?',
    prompt: 'Can vocabulary conditioning outperform jumping to a 3x slower Whisper checkpoint on local hardware?',
    status: 'Completed',
    date: '19 Sep 2026',
    readTime: '4 min read',
    summary:
      'Measured on a Radeon RX 590: biasing Whisper Small with lab terminology beat Whisper Medium in both accuracy and latency.',
    body: [
      'Running Medium jumped median transcription time from 810 ms to 2,172 ms—and still failed on "Meteolab" and "web caída".',
      'Keeping the Small model and injecting the lab’s own lexicon pushed recognition from 7/10 to 9/10 at 638 ms. Sometimes the bottleneck is context, not parameter count.',
    ],
  },
  {
    id: 'N.006',
    type: 'note',
    slug: 'training-my-first-language-model-on-a-gtx-1650',
    title: 'Training my first language model on a GTX 1650',
    date: '11 Sep 2026',
    readTime: '3 min read',
    summary:
      'Field notes before AI.001: thermal throttling, CUDA OOM lessons, and why constraints clarify architecture.',
    body: [
      'Before running the formal AI.001 benchmark, a week of small failures on a 4 GB laptop GPU forced me to calculate tensor shapes by hand.',
      'Every megabyte saved in sequence packing or optimizer state directly translated into longer context windows.',
    ],
  },
  {
    id: 'N.005',
    type: 'note',
    slug: 'why-most-of-my-ai-projects-start-local-first',
    title: 'Why most of my AI projects start local-first',
    date: '2 Sep 2026',
    readTime: '4 min read',
    summary:
      'Latency budgets, privacy boundaries, and learning how models degrade when hardware is honest.',
    body: [
      'Cloud APIs hide cost and latency behind generous rate limits during prototypes. Starting on local hardware forces honest engineering from day one: smaller prompts, deterministic fallbacks, and zero accidental telemetry leaks.',
    ],
  },
  {
    id: 'N.004',
    type: 'note',
    slug: 'why-i-built-a-tiny-mission-control-for-my-homelab',
    title: 'Why I built a tiny mission control for my homelab',
    date: '21 Aug 2026',
    readTime: '3 min read',
    summary:
      'Replacing five fragmented admin dashboards with one high-contrast operational pane.',
    body: [
      'If checking whether a sensor node dropped offline requires SSHing into three containers, you stop checking. Mission Control puts only the signals that require human judgment in one place.',
    ],
  },
  {
    id: 'N.003',
    type: 'note',
    slug: 'marketing-isnt-about-creating-needs',
    title: "Marketing isn't about creating needs",
    date: '10 Aug 2026',
    readTime: '3 min read',
    summary:
      'Understanding existing tension, timing, and language instead of manufacturing fake urgency.',
    body: [
      'Good marketing recognizes a real problem someone is already experiencing and gives it legible shape. Artificial scarcity and manipulative timers borrow trust they can never pay back.',
    ],
  },
  {
    id: 'N.002',
    type: 'note',
    slug: 'my-homelab-doesnt-need-kubernetes',
    title: 'My homelab doesn’t need Kubernetes',
    date: '29 Jul 2026',
    readTime: '4 min read',
    summary:
      'Choosing predictable single-host Compose, systemd, and clear failure modes over enterprise resume infrastructure.',
    body: [
      'Complexity should earn its rent. For a personal lab serving eight microcontrollers and one person, boring Docker Compose and explicit systemd units recover in seconds and leave mental space for building things that matter.',
    ],
  },
  {
    id: 'N.001',
    type: 'note',
    slug: 'what-does-memory-actually-mean-for-a-personal-system',
    title: 'What does memory actually mean for a personal system?',
    date: '12 Jul 2026',
    readTime: '5 min read',
    summary:
      'Separating raw telemetry logs, episodic project memory, and curated long-term reference knowledge.',
    body: [
      'Dumping everything into one vector database isn’t memory—it’s a junk drawer. A system needs three distinct rhythms: high-frequency telemetry that expires, structured project decisions, and curated facts you intentionally keep.',
    ],
  },
];

export const CAREER_TIMELINE: CareerEntry[] = [
  {
    period: '2017–2021',
    role: 'Digital Marketing Specialist',
    company: 'Oslow Studio',
    location: 'Barcelona',
    summary:
      'Branding and identity, online stores on Shopify and WooCommerce, social, ads, newsletters and photography.',
  },
  {
    period: '2021–2022',
    role: 'Head of Marketing',
    company: 'Datel Enterprise',
    location: 'Mataró',
    summary:
      'Created the marketing department and wrote its digital plan: e-commerce, SEO, paid media and email.',
  },
  {
    period: '2022–2023',
    role: 'Marketing Consultant',
    company: 'La Incubadora Despegue',
    location: 'Remote',
    summary:
      'Digital marketing and communication consulting for entrepreneurs in Spain and Latin America.',
  },
  {
    period: '2023–now',
    role: 'Head of Marketing',
    company: 'Creactitud',
    location: 'Mataró',
    summary:
      'SEO, web development, analytics, automation and internal tooling, for the team and its clients — an AI work agent and an SEO platform among them.',
  },
];
