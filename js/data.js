// Site content: projects and experience. Rendered by js/site.js.
(() => {
  const img = (f) => `resources/images/projects/${f}`;

  const projects = [
    {
      featured: true,
      title: "Mail Pilot — AI Career Platform & Chrome Companion",
      summary: "Connects to Gmail, triages job alerts and newsletters into a scored job pipeline, tailors one-page résumés and outreach drafts to each role, and bulk-unsubscribes from inbox noise. Runs on your own GPU through Ollama, with cloud fallback.",
      highlights: [
        "Three-tier inference: deterministic parsers for LinkedIn, Glassdoor, Indeed, JobLeads and Monster classify an email in ~2ms; other mail goes to local Llama 3.1 8B (2–10s per email) or one of 6 bring-your-own-key cloud providers.",
        "Résumé & Draft Studio with page-budget layout: raw output scores in the 95th percentile on free ATS checkers and 79–87% on paid checkers’ raw scorers, with 100% field parsing and no invented metrics.",
        "Chrome companion (Manifest V3) pulls live postings from 10+ job boards and ATSs, including Greenhouse, Lever, Ashby and Workday, straight into tailoring.",
        "Security: AES-256-GCM for OAuth tokens and API keys, SSRF/DNS guards, Upstash rate limiting and a Vercel WAF. Models get structured fields, never raw email bodies.",
        "~150k lines of TypeScript · 15 Prisma models · 23 API routes · 1,234 tests passing.",
      ],
      tags: ["Next.js", "React 19", "TypeScript", "PostgreSQL", "Prisma", "Ollama", "Gmail API", "Upstash Redis", "Vitest", "Chrome Extension"],
      liveLink: "https://mailpilot.marqlott.dev",
      link: "https://github.com/Marqlo-C/MailPilot",
      extraLinks: [{ label: "Extension (.zip)", href: "https://github.com/Marqlo-C/MailPilot/releases/download/companion-latest/mailpilot-extension.zip" }],
      windowTitle: "mailpilot.marqlott.dev",
      browser: true,
      favicon: img("mailpilot-favicon.png"),
      shots: [
        { src: img("mailpilot-subscriptions.webp"), path: "/subscriptions", label: "Subscriptions" },
        { src: img("mailpilot-unsubscribe.webp"), path: "/subscriptions", label: "Unsubscribe" },
        { src: img("mailpilot-radar.webp"), path: "/jobs", label: "Leads" },
        { src: img("mailpilot-studio.webp"), path: "/jobs", label: "Draft" },
        { src: img("mailpilot-tailoring.webp"), path: "/settings", label: "Tailoring" },
        { src: img("mailpilot-ollama.webp"), path: "/settings", label: "Ollama" },
      ],
    },
    {
      featured: true,
      title: "SafeHaven — Disguised Crisis-Support App",
      summary: "Started as a hackathon project; I spent another month afterward making it work without the event’s API keys. A safety app for domestic-violence survivors that hides inside working Calculator, News and Weather apps.",
      highlights: [
        "A duress PIN opens a harmless, filtered view. Sessions vanish when the tab closes, and the network-only service worker leaves nothing cached on the device.",
        "24/7 support chat through OpenRouter with trauma-informed prompts, Mapbox shelter search, an encrypted evidence journal on MongoDB GridFS, and one-tap SOS.",
        "Socket.io crisis gateway tested at 100+ simulated concurrent encrypted sessions with sub-100ms round trips.",
      ],
      tags: ["Next.js", "Node.js", "Socket.io", "MongoDB Atlas", "OpenRouter", "Mapbox GL", "JWT", "PWA"],
      liveLink: "https://safehavenone.onrender.com",
      link: "https://github.com/Marqlo-C/SafeHaven",
      windowTitle: "SafeHaven · iOS preview",
      shots: [
        { label: "Overview", photo: img("safehaven-hero.webp"), caption: "SafeHaven's private home, unlocked behind a disguise app", headline: ["Looks like any other app.", "Works like a lifeline."], icons: [img("safehaven-icon-calculator.png"), img("safehaven-icon-news.png"), img("safehaven-icon-weather.png")], tagline: "You’re one tap away from support." },
        { label: "Disguise", phones: [img("safehaven-cover-app.webp"), img("safehaven-scientific-mode.webp"), img("safehaven-private-home.webp")], captions: ["Calculator cover", "Still a real calculator", "Unlocked: private home"] },
        { label: "Safety", phones: [img("safehaven-sos-alert.webp"), img("safehaven-journal.webp"), img("safehaven-friends.webp")], captions: ["One-tap SOS", "Private journal", "Trusted friends"] },
        { label: "Support", phones: [img("safehaven-safebot.webp"), img("safehaven-find-resources.webp"), img("safehaven-resource-detail.webp")], captions: ["SafeBot chat", "Find resources", "Resource detail"] },
      ],
    },
    {
      featured: true,
      title: "Trashform — AI Recycling Assistant",
      summary: "Point a camera at trash and it tells you which bin it goes in. I trained the waste classifier, then rebuilt our CalHacks app so the model runs entirely in the browser and a Python serverless API handles the rest.",
      highlights: [
        "MobileNetV2 fine-tuned with transfer learning on 10 waste classes (90%+ validation accuracy), running on-device with TensorFlow.js: photos never leave the phone, and the live camera classifies about 3 frames a second.",
        "Wrote my own Keras 3 → TensorFlow.js converter after the official one couldn't read the model: 161 layers, 8-bit weights, 12 MB down to 3 MB.",
        "Says “not sure” instead of guessing: confidence and blank-frame checks catch what the model was never trained on, and every correction feeds an accuracy report card.",
        "Python serverless API on Vercel asks Claude for nearby drop-offs in one call, with caching, per-client rate limits and offline fallbacks · 79 tests in CI.",
      ],
      tags: ["TensorFlow.js", "Transfer Learning", "Python", "React", "TypeScript", "Serverless", "Claude API", "Vercel"],
      liveLink: "https://trashform.marqlott.dev/",
      link: "https://github.com/Marqlo-C/trashform-ai",
      windowTitle: "trashform.marqlott.dev",
      browser: true,
      favicon: img("trashform-favicon.png"),
      shots: [
        { src: img("trashform-live-camera.webp"), path: "/", label: "Live camera" },
        { src: img("trashform-result.webp"), path: "/#result", label: "Result" },
        { src: img("trashform-not-sure.webp"), path: "/#result", label: "Not sure" },
        { src: img("trashform-guide.webp"), path: "/#guide", label: "Item guide" },
      ],
    },
    {
      title: "EcoCAR | Internship · MioCar Backend & Fleet Telematics",
      summary: "Backend for UC Davis EcoCAR’s mobility team: a telematics pipeline tracking 50+ connected EVs with Tampermonkey userscripts and FastAPI ingestion. Moved 11 exposed secrets out of the Next.js frontend behind JWT-validated services, fixed a 4-month signup outage, and built a LangChain assistant that turns plain-English questions into SQL over bookings, vehicles and members, linking every result back to the share.car admin page. (Production details confidential.)",
      tags: ["FastAPI", "Next.js", "TypeScript", "Python", "Docker", "PostgreSQL", "LangChain", "MongoDB"],
      chip: "11 secrets behind JWT · 4-month outage fixed",
      media: { kind: "sql" },
      link: ""
    },
    {
      title: "Embergency — Wildfire Response Web App",
      summary: "HackDavis build, since expanded: wildfire warnings for any US address. Plans a road-routed escape that avoids the fire, the wind-driven ember plume and Caltrans closures, sends push alerts for saved places with the app closed, and works offline. Pulls 15+ live sources including NIFC, NASA VIIRS, NWS, FEMA and Medicare hospital data.",
      tags: ["React", "TypeScript", "Leaflet", "Vercel Functions", "Web Push", "PWA", "OSRM", "NASA FIRMS"],
      media: { kind: "video", src: img("embergency-clip.mp4"), poster: img("embergency-poster.webp"), alt: "Embergency map: animated escape route up the Big Sur coast" },
      link: "https://github.com/Marqlo-C/embergency-wildfire-response",
      liveLink: "https://embergency.marqlott.dev/"
    },
    {
      title: "MioCar Web Extension Scripts — Internship · Automation",
      summary: "Tampermonkey userscripts that automate the share.car admin portal for UC Davis EcoCAR: recurring bookings, MVRCheck license checks, Excel reports and bulk booking edits. Built with the NCST fellowship team.",
      tags: ["JavaScript", "Tampermonkey", "Automation", "API", "Jupyter Notebook", "Research"],
      chip: "7 userscripts · share.car + MVRCheck",
      media: { kind: "inject" },
      link: "https://github.com/Hummaton/MioCar-WebExtension-Scripts"
    },
    {
      title: "Toes Down — Multiplayer Study Game",
      summary: "Led a Google Developer Student Club team building a mobile party game with Next.js 15 and React 19. Wrote custom hooks and native touch-gesture handling with no UI or state libraries, and stopped misfires with a 40px swipe threshold and 800ms debounce.",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
      media: { kind: "video", src: img("toesdown-countdown.mp4"), poster: img("toesdown-countdown.webp"), alt: "Toes Down countdown: Get ready, 3, 2, 1" },
      link: "https://github.com/Marqlo-C/toes-down-game",
      liveLink: "https://toesdown.marqlott.dev/"
    },
    {
      title: "Ms Pac-Man Agent — Reinforcement Learning",
      summary: "Double DQN that learned Ms. Pac-Man from raw pixels over 2.5M training steps, with a replay buffer, target network and Huber loss. Beat the plain DQN baseline by almost 3×.",
      tags: ["Python", "PyTorch", "DQN", "Reinforcement Learning", "AI"],
      chip: "Best game 3,800 · plain DQN 1,320",
      spark: "0.0,22.8 2.4,22.7 4.9,22.8 7.3,22.6 9.8,22.6 12.2,22.4 14.7,22.3 17.1,21.9 19.6,22.0 22.0,22.1 24.5,21.5 26.9,20.7 29.4,20.6 31.8,21.1 34.3,21.2 36.7,21.3 39.2,21.0 41.6,20.5 44.1,20.2 46.5,19.4 49.0,18.0 51.4,16.9 53.9,16.8 56.3,16.4 58.8,15.7 61.2,15.8 63.7,14.7 66.1,15.0 68.6,15.3 71.0,14.7 73.5,14.0 75.9,11.8 78.4,12.1 80.8,11.9 83.3,10.8 85.7,11.4 88.2,9.9 90.6,10.3 93.1,11.1 95.5,10.8 98.0,5.3 100.4,2.7 102.9,4.5 105.3,11.9 107.8,6.0 110.2,10.7 112.7,10.9 115.1,12.0 117.6,10.2 120.0,9.7",
      media: { kind: "video", src: img("mspacman-clip.mp4"), poster: img("mspacman-poster.webp"), pixel: true, alt: "The trained agent playing Ms. Pac-Man, maze shown in two halves" },
      link: "https://github.com/Marqlo-C/Ms_Pac-Man--Agent"
    },
    {
      title: "Connect 4 Agent — Adversarial Search Engine",
      summary: "Game engine with minimax, alpha-beta pruning, time-bounded killable worker threads and Monte Carlo rollouts across 4 threads. Cut search complexity by 30% and sped up simulation by 25%.",
      tags: ["Python", "AI", "Minimax", "Alpha-Beta Pruning", "Monte Carlo", "Concurrency", "Pygame"],
      media: { kind: "video", src: img("connect4-clip.mp4"), poster: img("connect4-poster.webp"), alt: "AI vs AI Connect 4: the board and move log as Alpha-Beta wins" },
      demo: "https://connect4.marqlott.dev",
      link: "https://github.com/Marqlo-C/connect-4-player-agent"
    },
    {
      title: "N-Body Solar System — Numerical Benchmarking",
      summary: "Controlled benchmarks of Runge-Kutta 4 against Velocity-Verlet for energy drift and orbital decay, checked against real planetary vectors pulled from NASA JPL Horizons. Plotted position error across time-step sizes, sped up pairwise distance calculations with NumPy broadcasting, and wrote up the trade-offs for the team.",
      tags: ["Python", "NumPy", "Matplotlib", "NASA JPL Horizons", "Numerical Methods"],
      media: { kind: "video", src: img("nbody-clip.mp4"), poster: img("nbody-poster.webp"), alt: "Two simulated galaxies of 2,000 bodies merging" },
      demo: "https://nbody.marqlott.dev",
      link: ""
    },
    {
      title: "Grocer's Gauntlet — Procedural Roguelite Shopping Crawler",
      summary: "Run-based shopping crawler built in Godot 4. Each trip deeper into the store raises risk and opportunity, with cart selection, procedural aisles, a haggling minigame and custom shaders. I built the Basket of Holding inventory menu.",
      tags: ["Godot", "GDScript", "Shaders", "Procedural Generation", "Dialogue System", "Pixel Art"],
      media: { kind: "video", src: img("grocers-inventory.mp4"), poster: img("grocers-inventory.webp"), pixel: true, alt: "Grocer's Gauntlet inventory menu" },
      link: "https://github.com/Marqlo-C/Grocers_Gauntlet--Roguelite_Game",
      liveLink: "https://generss.itch.io/grocers-gauntlet"
    },
    {
      title: "Noteworthy — AI Math Notes & Animation Suite",
      summary: "CalHacks build: a React + TypeScript + Vite note app with a Python backend that turns text prompts into 3Blue1Brown-style Manim videos, with LaTeX support and instant previews.",
      tags: ["React", "TypeScript", "Vite", "Python", "Manim", "LaTeX", "AI"],
      media: { kind: "manim" },
      link: ""
    },
    {
      title: "Aggie-gility — Adaptive Aerodynamics Prototype",
      summary: "Arduino-powered model that adjusts aerodynamic surfaces under braking to increase downforce. I handled programming, sensors and motor control on a UC Davis AvenueE team.",
      tags: ["Arduino", "Embedded", "Hardware", "Sensors"],
      media: { kind: "aero" },
      link: "https://www.linkedin.com/in/marq-lott/details/projects/#1727734114532"
    },
    {
      title: "Secret Message Encoder — Covert Channels · Probability",
      summary: "ECS 132 final project: a covert timing channel that hides a secret message in the gaps between network packets, then shapes those gaps toward real Skype traffic and tests how detectable the hidden stream is with Q-Q and CDF comparisons. Simulated buffer overflow and underflow odds under uniform and exponential delay models.",
      tags: ["Python", "Jupyter Notebook", "Probability", "Covert Channels", "NumPy", "Pandas", "Matplotlib"],
      media: { kind: "covert" },
      link: "https://github.com/Marqlo-C/Secret_Message_Encoder"
    }
  ];

  const experiences = [
    {
      date: "Nov 2026 to now",
      role: "AI Evaluator & Trainer",
      place: "DataAnnotation · Remote",
      blurb: "Audit frontier LLM code and reasoning across Python and SQL against strict rubrics, catching silent logic defects, syntax errors, complexity regressions and missed edge cases before they reach post-training data. I isolate recurring failure modes and write root-cause breakdowns with concrete recommendations, and I stress-test multi-step solutions for flawed assumptions and incomplete boundary coverage. Since Sep 2026 I’ve also been an LLM Evaluation Specialist in the Handshake AI Fellowship, grading multi-turn responses for reasoning, factual accuracy and hallucinations."
    },
    {
      date: "Jun 2025 to May 2026",
      role: "Mobility Team Backend Engineer",
      place: "EcoCAR / MioCar, UC Davis",
      blurb: "Replaced manual fleet tracking for 50+ connected carsharing EVs with an end-to-end telematics pipeline: Tampermonkey userscripts feeding FastAPI ingestion endpoints, so we could see where cars stop and get underserved communities real access to mobility. Closed client-side credential exposure by moving 11 secrets (3 internal endpoints, 8 external API keys) out of the Next.js frontend into environment-scoped FastAPI services behind JWT validation. Unblocked new-user onboarding after a 4-month outage by fixing a silent Brevo SMTP verification regression, and rebuilt the assistant with vectorized RAG retrieval and MongoDB-backed LangChain memory so it keeps context for people who aren’t technically inclined."
    },
    {
      date: "2024 to Jun 2026",
      role: "B.S. Computer Science · 3.82 GPA",
      place: "UC Davis, College of Engineering",
      blurb: "Graduated June 2026. Program Advisor for AvenueE Summer Bridge, mentoring 60 first-generation engineering students from low-income and underrepresented backgrounds through a two-week intensive. Explored adaptive aerodynamics for emergency braking with Arduino on the Aggie Mobility project. Shipped Embergency at HackDavis, Trashform and Noteworthy at CalHacks, and SafeHaven at a later hackathon, each with a different team. Contributed to Toes Down for the Google Developer Student Club. Active in NSBE and SAA."
    },
    {
      date: "Jan 2022 to May 2024",
      role: "A.S. Computer Science & Physics · 4.0 GPA",
      place: "San Joaquin Delta College",
      blurb: "Spent my savings living frugally and cramming what could have been three years of coursework into two. Graduated summa cum laude with an Associate’s in Computer Science and an Associate’s in Physics, one class short of an Associate’s in Mathematics, with a 4.0 GPA. The work meant no life outside of classes and studying. Built an N-body solar system model with the Physics, Mathematics and Computer Science Club: benchmarking RK4 against Velocity-Verlet integration against NASA JPL Horizons data."
    },
    {
      date: "Late 2021",
      role: "Stepped back",
      place: "California",
      blurb: "Left sales and took about a month to make the call: go back to school, because I knew I wanted to build systems, not sell them. That decision costs you in money, time and pride. But it forces clarity."
    },
    {
      date: "2020 to 2021",
      role: "Sr. Business Account Executive",
      place: "Spectrum Enterprise, Los Angeles",
      blurb: "Came back for a second run at Spectrum. By this point most of the region was already built out with fiber, so the work was different: less about landing new accounts and more about selling fiber upgrades and helping existing customers plan for growing bandwidth demand. Fewer prospects meant conversations shifted toward what their infrastructure actually needed to look like three years out."
    },
    {
      date: "2020",
      role: "Regional Account Manager",
      place: "Cogent Communications, Los Angeles",
      blurb: "Hit 143% of quota in my first quarter selling enterprise telecom infrastructure. I worked with customers and our engineers to design custom network buildouts across fiber, data centers, bandwidth, VPN and server solutions, then made sure they were implemented correctly. That meant translating CTO and lead-architect requirements into redundant BGP routing and multi-homed peering."
    },
    {
      date: "2016 to 2020",
      role: "Sr. Business Account Executive",
      place: "Spectrum Enterprise, Los Angeles",
      blurb: "Top performer in the region four years straight. Across my sales years I delivered 14 enterprise network deployments (IP transit, SD-WAN, colocation and fiber) spanning 30+ commercial facilities and Tier 1 data centers in 12 markets. I owned Fortune 500 accounts from discovery through deployment and coordinated 6 internal construction and field-engineering teams to clear greenfield provisioning bottlenecks. Long sales cycles force you to understand the customer’s problem or you don’t close the deal."
    },
    {
      date: "Jun 2013 to Sept 2017",
      role: "Cryptologic Technician (Networking)",
      place: "US Naval Reserve",
      blurb: "Network defense and incident response across classified, multi-site commands: continuous vulnerability assessments, real-time intrusion response, and forensic reconstructions with corrective hardening afterward. Systems fail in predictable ways if you understand them, and knowing how something breaks matters as much as knowing how it works. Uptime, reliability, security and privacy aren’t nice-to-haves; they decide whether people trust your system."
    }
  ];

  window.SiteData = { projects, experiences };
})();
