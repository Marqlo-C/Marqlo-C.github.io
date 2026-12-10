// Project cards — add a new object to the list to show another project.
// Leave link or liveLink as "" to hide that button.
(() => {
  window.SiteContentParts = window.SiteContentParts || {};
  window.SiteContentParts.projects = {
    title: "Projects",
    subtitle: "Selected builds — rendered dynamically from data.",
    items: [
      {
        title: "SafeHaven — Privacy-First Crisis Support (HackDavis 2026)",
        summary:
          "Privacy-first crisis support platform for survivors of domestic violence. Disguises as everyday calculator, news, and weather apps while providing encrypted evidence journaling, trauma-informed AI support, friend chat, SOS alerts with location, and zero-trace PWA behavior. Built with Next.js, custom Node server, MongoDB, and Socket.io.",
        tags: [
          "Next.js",
          "React",
          "Node.js",
          "MongoDB",
          "Socket.io",
          "AI",
          "PWA",
          "Mapbox",
          "Hackathon",
        ],
        link: "https://github.com/Marqlo-C/SafeHaven",
        liveLink: "https://safehavenone.onrender.com",
      },
      {
        title: "Trashform — AI Recycling Assistant",
        summary:
          "Point your camera at trash and learn which bin it goes in. A MobileNetV2 classifier I trained with transfer learning runs entirely in the browser via TensorFlow.js (custom Keras 3 to TF.js converter, 8-bit weights), so photos never leave the device. A Python serverless API asks Claude for nearby drop-offs and tips, with caching and rate limiting. Flags uncertain predictions instead of guessing. Started at CalHacks AI.",
        tags: [
          "TensorFlow.js",
          "Transfer Learning",
          "Python",
          "React",
          "TypeScript",
          "Serverless",
          "Claude API",
          "Vercel",
        ],
        link: "https://github.com/Marqlo-C/trashform-ai",
        liveLink: "https://trashform.marqlott.dev",
      },
      {
        title: "EcoCAR | Míocar Script Support Webapp",
        summary:
          "Internal UC Davis EcoCAR project: Central hub for managing Tampermonkey userscripts, accessing Míocar data via AI assistant, and viewing usage logs. FastAPI backend, Next.js frontend, Dockerized for local dev. (Production details confidential)",
        tags: [
          "FastAPI",
          "Next.js",
          "TypeScript",
          "Python",
          "Docker",
          "PostgreSQL",
          "AI",
          "Internal",
        ],
        link: "",
      },
      {
        title: "MioCar Web Extension Scripts",
        summary:
          "A collection of Tampermonkey/Greasemonkey user scripts for automating tasks on the share.car admin portal. Includes booking automation, data export, and reporting tools. Developed for UC Davis EcoCAR and NCST research. Public scripts and research docs included.",
        tags: ["JavaScript", "Tampermonkey", "Automation", "API", "Jupyter Notebook", "Research"],
        link: "https://github.com/Hummaton/MioCar-WebExtension-Scripts",
      },
      {
        title: "Grocer's Gauntlet — Procedural Roguelite Shopping Crawler",
        summary:
          "Run-based shopping crawler built in Godot 4. Each trip deeper into the store increases risk and opportunity. Features cart selection, procedural aisles, haggling minigame, persistent inventory, and custom shaders. Narrative and systems blend survival, resource management, and story.",
        tags: [
          "Godot",
          "GDScript",
          "Shaders",
          "Procedural Generation",
          "Resource Management",
          "Dialogue System",
          "Pixel Art",
        ],
        link: "https://github.com/Marqlo-C/Grocers_Gauntlet--Roguelite_Game",
        liveLink: "https://generss.itch.io/grocers-gauntlet",
      },
      {
        title: "Noteworthy — AI Math Notes & Animation Suite",
        summary:
          "A full-stack note-taking and math animation platform. Features a React + TypeScript + Vite web app for fast, beautiful notes, and a Python backend that generates 3Blue1Brown-style Manim videos from text prompts. Supports LaTeX for advanced math, instant video previews, and AI-powered text features.",
        tags: [
          "React",
          "TypeScript",
          "Vite",
          "Python",
          "Manim",
          "LaTeX",
          "JavaScript",
          "CSS",
          "TeX",
          "AI",
        ],
        link: "",
      },
      {
        title: "Toes Down — Multiplayer Study Game",
        summary:
          "Built a responsive React/Next.js experience for a collaborative study game with the Google Developer Student Club.",
        tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
        link: "https://github.com/Marqlo-C/toes-down-game",
        liveLink: "https://toesdown.marqlott.dev/",
      },
      {
        title: "Embergency — Wildfire Response Web App",
        summary:
          "Live wildfire proximity, smoke AQI, power-grid, hospital routing, and FCC cell-tower readiness tool built for California GovOps & first responders.",
        tags: [
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Leaflet",
          "Vercel",
          "NIFC",
          "FCC / HIFLD",
          "OpenWeatherMap",
        ],
        link: "https://github.com/Marqlo-C/embergency-wildfire-response",
        liveLink: "https://embergency.marqlott.dev/",
      },
      {
        title: "Aggie-gility — Adaptive Aerodynamics Prototype",
        summary:
          "Arduino-powered model that adjusts aerodynamic surfaces on braking to increase downforce; handled programming, sensors, and motor control in a UC Davis AvenueE team.",
        tags: ["Arduino", "Embedded", "Hardware", "Sensors"],
        link: "https://www.linkedin.com/in/marq-lott/details/projects/#1727734114532",
      },
      {
        title: "Secret Message Encoder",
        summary:
          "Python notebook for encoding messages with probability and steganography techniques.",
        tags: [
          "Python",
          "Jupyter Notebook",
          "Data Science",
          "Probability",
          "Steganography",
          "Matplotlib",
          "Numpy",
          "Pandas",
        ],
        link: "https://github.com/Marqlo-C/Secret-Message-Encoder",
      },
      {
        title: "Ms Pac-Man — Agent",
        summary: "Deep Q-Network (DQN) agent for Ms Pac-Man using reinforcement learning.",
        tags: ["Python", "Jupyter Notebook", "DQN", "R Learning", "AI", "Data Visualization"],
        link: "https://github.com/Marqlo-C/MsPacman-Agent",
      },
      {
        title: "Connect 4 Player — Agent",
        summary:
          "Python game engine with multiple AI agents (minimax, alpha-beta, Monte Carlo).",
        tags: [
          "Python",
          "AI",
          "Minimax",
          "Alpha-Beta Pruning",
          "Monte Carlo Simulation",
          "Pygame",
          "CLI",
          "Game Engine",
        ],
        link: "https://github.com/Marqlo-C/Connect4-Agent",
      },
    ],
  };
})();
