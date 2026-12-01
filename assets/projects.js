/* Project catalogue: edit project data here; no build step is required. */
window.PORTFOLIO = {
  "name": "Usman Idris Kwaru",
  "email": "kwaru91@gmail.com",
  "linkedin": "https://www.linkedin.com/in/usman-idris-kwaru-61754aa0/",
  "github": "https://github.com/usman-idris",
  "projects": [
    {
      "id": "hadum-dictionary",
      "page": "projects/hadum-dictionary.html",
      "title": "Hadum Dictionary",
      "number": "01",
      "category": "Client Work",
      "filters": [
        "Client Work",
        "Software Development"
      ],
      "status": "Client delivery · Source code supplied",
      "type": "Dictionary & language learning",
      "summary": "A community dictionary that brings word submissions, pronunciation recordings, editorial review, and language learning into one platform.",
      "stack": [
        "ASP.NET Core",
        "EF Core",
        "SQL Server",
        "Bootstrap"
      ],
      "image": "assets/images/hadum-home.webp",
      "imageAlt": "Hadum Dictionary word browsing interface with search filters and word entries",
      "gallery": [
        {
          "src": "assets/images/hadum-game.webp",
          "caption": "The picture-word game connects vocabulary with visual learning."
        },
        {
          "src": "assets/images/hadum-review.webp",
          "caption": "An administration area supports review and content management."
        }
      ],
      "visual": "dictionary",
      "repo": null,
      "demo": null,
      "private": true,
      "role": "Sole developer · Client project",
      "context": "Developed for a client who requested the application source code. My delivery covered the code; hosting was outside the engagement.",
      "problem": "A collaborative dictionary needs more than a list of definitions. Contributors need a way to submit rich entries, while editors need to review material before it becomes publicly visible.",
      "solution": "I developed a layered MVC application with word and article submissions, pronunciation and image uploads, moderation workflows, contributor dashboards, and a picture-word game.",
      "features": [
        "Word search and browsing with definitions and examples",
        "Word and article submissions with administrator review",
        "Image uploads and in-browser pronunciation recording",
        "Contributor scores and a picture-word learning game",
        "Identity, role-based access, and Google/Facebook authentication"
      ],
      "engineering": [
        "N-tier architecture with separate data, model, utility, and web projects",
        "Entity Framework Core and SQL Server for application data",
        "Review states that separate pending submissions from approved content"
      ],
      "outcome": "Source code delivered to the client. No live demo is linked because I did not host the application.",
      "limitation": "The public case study shows approved project screenshots. The client source code remains private."
    },
    {
      "id": "decoy-forge",
      "page": "projects/decoy-forge.html",
      "title": "Decoy Forge",
      "number": "02",
      "category": "Cybersecurity",
      "filters": [
        "Cybersecurity",
        "Software Development"
      ],
      "status": "Overall winner · Group I, CyberGs 5.0",
      "type": "Cyber deception & detection",
      "summary": "An AI-assisted honeytoken prototype that generates believable decoys and turns simulated intruder interactions into visible alerts.",
      "stack": [
        "Python",
        "Streamlit",
        "Flask",
        "SQLite",
        "Gemini"
      ],
      "image": "assets/images/decoy-dashboard.webp",
      "imageAlt": "Decoy Forge dashboard displaying a simulated triggered honeytoken and response guidance",
      "gallery": [
        {
          "src": "assets/images/decoy-generate.webp",
          "caption": "A fictional organisation profile guides decoy generation."
        }
      ],
      "visual": "decoy",
      "repo": null,
      "demo": null,
      "private": true,
      "role": "Code developer · Group I, CYBERGs 5.0",
      "context": "Developed for the four-week CyberGs 5.0 Cybersecurity & AI Hackathon organised by Panoramic Synergy Enterprises Ltd. Group I was the overall winning team. I developed all project code. Team members: Usman Idris Kwaru, Methusella Nyongesa Misiko, and Vanessa Baah-Willliams. I received a Certificate of Achievement recognising my contribution as an overall winner, a Certificate of Participation, and the official participation badge.",
      "problem": "Generic decoys can look out of place, and a detection alert alone may not help a non-specialist understand what to investigate next.",
      "solution": "I built a local demonstration that creates organisation-aware fictional decoys, scores their believability, suggests placement, and displays trigger events alongside response guidance.",
      "features": [
        "Five fictional decoy types with optional Gemini generation",
        "Template fallback when AI is unavailable",
        "Flask tripwires for tracked documents, a simulated share, and a decoy login",
        "Streamlit alert dashboard, charts, and investigation guidance",
        "Optional SMTP notifications and security-assessment reports"
      ],
      "engineering": [
        "Separate modules for generation, scoring, storage, alerts, and notification",
        "SQLite records decoys and trigger events",
        "Bandit and dependency-audit reports included in the project"
      ],
      "outcome": "Group I placed first in the hackathon. The team presented Decoy Forge, a demonstration prototype with screenshots, a self-test script, and documented limitations. This was a team award.",
      "limitation": "A hackathon prototype using fictional data and simulated environments. It is not a production security product; a trigger is a signal to investigate, not proof of a breach.",
      "award": "1st place · CyberGs 5.0 winning team",
      "evidence": [
        {
          "url": "https://panoramicsynergy.com/cybergs/results.html",
          "label": "Official final results"
        },
        {
          "url": "assets/images/cybergs-final-results.png",
          "label": "Saved results screenshot",
          "local": true
        },
        {
          "label": "Winning certificate (PDF)",
          "url": "assets/documents/cybergs/overall-winner.pdf",
          "local": true
        },
        {
          "label": "Participation certificate (PDF)",
          "url": "assets/documents/cybergs/participation.pdf",
          "local": true
        },
        {
          "label": "Official participation badge",
          "url": "assets/images/cybergs-participation-badge.png",
          "local": true
        }
      ],
      "team": [
        {
          "name": "Vanessa Baah-Willliams",
          "url": "https://www.linkedin.com/in/vanessa-baah-williams-1a4953238/"
        },
        {
          "name": "Methusella Nyongesa Misiko",
          "url": "https://www.linkedin.com/in/methusella-nyongesa-b94a63259/"
        }
      ]
    },
    {
      "id": "coreforge",
      "page": "projects/coreforge.html",
      "title": "CoreForge Starter Kit",
      "number": "03",
      "category": "Software Development",
      "filters": [
        "Software Development",
        "Cybersecurity"
      ],
      "status": "Released · Gumroad and Selar",
      "type": "Commercial developer tool",
      "summary": "A commercial ASP.NET Core 10 MVC starter kit with built-in sign-in, an admin dashboard, and reusable CRUD modules.",
      "stack": [
        "C#",
        "ASP.NET Core 10 MVC",
        "EF Core",
        "SQLite",
        "SQL Server"
      ],
      "visual": "architecture",
      "repo": null,
      "demo": null,
      "private": true,
      "role": "Sole developer · Commercial software product",
      "context": "I built CoreForge to give C# developers a reusable starting point for admin applications. Lite runs on SQLite, while Standard and Pro use SQL Server.",
      "problem": "New web applications repeatedly need the same foundation: authentication, permission checks, data access, administration, and a consistent way to build CRUD features.",
      "solution": "I built a layered MVC solution with ASP.NET Core Identity, structured logging, and reusable CRUD modules. Standard and Pro add user and role management, granular permissions, product management, and validated image uploads.",
      "features": [
        "Lite includes a SQLite migration, sign-in, a profile page, an admin dashboard, and Categories CRUD.",
        "Standard uses SQL Server and adds user and role management, permission overrides, Products CRUD, and local image storage.",
        "Pro adds Azure Blob Storage and Amazon S3 image-storage options, deployment guides, and a commercial licence for up to three developers.",
        "Each edition includes editable C# source, automated tests, and Quick Start documentation."
      ],
      "engineering": [
        "Separate Domain, Application, Infrastructure, Persistence, Web, and API projects",
        "Repository and Unit of Work patterns around EF Core",
        "Documentation identifies implemented features and remaining gaps"
      ],
      "outcome": "I released Lite, Standard, and Pro on Gumroad under UTechnologies. The walkthrough shows the Lite dashboard and Categories module and compares all three editions.",
      "limitation": "The Standard and Pro API projects include authentication and OpenAPI scaffolding for adding endpoints. Pro cloud storage requires your own provider account and configuration.",
      "links": [
        {
          "url": "https://youtu.be/YvcaEYkCG94",
          "label": "Watch the demo"
        },
        {
          "url": "https://techgummo8.gumroad.com/",
          "label": "View on Gumroad"
        },
        {
          "url": "https://selar.com/coreforge-dotnet",
          "label": "View on Selar"
        }
      ],
      "evidence": [
        {
          "url": "https://techgummo8.gumroad.com/l/coreforge-lite",
          "label": "Lite on Gumroad"
        },
        {
          "url": "https://techgummo8.gumroad.com/l/coreforge-standard",
          "label": "Standard on Gumroad"
        },
        {
          "url": "https://techgummo8.gumroad.com/l/coreforge-pro",
          "label": "Pro on Gumroad"
        }
      ]
    },
    {
      "id": "wheei",
      "page": "projects/wheei.html",
      "title": "WHEE Initiative",
      "number": "04",
      "category": "Client Work",
      "filters": [
        "Client Work",
        "Software Development"
      ],
      "status": "Client website · Live",
      "type": "Nonprofit website",
      "summary": "A public website and content-management application for an NGO, combining organisational information with restricted gallery administration.",
      "stack": [
        "C#",
        "ASP.NET Core MVC",
        "EF Core",
        "Bootstrap"
      ],
      "visual": "community",
      "repo": null,
      "demo": "https://wheeinitiative.org/",
      "private": true,
      "role": "Sole developer · Client project",
      "context": "Developed for Women Health Empowerment & Emancipation Initiative. The client hosts the live website.",
      "problem": "The organisation needed an accessible public presence and a controlled way to manage gallery content.",
      "solution": "I developed the NGO website with public information pages and role-restricted gallery administration, using a layered ASP.NET Core application.",
      "features": [
        "Public home, about, and contact information pages",
        "Organisational content and gallery presentation",
        "Role-restricted gallery uploads and deletion",
        "Identity-based account and access management"
      ],
      "engineering": [
        "Separate data-access, model, utility, and web projects",
        "Entity Framework Core for persistent application data",
        "Public content and administrative routes separated with MVC Areas"
      ],
      "outcome": "A client-hosted website available at wheeinitiative.org. Earlier repository versions are consolidated into this case study.",
      "limitation": "The client controls hosting and current live content. Source code is private."
    },
    {
      "id": "mfa-demo",
      "page": "projects/mfa-demo.html",
      "title": "Multi-factor Authentication",
      "number": "05",
      "category": "Cybersecurity",
      "filters": [
        "Cybersecurity",
        "Software Development"
      ],
      "status": "Academic demonstration",
      "type": "Identity & authentication",
      "summary": "A full-stack authentication demonstration with authenticator codes, email OTP fallback, recovery codes, and access/refresh tokens.",
      "stack": [
        "React",
        "Node.js",
        "Express",
        "JWT",
        "TOTP"
      ],
      "visual": "authentication",
      "repo": "https://github.com/usman-idris/mfa_rebuilt_clean",
      "demo": null,
      "private": false,
      "role": "Code developer · Academic project",
      "context": "An academic demonstration connecting a React frontend to an Express authentication API. I developed all project code.",
      "problem": "A password-only login does not demonstrate how a second factor, recovery options, and session tokens fit together in a complete sign-in flow.",
      "solution": "I implemented registration and login, bcrypt password hashing, JWT access and refresh tokens, authenticator-based TOTP setup, email OTP fallback, and recovery codes.",
      "features": [
        "Registration and login with password hashing",
        "QR-based authenticator setup and TOTP verification",
        "Email OTP fallback and backup recovery codes",
        "JWT access and refresh token flows",
        "Input validation and rate limits"
      ],
      "engineering": [
        "Separate React/Vite frontend and Node/Express backend",
        "Small modules for token, MFA, storage, and email behaviour",
        "Documented local setup and demonstration workflow"
      ],
      "outcome": "A documented local prototype that demonstrates an end-to-end MFA user journey.",
      "limitation": "Uses JSON file storage for demonstration. It is not a production authentication service and has no hosted demo."
    },
    {
      "id": "password-checker",
      "page": "projects/password-checker.html",
      "title": "Password Strength Checker",
      "number": "06",
      "category": "Cybersecurity",
      "filters": [
        "Cybersecurity",
        "Software Development"
      ],
      "status": "MIT open source · Local teaching demo",
      "type": "Password feedback & analysis",
      "summary": "A local ASP.NET Core demo that uses invented examples to explain pattern checks, strength scores, and estimated crack time.",
      "stack": [
        "C#",
        "ASP.NET Core MVC",
        "Regex",
        "Bootstrap"
      ],
      "visual": "password",
      "repo": "https://github.com/usman-idris/PasswordChecker",
      "demo": null,
      "private": false,
      "role": "Sole developer · Personal project",
      "context": "A personal project exploring how application logic can turn password checks into understandable feedback.",
      "problem": "A strength label by itself gives little guidance about what made a password weak or how to improve it.",
      "solution": "I built a checker that applies pattern rules and a synthetic wordlist and shows how those checks affect a strength score.",
      "features": [
        "Interactive strength score and feedback",
        "Length, character, repetition, and sequence checks",
        "Synthetic wordlist and weak-pattern detection",
        "Illustrative entropy and crack-time estimates"
      ],
      "engineering": [
        "Password analysis is separated into a dedicated service",
        "Invented examples cover case-insensitive matching and predictable patterns",
        "ASP.NET Core MVC serves the interface and local analysis endpoint"
      ],
      "outcome": "I published version 1.0.0 on GitHub with source archives and local setup instructions.",
      "limitation": "Use invented examples only. The browser sends inputs to the local app, and the scores and crack-time estimates are illustrative.",
      "links": [
        {
          "label": "v1.0.0 source release",
          "url": "https://github.com/usman-idris/PasswordChecker/releases/tag/v1.0.0"
        }
      ]
    },
    {
      "id": "autosysadmin",
      "page": "projects/autosysadmin.html",
      "title": "AutoSysAdmin",
      "number": "07",
      "category": "Software Development",
      "filters": [
        "Software Development",
        "Cybersecurity"
      ],
      "status": "MIT open source · Local administration demo",
      "type": "File administration & log analysis",
      "summary": "A local ASP.NET Core administration tool with managed file storage, authenticated encryption, ZIP operations, and log analysis.",
      "stack": [
        "C#",
        "ASP.NET Core MVC",
        "EF Core",
        "SQL Server"
      ],
      "visual": "automation",
      "repo": "https://github.com/usman-idris/AutoSysAdmin",
      "demo": null,
      "private": false,
      "role": "Sole developer · Personal project",
      "context": "I built this personal project and presented it in my Advanced Programming class.",
      "problem": "File operations, encryption, and log analysis require different workflows. I wanted to make each one accessible in a single local application.",
      "solution": "I built a layered application with separate modules for file management, encryption, archiving, and log analysis. I confined managed files to a dedicated directory outside the web root.",
      "features": [
        "Browse, upload, copy, move, and download managed files",
        "Authenticated encryption for new files and explicit legacy decryption",
        "ZIP creation and extraction within managed storage",
        "Regular-expression log analysis and operation history"
      ],
      "engineering": [
        "Core, Application, Infrastructure, and Web projects",
        "Shared storage boundary for file, encryption, and archive operations",
        "EF Core and SQL Server persistence"
      ],
      "outcome": "I published version 1.0.0 on GitHub as an MIT-licensed source release with setup instructions for .NET 10 and local SQL Server.",
      "limitation": "Designed for one trusted operator on a local machine. Task scheduling remains unfinished.",
      "links": [
        {
          "label": "v1.0.0 source release",
          "url": "https://github.com/usman-idris/AutoSysAdmin/releases/tag/v1.0.0"
        }
      ]
    },
    {
      "id": "animal-matching-game",
      "page": "projects/animal-matching-game.html",
      "title": "Animal Matching Game",
      "number": "08",
      "category": "Software Development",
      "filters": [
        "Software Development"
      ],
      "status": "MIT open source · Windows x64 release",
      "type": "Cross-platform memory game",
      "summary": "A .NET MAUI memory game with shuffled animal pairs, a countdown, a preview phase, locally saved personal bests, and spoken animal cues.",
      "stack": [
        "C#",
        ".NET MAUI",
        "XAML",
        "Preferences",
        "Text-to-Speech"
      ],
      "image": "assets/images/animal-gameplay.webp",
      "imageAlt": "Animal Matching Game running on Windows with a 16-card animal board revealed during the memory preview",
      "gallery": [
        {
          "src": "assets/images/animal-start.webp",
          "caption": "The start screen displays the countdown and the best completion time saved on this device."
        }
      ],
      "visual": "game",
      "repo": "https://github.com/usman-idris/AnimalMatchingGame",
      "demo": null,
      "private": false,
      "role": "Developer · Personal extension of a book exercise",
      "context": "A personal extension of the animal-matching exercise in Head First C#, 5th Edition. I used the exercise as a starting point and extended it with randomized rounds, a preview phase, a timed challenge, persistent personal bests, and text-to-speech cues.",
      "problem": "A simple matching exercise becomes more replayable when each round changes, players have a clear time limit, and progress is remembered between sessions.",
      "solution": "I developed a .NET MAUI application using XAML controls and event-driven C# code. Each round selects eight animal types from a pool of 20, creates matching pairs, shuffles 16 cards, and reveals them for three seconds before the 60-second challenge begins.",
      "features": [
        "Eight matching pairs selected from 20 animal types, with a shuffled board each round",
        "A three-second memory preview followed by a 60-second countdown",
        "Pair-resolution guards that prevent extra selections during asynchronous interactions",
        "A personal best saved locally with MAUI Preferences",
        "Spoken animal-call cues through the device’s text-to-speech service"
      ],
      "engineering": [
        "Fisher–Yates shuffling randomizes the board; the animal lineup cannot repeat immediately",
        "A Stopwatch tracks elapsed time while a dispatcher timer refreshes the interface",
        "MAUI Preferences persists the best successful time on the current device",
        "The project configures Android, iOS, Mac Catalyst, and Windows targets in a single MAUI project"
      ],
      "outcome": "I released version 1.0.0 on GitHub with a self-contained Windows x64 download, source archives, and setup documentation.",
      "limitation": "Based on a Head First C#, 5th Edition exercise. The Windows download is an unsigned ZIP. Android, iOS, and Mac Catalyst are configured as source targets.",
      "links": [
        {
          "label": "Windows download",
          "url": "https://github.com/usman-idris/AnimalMatchingGame/releases/tag/v1.0.0"
        }
      ]
    },
    {
      "id": "career-ledger",
      "page": "projects/career-ledger.html",
      "title": "Career Ledger",
      "number": "09",
      "category": "Software Development",
      "filters": [
        "Software Development"
      ],
      "status": "MIT open source · Runs locally",
      "type": "Job application tracker",
      "summary": "A job application tracker that turns a reusable CV and a job description into an editable draft, with DOCX export and per-application history.",
      "stack": [
        "C#",
        "ASP.NET Core 10 MVC",
        "EF Core",
        "SQL Server"
      ],
      "image": null,
      "imageAlt": null,
      "visual": "architecture",
      "repo": "https://github.com/usman-idris/CareerLedger",
      "demo": null,
      "private": false,
      "role": "Personal software project",
      "context": "Career Ledger brings application tracking and CV tailoring into one workspace. I scoped the workflow around a reusable CV, a saved job description and a draft the applicant can review before downloading.",
      "problem": "Tailoring a CV for several roles makes it easy to lose track of which draft goes with each application and when to follow up.",
      "solution": "The application stores job records and CV drafts in SQL Server. It sends source CV text and the job description to the selected AI provider, then stores the suggested CV and flagged qualifications separately for review.",
      "features": [
        "Track companies, roles, job descriptions, statuses, deadlines and follow-up dates",
        "Import a general CV from DOCX or searchable PDF, or paste and edit its text",
        "Generate drafts with OpenAI, Claude, Gemini or an OpenAI-compatible endpoint",
        "Edit and export DOCX drafts and keep a history for each application"
      ],
      "engineering": [
        "MVC Areas separate application tracking from the general CV profile",
        "EF Core repositories scope records to the signed-in account",
        "A shared provider interface supports cloud APIs and compatible local endpoints",
        "SQL Server row versions protect application and draft edits against stale saves"
      ],
      "outcome": "The core workflow was verified in a browser against SQL Server, covering account isolation, CV import, draft review and DOCX export. Provider adapter checks used simulated responses.",
      "limitation": "The app runs locally and requires SQL Server. Draft generation requires a configured AI endpoint. PDF import supports searchable text.",
      "links": []
    }
  ],
  "otherWork": [
    {
      "title": "SWODEN Intranet",
      "stack": "C# · ASP.NET Core",
      "text": "Internal forms, approval workflows, project administration, and role management.",
      "status": "Earlier organisational work · Private source",
      "repo": null
    },
    {
      "title": "Airport Check-in Simulation",
      "stack": "Java · Object-oriented design",
      "text": "Team coursework modelling passengers, flights, baggage, and check-in management.",
      "status": "Academic project · Private source",
      "repo": null
    },
    {
      "title": "ToDo MVC",
      "stack": "ASP.NET Core MVC",
      "text": "A compact task application with create, read, update, and delete workflows.",
      "status": "Learning project",
      "repo": "https://github.com/usman-idris/ToDo.MVC"
    },
    {
      "title": "Web Scraper",
      "stack": "C# · Console application",
      "text": "A console utility exploring web content extraction.",
      "status": "Learning project",
      "repo": "https://github.com/usman-idris/WebScraperConsole1"
    },
    {
      "title": "Book List MVC",
      "stack": "C# · ASP.NET MVC",
      "text": "A book-list application exploring database-backed CRUD operations.",
      "status": "Learning project",
      "repo": "https://github.com/usman-idris/BookListMVC"
    },
    {
      "title": "Image Upload Application",
      "stack": "C# · ASP.NET Core",
      "text": "An exercise in uploading images and managing their database records.",
      "status": "Learning project",
      "repo": "https://github.com/usman-idris/ImageApp"
    },
    {
      "title": "AI Financial Agent",
      "stack": "Python · Gemini",
      "text": "Forecasting and extraction modules for an affordability challenge; the main entry point remains incomplete.",
      "status": "Experiment · Partial implementation",
      "repo": "https://github.com/usman-idris/ai-financial-agent"
    },
    {
      "title": "Deletion Audit Utilities",
      "stack": "Python · pandas",
      "text": "Identity-resolution and investigation utilities for a data-deletion challenge; no complete agent claimed.",
      "status": "Experiment · Partial implementation",
      "repo": "https://github.com/usman-idris/hackerrank-orchestrate-october26-main"
    }
  ]
};
