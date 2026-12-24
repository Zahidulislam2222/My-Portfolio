/* ========================================
   📝 EDIT THIS SECTION TO UPDATE PORTFOLIO
   ========================================
   
   This is your centralized content configuration.
   Simply change the values below to update your entire portfolio.
   NO code modifications needed anywhere else!
   
   ======================================== */

export const portfolioConfig = {
  /* ========================================
     👤 PERSONAL INFORMATION
     ======================================== */
  personal: {
    name: "Zahidul Islam",
    title: "AI Automation Engineer",
    // Small accent label shown next to the headline
    frontierTag: "Frontier AI",
    // Plain-English explainer line under the headline (so the title is instantly understood)
    tagline: "AI agents, voice tools and business automation—with full-stack, cloud and commerce engineering behind them.",
    // Secondary anchor terms shown as a muted line beneath the headline
    roles: [
      "AI Automation Engineer",
      "RAG & Chatbot Developer",
      "n8n Workflow Developer",
      "API & MCP Integrations"
    ],
    bio: "AI automation engineer building voice-agent tools, browser workflows, RAG assistants and n8n integrations. Recent independent systems include VoiceBridge, Fleetwright, RegenAI and custom Claude Code/Codex workflows with a knowledge MCP. Paid client work covers multilingual RAG, content approvals, lead follow-up and WordPress automation. Full-stack, cloud, WordPress and Shopify engineering support delivery across the whole system.",
    shortBio: "AI agents and automation, custom Claude Code/Codex workflows, full-stack and cloud delivery.",
    location: "Dhaka, Bangladesh",
    email: "muhammadzahidulislam2222@gmail.com", // Replace with your email
    phone: "+8801794739339", // Replace with your phone
    whatsapp: "+8801794739339", // WhatsApp Number
    availability: "Available for Projects", // or "Currently Busy" / "Open to Opportunities"
    availabilityColor: "success", // "success" | "warning" | "destructive"
    resumeUrl: "/Zahidul_Islam_CV.pdf", // Add your resume to public folder
  },

  /* ========================================
     📊 STATISTICS (Animated Counters)
     ======================================== */
  stats: [
    { label: "Selected Projects", value: 36, suffix: "" },
    { label: "VoiceBridge Backend Tests", value: 312, suffix: "" },
    { label: "Kindred Browser Passes", value: 55, suffix: "" },
    { label: "RegenAI Sample Products", value: 6, suffix: "" }
  ],

  /* ========================================
     🔗 SOCIAL MEDIA LINKS
     ======================================== */
  socials: {
    github: "https://github.com/Zahidulislam2222", 
    linkedin: "https://www.linkedin.com/in/zahidul-islam-developer/", 
    twitter: "https://x.com/MdZahid67023693", 
    youtube: "https://www.youtube.com/@FromZahidsKnowledgeofficial",
    facebook: "https://www.facebook.com/fromzahidsknowledge",
    instagram: "https://www.instagram.com/zahidul_islam2222/",
    tiktok: "https://www.tiktok.com/@zahidul_islam2222",
    reddit: "https://www.reddit.com/user/zahidulislam2222/",
    contra: "https://contra.com/zahidul_islam_ioxyv7jr",
    n8n: "https://community.n8n.io/u/zahidul_islam",
    email: "mailto:muhammadzahidulislam2222@gmail.com",
  },

  // MehZ Solution, the agency I founded (April 2026): hero link, contact section and JSON-LD worksFor.
  agency: {
    name: "MehZ Solution",
    website: "https://mehzsolution.com/",
    linkedin: "https://www.linkedin.com/company/mehzsolution/",
    youtube: "https://www.youtube.com/@MehZSolution",
    facebook: "https://www.facebook.com/mehzsolution",
    instagram: "https://www.instagram.com/mehzsolution/",
    twitter: "https://x.com/MehZSolution",
    tiktok: "https://www.tiktok.com/@mehzsolution",
    upwork: "https://www.upwork.com/agencies/2116552981506079476",
  },

  /* ========================================
     🧭 NAVIGATION LINKS
     ======================================== */
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Process", href: "#process" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],

  /* ========================================
     🚀 FEATURED PROJECTS
     ======================================== */

  projects: [
  {
    "id": "voicebridge",
    "title": "VoiceBridge — Voice-Agent Business Platform",
    "category": [
      "ai-ml",
      "automation",
      "fullstack"
    ],
    "description": "An AI receptionist that booked an appointment on a live Retell web call and completed the calendar and CRM jobs, now with a help assistant that cites its sources.",
    "fullDescription": "A deployed single-business voice-agent platform with owner sign-in, grounded knowledge, scoped Retell/Vapi and MCP tools, explicit booking confirmation and durable worker recovery. On October 25 an owner Retell web call joined audio, checked availability and booked a repair visit; the worker then completed the Google Calendar and HubSpot CRM jobs. The caller was a clearly labelled test voice; the agent, engine, worker, database, calendar and CRM were live. The December 10 release (backend 26, frontend 12) adds a help assistant on the website and in the owner console. It answers from 14 approved articles, cites the article behind each answer, and refuses requests for secrets, other businesses' data or actions. On questions it had not seen during development it gave the expected source for 7 of 8 and refused 7 of 7 correctly; 7 of 8 is still below the 90% target. Signed-in operators now reach a live console with Voices, Usage and Help pages, and five access keys and two encryption keys were replaced, with the old keys rejected on all four MCP surfaces. 312 backend tests against real PostgreSQL and 116 frontend tests pass, every release file matched the live server, and all 21 public routes pass the live browser test. The Vapi path, phone numbers, Google OAuth production publishing, a pre-call token check, provider-data deletion, backup replay, external follow-up email, an independent penetration review and a second server remain open. One booked call is a functional result, not a reliability or capacity measurement.",
    "thumbnail": "/studio/voicebridge-cover.webp",
    "technologies": [
      "Python",
      "PostgreSQL",
      "Retell / Vapi",
      "MCP"
    ],
    "achievements": [
      "Deployed release, December 10 · 312 backend and 116 frontend tests pass",
      "Technical overview updated December 10, 2026; release dates, test results and open items stated above"
    ],
    "liveUrl": "https://voicebridge.zahidul-islam.com/",
    "githubUrl": "https://github.com/Zahidulislam2222/voicebridge",
    "featured": true,
    "metrics": {
      "delivery": "Deployed release, December 10 · 312 backend and 116 frontend tests pass"
    },
    "pdfUrl": "/docs/voicebridge-technical-overview.pdf"
  },
  {
    "id": "mediconnect-v3",
    "title": "MediConnect — Multi-Cloud Healthcare Ecosystem",
    "category": [
      "hybrid-cloud",
      "ai-ml",
      "mobile",
      "healthcare"
    ],
    "description": "Connected-care website, regional services and preserved CMS content with separate clinical gates.",
    "fullDescription": "A connected-care project spanning a React website, Strapi CMS, regional backend services, document processing and a separate knowledge stack. The recorded public website release passed 676 unit tests and 77 browser cases with 43 matching local/live files. CMS verification preserved five original articles, all 51 ordered paragraphs and three cover images; two legacy covers remain unavailable. The processor recorded 98 local tests, while live knowledge-stack activation failed before model generation or grounded retrieval was verified. Engineering continues, with changes not yet deployed; phases 3–8, privacy verification and clinical acceptance remain open.",
    "images": [
      "https://github.com/user-attachments/assets/bf8cc79b-d429-4cce-9988-8dc490876cc2",
      "https://github.com/user-attachments/assets/e9fada93-745f-4cf3-b5cd-f7a624242409",
      "https://github.com/user-attachments/assets/2316b86e-b873-40c8-b77f-6fb5bd09a200",
      "https://github.com/user-attachments/assets/909d8852-cb19-4c46-a56d-f0dbefbf9909",
      "https://github.com/user-attachments/assets/7ab08ede-ac83-4a86-9d80-3fdab4b89984",
      "https://github.com/user-attachments/assets/d8988bd6-8923-4dcf-ac95-43ddbf51b589",
      "https://github.com/user-attachments/assets/99c5f98b-bdaf-424e-a293-b3586e056a62"
    ],
    "thumbnail": "https://i9.ytimg.com/vi_webp/vPviXZOjx68/maxresdefault.webp",
    "technologies": [
      "React",
      "Multi-cloud",
      "FHIR"
    ],
    "achievements": [
      "Website and CMS deployed · platform in development",
      "Source review October 14, 2026 · dated verification"
    ],
    "liveUrl": "https://mediconnect.zahidul-islam.com/",
    "githubLinks": [
      {
        "label": "Frontend",
        "url": "https://github.com/Zahidulislam2222/mediconnect-hub"
      },
      {
        "label": "Infrastructure (Production)",
        "url": "https://github.com/Zahidulislam2222/mediconnect-infrastructure-production"
      },
      {
        "label": "Infrastructure (Develop)",
        "url": "https://github.com/Zahidulislam2222/mediconnect-infrastructure-develop"
      },
      {
        "label": "Backend (Strapi CMS)",
        "url": "https://github.com/Zahidulislam2222/mediconnect-cms"
      },
      {
        "label": "RAG knowledge service",
        "url": "https://github.com/Zahidulislam2222/mediconnect-rag"
      }
    ],
    "pdfLinks": [
      {
        "label": "Technical Overview",
        "url": "/docs/mediconnect-technical-overview.pdf"
      }
    ],
    "videoId": "vPviXZOjx68",
    "playlistId": "PLMcNHEox3lJWlpHKrZwpWaA3ZMHrB2al1",
    "featured": false,
    "isHealthcare": true,
    "isHybridCloud": true,
    "isStrapi": true,
    "metrics": {
      "delivery": "Website and CMS deployed · platform in development"
    }
  },
  {
    "id": "rag-production-stack",
    "title": "RAG Production Stack — Healthcare AI Infrastructure",
    "category": [
      "ai-ml",
      "hybrid-cloud",
      "healthcare"
    ],
    "images": [
      "https://github.com/user-attachments/assets/ae15af25-9d1f-4d85-aa9c-d949a775f8ed",
      "https://github.com/user-attachments/assets/3717f990-a7af-486c-a015-5eaeac1b6566",
      "https://github.com/user-attachments/assets/52babe2f-1ecd-4b03-bbaf-64e03d80868f"
    ],
    "description": "Retrieval infrastructure with explicit operational boundaries.",
    "fullDescription": "Containerized retrieval infrastructure with nine core services and fourteen profile-activated services, authentication, network isolation, metrics/logs/traces and encrypted-backup workflows. Published as MIT-licensed open source, with hosted Gitleaks, Semgrep and Bandit checks passing. The documentation establishes configuration and source intent; it does not claim a currently healthy deployment or compliance certification.",
    "thumbnail": "/studio/rag-production-stack-cover.webp",
    "technologies": [
      "Docker",
      "LightRAG",
      "Observability"
    ],
    "achievements": [
      "Source-reconciled infrastructure",
      "Open-source public edition, September 24, 2026"
    ],
    "githubLinks": [
      {
        "label": "Infrastructure",
        "url": "https://github.com/Zahidulislam2222/rag-production-stack"
      }
    ],
    "pdfLinks": [
      {
        "label": "Technical Overview",
        "url": "/docs/rag-production-stack-technical-overview.pdf"
      }
    ],
    "featured": false,
    "isHybridCloud": true,
    "metrics": {
      "delivery": "Source-reconciled infrastructure"
    }
  },
  {
    "id": "chronos",
    "title": "Chronos V2 — Headless E-Commerce Platform",
    "category": [
      "wordpress",
      "fullstack"
    ],
    "description": "Headless WooCommerce watch store with a React storefront, a spend-capped AI shopping guide, Stripe test checkout, nightly backups and a tested rebuild.",
    "fullDescription": "A React 19 and TypeScript storefront where WordPress and WooCommerce own content, products, prices, stock, accounts and orders; every public page is pre-rendered, and editors publish in WordPress without a rebuild. Release 07 went live on November 25, 2026. The AI guide answers from approved help content on two zero-data-retention endpoints: in the live check 12 of 13 questions were answered as expected, including refusals of prompt-injection and off-topic requests, at a median of 0.95 seconds, and it stays inside a USD 0.10 lifetime spending cap with no access to customer records and no action tools. Sign-in and password reset now give the same answer for real and unknown accounts (37 of 37 live checks), and GraphQL debug output and introspection are off. Encrypted backups leave the server every night with a completed restore drill, availability is checked every 30 minutes, contact messages are deleted after 30 days, and a clean Ubuntu container rehearsal reached a verified backend in 8 minutes 40 seconds. The patched Nginx and Node images report zero high or critical findings, all 76 deployed frontend files match the reviewed build, and four pull requests passed ten required checks with 71 PHP tests and 42 guide tests. Checkout was verified on October 21 with a hosted Stripe test payment, 222 commerce checks and 33 browser checks across three engines. Payments stay in Stripe test mode and nothing is shipped; million-session capacity and uptime objectives are roadmap targets, not measurements.",
    "images": [
      "https://github.com/user-attachments/assets/0e39a15d-5c5e-4ee4-ae00-2b3142826883",
      "https://github.com/user-attachments/assets/d9d62479-f198-4e0f-8df2-64fc045f5392",
      "https://github.com/user-attachments/assets/37d02e7d-d9a8-4965-a47b-9e47eb6a35b4",
      "https://github.com/user-attachments/assets/5bcea2d0-7e62-47ce-80d6-20096fd6cd36",
      "https://github.com/user-attachments/assets/2ceb6440-cd38-4bd7-845f-d43c8d7f2d3a",
      "https://github.com/user-attachments/assets/6b7c0786-58e2-4403-9264-6334c7c4e54e",
      "https://github.com/user-attachments/assets/aa52d0e0-eeae-405c-8aff-f97db1ae33ed",
      "https://github.com/user-attachments/assets/32429d45-492f-4aae-9aa7-8cb316afd639",
      "https://github.com/user-attachments/assets/e0ec35e0-08bb-43e6-ae2b-3571d1297062",
      "https://github.com/user-attachments/assets/6db323fd-31dd-4f98-a71e-096004027647"
    ],
    "thumbnail": "https://github.com/user-attachments/assets/0e39a15d-5c5e-4ee4-ae00-2b3142826883",
    "technologies": [
      "React",
      "WordPress",
      "WooCommerce"
    ],
    "achievements": [
      "Deployed release 07 · test checkout only",
      "Google Doc technical overview updated November 25, 2026"
    ],
    "liveUrl": "https://chronos.zahidul-islam.com/",
    "githubLinks": [
      {
        "label": "Project",
        "url": "https://github.com/Zahidulislam2222/Chronos"
      }
    ],
    "pdfLinks": [
      {
        "label": "Full Documentation",
        "url": "/docs/chronos-technical-overview.pdf"
      }
    ],
    "featured": false,
    "isHeadless": true,
    "isWordpress": true,
    "metrics": {
      "delivery": "Deployed release 07 · test checkout only"
    }
  },
  {
    "id": "equipcert",
    "title": "EquipCert AI — Safety Inspection SaaS",
    "category": [
      "mobile",
      "ai-ml",
      "fullstack"
    ],
    "description": "Web and mobile inspection app: photo, location, checklist and signature evidence captured offline, team invitations, an in-app AI help assistant and PDF reports.",
    "fullDescription": "An equipment-inspection application built with Next.js, Flutter and Supabase: technicians capture photos, location, checklists and signatures, also offline, and managers get corrective actions, audit records and PDF reports. The November 25 release adds team membership through expiring single-use invitations with the plan's seat limit enforced by the database, signing consent stored by the server with the wording version (the database refuses a signed inspection without it), and an in-app AI help assistant on web and mobile that answers from the product's help articles, says it is AI and answered 12 of 12 evaluation questions. A new browser suite drives the real application under the production security policy; together with an independent review and continuous integration it found fifteen defects that unit tests had missed, all fixed and retested, such as offline inspections not being sent when the app was reopened and a completed inspection not moving the next due date. On November 25 all 147 deployed files matched the build, 15 of 15 signed-in checks passed on the live site, five CI jobs passed across web, Android and iOS, and 144 web unit tests, 447 native-client tests, 18 browser tests and 28 of 28 tenant-isolation and audit tests pass with all eleven database migrations applied. Commercial payments, an off-machine signing-key backup and a completed restore drill remain open; capacity figures are design targets, and inspection evidence is not regulatory certification.",
    "images": [
      "https://github.com/user-attachments/assets/8d305d49-f097-49fd-bd19-f6dbd12b131c",
      "https://github.com/user-attachments/assets/840c5056-8fcc-43ab-a04d-ad6dc14e87f8",
      "https://github.com/user-attachments/assets/59c83cf7-4b42-4b64-8747-33269a3492e8",
      "https://github.com/user-attachments/assets/65c64ba9-7617-4b43-8aa4-421b252409ff",
      "https://github.com/user-attachments/assets/ee679dff-4198-4237-a82c-ba9085b5fa5c",
      "https://github.com/user-attachments/assets/e51500e1-7432-4726-8b7a-b5648d662240",
      "https://github.com/user-attachments/assets/4effeab9-be92-4df2-ab5e-6e5cdfe5eec8",
      "https://github.com/user-attachments/assets/48e681c8-586e-4b8f-8a7a-65d6943aae41",
      "https://github.com/user-attachments/assets/40a505dd-2915-4aac-bda5-49449ab677bb",
      "https://github.com/user-attachments/assets/4ff44b00-a35c-4d07-9d1b-6bfe13a88d08"
    ],
    "thumbnail": "https://github.com/user-attachments/assets/8d305d49-f097-49fd-bd19-f6dbd12b131c",
    "technologies": [
      "Next.js",
      "Flutter",
      "Supabase"
    ],
    "achievements": [
      "Deployed release, November 25 · browser-flow and signed-in checks pass",
      "Google Doc technical overview reviewed November 25, 2026"
    ],
    "liveUrl": "https://equipcert.zahidul-islam.com/",
    "githubLinks": [
      {
        "label": "Project",
        "url": "https://github.com/Zahidulislam2222/equip-cert"
      }
    ],
    "pdfLinks": [
      {
        "label": "AI Blueprint",
        "url": "/docs/equipcert-technical-overview.pdf"
      }
    ],
    "featured": false,
    "isHeadless": true,
    "isContentful": true,
    "metrics": {
      "delivery": "Deployed release, November 25 · browser-flow and signed-in checks pass"
    }
  },
  {
    "id": "jwalker-knowledge-assistant",
    "title": "Creator Knowledge Assistant — Public WordPress RAG",
    "category": [
      "ai-ml",
      "wordpress",
      "fullstack"
    ],
    "description": "Turn a creator’s public videos into source-linked answers.",
    "fullDescription": "A public WordPress knowledge assistant grounded in approved YouTube material. FastAPI combines SQLite FTS5, local embeddings and rank fusion without a hosted vector database. Relevance checks and source citations constrain answers; paid membership and course material are excluded from the public release. Manifest checks, atomic knowledge updates, daily refresh and scheduled backups support operations. The September 29 go-live record includes a real grounded answer with five sources, a public homepage check and execution of the actual scheduled backup command. The earlier members-only brief is historical.",
    "thumbnail": "/studio/jwalker-knowledge-assistant-cover.webp",
    "technologies": [
      "FastAPI",
      "SQLite FTS5",
      "WordPress"
    ],
    "achievements": [
      "Public WordPress assistant · deployed September 29",
      "September 29 release records · October 10 public case study"
    ],
    "featured": true,
    "isWordpress": true,
    "metrics": {
      "delivery": "Public WordPress assistant · deployed September 29"
    },
    "pdfUrl": "/docs/jwalker-knowledge-assistant-technical-overview.pdf"
  },
  {
    "id": "everyday-dental-surgery",
    "title": "Everyday Dental — Independent Clinic Platform Build (Sample Data)",
    "category": [
      "healthcare",
      "fullstack",
      "compliance"
    ],
    "description": "Independent build of a bilingual dental clinic platform: a live website with a patient journey, and a messaging service that syncs follow-up campaigns to HighLevel in a sandbox location. No real patient records.",
    "fullDescription": "An independent build of a dental clinic platform, not a client project and not a real practice, in three separate parts. The public website is live in English and Bangla with more than 20 pages and an interactive patient journey that walks through appointment, consent, legal-hold, erasure and record-export steps on a sample record held in browser memory. The patient messaging service, released on November 25, 2026, is a Python (FastAPI, PostgreSQL) service that turns signed patient-record events into three follow-up campaigns (new patient intake, recall and treatment follow-through; 28 versioned messages) and syncs them to HighLevel CRM workflows in a sandbox location. Consent is tracked per channel and opt-outs always win. A patient is in one campaign at a time, enrolments wait while a workflow is unpublished, patients who share a phone or email stay separate, and an audited kill switch pauses everything. Message sending is switched off. The clinical backend (Supabase Edge Functions and PostgreSQL migrations) stays disabled: all 11 endpoints sit behind a release guard and returned the expected 503. Verification: 157 messaging tests pass, including database, permission and concurrency tests on real PostgreSQL; 20 of 20 website tests and 24 of 24 browser tests pass, accessibility checks included; and 138 of 138 release files match the reviewed build. No real patient data is collected; clinical database behavior, delivery through real providers and full WCAG 2.2 AA conformance are not yet verified, and the platform is not certified against HIPAA or GDPR.",
    "images": [
      "https://github.com/user-attachments/assets/62a8b78c-4d66-4f62-8998-cc71edd2cb32",
      "https://github.com/user-attachments/assets/1fe6bd5b-8f25-4601-80bc-a52d93fcfca8",
      "https://github.com/user-attachments/assets/bb0618a9-50ff-4fa4-acc2-7bc21bdeb7aa",
      "https://github.com/user-attachments/assets/f3f117cc-fd7d-4079-a13f-1aa7cf7f2200",
      "https://github.com/user-attachments/assets/7a961f32-9563-48d2-ad60-35d8aa4455e3"
    ],
    "thumbnail": "/studio/everyday-dental-surgery-cover.webp",
    "technologies": [
      "React",
      "Python / FastAPI",
      "PostgreSQL",
      "HighLevel",
      "Bilingual"
    ],
    "achievements": [
      "Independent build · website live, messaging service on sample data",
      "Google Doc technical overview, November 2026 edition"
    ],
    "liveUrl": "https://dental.zahidul-islam.com/",
    "githubLinks": [
      {
        "label": "Full Stack",
        "url": "https://github.com/Zahidulislam2222/dental-clinic"
      }
    ],
    "pdfLinks": [
      {
        "label": "Project Documentation",
        "url": "/docs/everyday-dental-surgery-technical-overview.pdf"
      }
    ],
    "videoId": "8QjGhAE7gpw",
    "featured": false,
    "isHealthcare": true,
    "metrics": {
      "delivery": "Independent build · website live, messaging service on sample data"
    }
  },
  {
    "id": "groza-ada-compliance",
    "title": "Groza Learning Center — Accessibility & Cookie Consent (Client Project)",
    "category": [
      "wordpress",
      "compliance",
      "fullstack"
    ],
    "description": "Problem: A Los Angeles learning center's WordPress/Elementor site had 100+ accessibility errors across 30+ pages, 200+ color contrast failures, tracking scripts firing without consent, and an accessibility overlay requiring review. Solution: Accessibility remediation targeting WCAG 2.1 AA via 6 server-side PHP code snippets (zero theme modifications), GDPR cookie consent with CookieYes (25 cookies categorized), and custom PHP output buffer that strips 4 hardcoded tracking scripts (Meta Pixel, AdRoll, Google Ads, Bing UET) before consent and reloads after — verified 0 Facebook requests before consent across 16 pages.",
    "fullDescription": "Groza Learning Center is a real client project (Upwork contract, April 2026) — accessibility remediation and cookie-consent implementation for a WordPress/Elementor education website in Los Angeles.\n\nPHASE 1: ACCESSIBILITY REMEDIATION\nFull WAVE + Lighthouse audit across 30+ pages. Fixed 100+ accessibility errors: 50+ missing alt texts (WP_HTML_Tag_Processor), broken ARIA references on mega-menus, empty buttons/links (search, nav, social icons), missing form labels (reCAPTCHA, CF7), broken skip navigation, heading hierarchy issues. Resolved 200+ color contrast failures with 15 distinct color corrections (all meeting 4.5:1 AA minimum). Disabled the UserWay overlay widget. All fixes via server-side PHP Code Snippets — zero theme or plugin files modified, fully reversible.\n\nPHASE 2: TRACKING & PRIVACY CLEANUP\nRemoved dead Universal Analytics (loading for ~2 years to shut-down endpoint). Restricted reCAPTCHA v3 to form pages only (was loading on all 30+ pages). Switched YouTube embeds to privacy-enhanced mode (youtube-nocookie.com), future-proof for any new videos.\n\nPHASE 3: COOKIE CONSENT CONTROLS\nInstalled CookieYes consent banner shown worldwide. Scanned and categorized 25 cookies across 4 categories (Necessary, Analytics, Advertisement, Functional). Manually fixed 3 cookies auto-scan missed. Enabled Google Consent Mode and Microsoft UET Consent Mode.\n\nPHASE 4: CONSENT-BASED SCRIPT BLOCKING\nDiscovered 4 tracking scripts hardcoded directly in HTML (not managed by any WordPress plugin). Built custom PHP output buffer solution: strips scripts from HTML at server level using preg_replace, stores in JS function in footer, reads cookieyes-consent cookie, loads scripts only after \"advertisement\" consent, listens for real-time consent changes. Verified: 0 Facebook requests before consent, full tracking after Accept, across 16 pages.\n\nKEY PHP TECHNIQUES\nWP_HTML_Tag_Processor for alt text injection, style_loader_tag filter for contrast CSS overrides, str_ireplace for site-wide text replacements, ob_start output buffer for GDPR script masking, preg_replace for tracking script removal, wp_dequeue_script for conditional reCAPTCHA loading.",
    "images": [
      "https://github.com/user-attachments/assets/d10d1fad-7eb2-4b19-b0fe-264645c063d3",
      "https://github.com/user-attachments/assets/9c02e98d-5551-4ae9-a206-c870d57e07d8",
      "https://github.com/user-attachments/assets/664c7d2c-1dd1-4eb8-b8a8-f42c578f079d",
      "https://github.com/user-attachments/assets/fe3d08ad-0156-41b9-8f23-a8d5f04a9b0b"
    ],
    "thumbnail": "https://github.com/user-attachments/assets/d10d1fad-7eb2-4b19-b0fe-264645c063d3",
    "technologies": [
      "WordPress + Elementor (Client Site)",
      "PHP 8.x (6 Custom Code Snippets)",
      "WP_HTML_Tag_Processor (Alt Text Injection)",
      "style_loader_tag Filter (Contrast CSS Overrides)",
      "PHP Output Buffer (GDPR Script Masking)",
      "preg_replace (Tracking Script Removal)",
      "CookieYes (GDPR Consent — 25 Cookies Categorized)",
      "Google Consent Mode + Microsoft UET Consent Mode",
      "WAVE Accessibility Evaluator",
      "Google Lighthouse",
      "WCAG 2.1 Level AA Standard",
      "Contact Form 7 + reCAPTCHA v3"
    ],
    "achievements": [
      "Real client project (Upwork contract) — not a personal project",
      "100+ accessibility errors fixed across 30+ pages — all via server-side PHP, zero theme modifications",
      "200+ color contrast failures resolved with 15 distinct corrections (all meeting WCAG AA 4.5:1 minimum)",
      "Removed the accessibility overlay and applied native code-level accessibility fixes",
      "Built custom PHP output buffer to strip 4 hardcoded tracking scripts before consent and reload after — verified 0 Facebook requests before consent",
      "GDPR cookie consent system: 25 cookies scanned, categorized, and managed across 4 categories",
      "Restricted reCAPTCHA v3 to form pages only (was loading on all 30+ pages unnecessarily)",
      "YouTube embeds switched to privacy-enhanced mode site-wide — future-proof for new videos",
      "All 6 code snippets fully reversible — deactivate to revert any change",
      "16 pages checked after accessibility remediation and consent-control changes"
    ],
    "liveUrl": "https://grozalearningcenter.com",
    "pdfLinks": [
      {
        "label": "Case Study",
        "url": "https://github.com/user-attachments/files/26782337/ADA.GDPR.Compliance.Case.Study.Groza.Learning.Center._.Zahidul.Islam.pdf"
      }
    ],
    "featured": false,
    "isWordpress": true,
    "metrics": {
      "client": "Real Upwork Client (Los Angeles, CA)",
      "pages": "30+ Pages Audited & Fixed",
      "errors": "100+ ADA Errors Fixed + 200+ Contrast Fixes",
      "scope": "Accessibility remediation and consent controls",
      "method": "6 PHP Code Snippets (Zero Theme Modifications)",
      "cookies": "25 Cookies Categorized + 4 Tracking Scripts Blocked Before Consent",
      "verification": "WAVE 0 Errors + 16 Pages Individually Tested",
      "reversibility": "100% Reversible (Snippet-Based Architecture)"
    }
  },
  {
    "id": "healthcode-analysis",
    "title": "HealthCode Analysis — Native WordPress Editorial Build",
    "category": [
      "wordpress",
      "ai-ml",
      "automation"
    ],
    "description": "A native WordPress and Elementor health-technology magazine with a careful site guide: it refuses medical advice, always shows emergency numbers and answers only from the site's own pages.",
    "fullDescription": "A deployed WordPress/Elementor editorial site with 66 native pages and no HTML widgets, a device-local library and search, and six educational tools. The December 4 release adds a site guide, \"Ask the library\", that runs in the browser, links only to the site's own pages, always shows an emergency line and refuses medical advice. Optional \"Ask AI\" answers went live the same day, after an independent security review whose findings were all fixed. On a fresh question set they scored 22 of 22 page answers, 10 of 10 uncovered questions, 12 of 12 medical refusals and 8 of 8 injection attempts. In that set 7 of 8 emergencies were recognised, and the eighth was stopped before any AI call by the medical check, whose reply also names the emergency numbers. On its own separate set the in-browser guide recognised 21 of 30 emergencies and 29 of 30 medical questions, so the emergency line that is always on screen is the main safeguard. AI use is capped at USD 0.16 a day. Twelve offline suites pass 427+ checks, live checks passed 21 of 21 for HTTP and security and 13 of 13 for browser use, and all 129 deployed files match the reviewed release. Backups run every day with an off-server copy, and an isolated restore passed. Imported articles still await editorial review and stay out of search engines until then. Clinical validity, full legal compliance and million-reader capacity are not claimed.",
    "images": [
      "https://github.com/user-attachments/assets/477fc801-f7da-436e-b8a7-574368524761",
      "https://github.com/user-attachments/assets/cc032c66-001f-489c-b268-034cd2f2a0d3",
      "https://github.com/user-attachments/assets/4970ec40-054d-444e-aa21-be5ca70c1c5d",
      "https://github.com/user-attachments/assets/8e83b63e-a7f3-4a9f-8b25-125cc8bf99fd",
      "https://github.com/user-attachments/assets/fe990c5c-2bb5-4b39-8026-38d8d9b6b246",
      "https://github.com/user-attachments/assets/c468b2dc-7b13-4d79-82d8-fd23c1ce34bb",
      "https://github.com/user-attachments/assets/595c9b9f-c638-451e-a3f9-bb8a9a7ccc15",
      "https://github.com/user-attachments/assets/fe85be49-936a-40c9-98c8-cf7edb45fd5c",
      "https://github.com/user-attachments/assets/5bf5b759-4804-4c34-a10e-6f24fac56552",
      "https://github.com/user-attachments/assets/3314894b-1c7d-421b-8805-bce79550bacf",
      "https://github.com/user-attachments/assets/60ade495-282a-461b-b080-a2cd92f1076d",
      "https://github.com/user-attachments/assets/ba672bdf-f5b7-4a2c-ba28-3631aef04230",
      "https://github.com/user-attachments/assets/d5c41b2f-6c6f-4932-9133-e95d328ea144"
    ],
    "thumbnail": "https://github.com/user-attachments/assets/477fc801-f7da-436e-b8a7-574368524761",
    "technologies": [
      "WordPress",
      "Elementor",
      "Browser tools",
      "AI site guide"
    ],
    "achievements": [
      "Release live December 4 · 427+ offline checks pass, 21 of 21 live HTTP and security checks",
      "Technical overview updated December 4, 2026; release dates, test results and open items stated above"
    ],
    "liveUrl": "https://healthcodeanalysis.zahidul-islam.com/",
    "githubLinks": [
      {
        "label": "Project",
        "url": "https://github.com/Zahidulislam2222/healthcodeanalysis"
      }
    ],
    "pdfLinks": [
      {
        "label": "Analysis Engine",
        "url": "/docs/healthcode-analysis-technical-overview.pdf"
      }
    ],
    "featured": false,
    "isWordpress": true,
    "metrics": {
      "delivery": "Release live December 4 · 427+ offline checks pass, 21 of 21 live HTTP and security checks"
    }
  },
  {
    "id": "n8n-automations",
    "title": "n8n Automation Workflows",
    "category": [
      "automation",
      "ai-ml"
    ],
    "description": "Sample workflows for research, lead scoring and alert routing.",
    "fullDescription": "A collection of n8n sample workflows for public-source research, lead scoring and alert routing. Production use, delivery rates and scale are not established by the retained overview. See the paid client follow-up and campaign projects for verified business delivery.",
    "images": [
      "https://github.com/user-attachments/assets/532f7e9f-23fd-4135-9b28-d7c3f0814b74",
      "https://github.com/user-attachments/assets/75756f74-5d72-4e7f-8425-a8a7fc65ef8a",
      "https://github.com/user-attachments/assets/5aa347a2-b07e-4c3d-ad90-8cffd177b56a",
      "https://github.com/user-attachments/assets/f82acfd2-eec3-4075-b29a-a8eb161808e5",
      "https://github.com/user-attachments/assets/f504a8ce-f0ce-4a3b-bb65-7b82e2714b88"
    ],
    "thumbnail": "https://github.com/user-attachments/assets/532f7e9f-23fd-4135-9b28-d7c3f0814b74",
    "technologies": [
      "n8n",
      "Node.js",
      "Python",
      "Google Gemini API",
      "Trello",
      "Wikipedia Tool",
      "Docker"
    ],
    "achievements": [
      "Sample workflows"
    ],
    "githubLinks": [
      {
        "label": "Project",
        "url": "https://github.com/Zahidulislam2222/n8n-workflows"
      }
    ],
    "featured": false,
    "metrics": {
      "scope": "Sample workflow collection"
    }
  },
  {
    "id": "digital-agency-automation",
    "title": "Agency - Lead Generation & Automation",
    "category": [
      "wordpress"
    ],
    "description": "Historical website build with lead-capture interface designs.",
    "fullDescription": "Historical portfolio build of website design and lead-capture interfaces. The current evidence does not establish commercial conversion improvements, measured performance or a fully automated production sales pipeline.",
    "images": [
      "https://github.com/user-attachments/assets/496aa811-c40f-447d-b846-8460417500aa",
      "https://github.com/user-attachments/assets/8abf74d0-f7a9-4071-b34e-98e4884ce876",
      "https://github.com/user-attachments/assets/ffbcfe7f-7818-4f6b-b4ba-9d006e3034a7",
      "https://github.com/user-attachments/assets/ad941c42-557a-4875-b655-541136b73af3",
      "https://github.com/user-attachments/assets/95fe75f3-abbd-4dbd-b6ec-976e93cbbbf1",
      "https://github.com/user-attachments/assets/c097b561-c74f-43ba-b896-5786118e4554",
      "https://github.com/user-attachments/assets/5771cf5c-af0a-4af5-9a96-ad860f6016c2",
      "https://github.com/user-attachments/assets/0f0b4429-a086-4dac-a5c6-cc3b0512a6c8",
      "https://github.com/user-attachments/assets/ff9fdb6e-5cc1-4298-86ca-3e5687e2b184"
    ],
    "thumbnail": "https://github.com/user-attachments/assets/496aa811-c40f-447d-b846-8460417500aa",
    "technologies": [
      "Cloudflare Workers",
      "Calendly API",
      "MetForm",
      "Elementor Pro",
      "Jeg Kit",
      "Custom CSS"
    ],
    "achievements": [
      "Historical website build"
    ],
    "featured": false,
    "isWordpress": true,
    "metrics": {
      "scope": "Historical build"
    }
  },
  {
    "id": "medical-clinic-hub",
    "title": "Clinic - Healthcare Service & Trust Platform",
    "category": [
      "wordpress",
      "healthcare"
    ],
    "description": "Historical website build with lead-capture interface designs.",
    "fullDescription": "Historical portfolio build of website design and lead-capture interfaces. The current evidence does not establish commercial conversion improvements, measured performance or a fully automated production sales pipeline.",
    "images": [
      "https://github.com/user-attachments/assets/79558be8-09f7-4f7e-9a70-10d3ba281264",
      "https://github.com/user-attachments/assets/c80cdf44-f757-467a-a347-4480018b69fa",
      "https://github.com/user-attachments/assets/77245363-5ed0-435f-8dcf-0346e13a1760",
      "https://github.com/user-attachments/assets/61931431-956f-45ae-a5c8-a2f0b3120d9f",
      "https://github.com/user-attachments/assets/f0a7788a-c883-4531-8fe0-4d8a657a0774",
      "https://github.com/user-attachments/assets/ec2a6e62-4ef5-491c-a118-e94839cf4c84",
      "https://github.com/user-attachments/assets/976b9c5e-b84f-482b-b029-97130b05c6e1",
      "https://github.com/user-attachments/assets/09daa3bf-e27a-4266-9354-c46a6604710b",
      "https://github.com/user-attachments/assets/c99ba202-15f5-40c0-9c40-f35e64789605",
      "https://github.com/user-attachments/assets/156dd930-4f8a-4c0a-b407-50deb06c1654"
    ],
    "thumbnail": "https://github.com/user-attachments/assets/79558be8-09f7-4f7e-9a70-10d3ba281264",
    "technologies": [
      "WordPress",
      "Elementor",
      "Royal Addons",
      "MetForm",
      "Jeg Kit",
      "Google Maps API"
    ],
    "achievements": [
      "Historical website build"
    ],
    "featured": false,
    "isWordpress": true,
    "metrics": {
      "scope": "Historical build"
    }
  },
  {
    "id": "email-finder",
    "title": "EmailFinder — Public Web & DNS Research Tool",
    "category": [
      "fullstack",
      "automation"
    ],
    "description": "Explainable business-email research using HTTP and DNS signals.",
    "fullDescription": "A Python research CLI with find, verify, scrape and batch commands. Public website evidence, DNS configuration and address patterns produce explainable candidates without SMTP probing. October 14 local verification passed all 23 collected tests with the declared dnspython dependency and checked CLI help. No live DNS, website, avatar or code-hosting lookup was repeated in that review. A candidate score does not prove mailbox ownership, deliverability or consent.",
    "thumbnail": "/studio/email-finder-cover.webp",
    "technologies": [
      "Python",
      "HTTP",
      "DNS"
    ],
    "achievements": [
      "Local CLI · 23 deterministic tests verified",
      "Source review October 14, 2026 · dated verification"
    ],
    "githubLinks": [
      {
        "label": "Project",
        "url": "https://github.com/Zahidulislam2222/email-finder"
      }
    ],
    "featured": false,
    "metrics": {
      "delivery": "Local CLI · 23 deterministic tests verified"
    },
    "pdfUrl": "/docs/emailfinder-technical-overview.pdf"
  },
  {
    "id": "yuktha-wellness",
    "title": "Yuktha Wellness — Multi-Condition AI Health Chatbot (M1–M3, Client Project)",
    "category": [
      "ai-ml",
      "fullstack",
      "healthcare"
    ],
    "description": "A better answer starts with better retrieval.",
    "fullDescription": "Paid client engineering for a multilingual health assistant: hybrid dense and keyword retrieval, cross-encoder reranking, emergency/crisis handling, structured grounding checks, SSE streaming and Redis caching. Web chat and controlled WhatsApp routing connect to the platform. Later work separates user-authored memory from generated replies and improves multilingual retrieval and image-only handling. The August release record includes 28 passing backend test files and a nine-check namespace migration. The recorded full latency target remains unmet; clinical content and final tone require human review. Historical deployment drift remains documented, so these records do not establish current source-to-live parity.",
    "thumbnail": "/studio/yuktha-wellness-cover.webp",
    "technologies": [
      "Node.js",
      "Hybrid RAG",
      "Pinecone"
    ],
    "achievements": [
      "Production assistant · human judgment required",
      "August release records · October 10 public case study"
    ],
    "featured": true,
    "isHealthcare": true,
    "metrics": {
      "delivery": "Production assistant · human judgment required"
    },
    "pdfUrl": "/docs/yuktha-wellness-technical-overview.pdf",
    "liveUrl": "https://yuktha.com/"
  },
  {
    "id": "regenai-shopify",
    "thumbnail": "/studio/regenai-shopify-cover.webp",
    "title": "RegenAI — Shopify Hydrogen & AI Support Studio",
    "category": [
      "shopify",
      "fullstack",
      "ai-ml"
    ],
    "description": "A Shopify storefront with 3D products, an AI support assistant that prepares replies and refunds for a person to approve, and a merchant app with checkout safety rules.",
    "fullDescription": "My own build: a store in three parts that work as one. The storefront, made with Shopify Hydrogen, has interactive 3D products, comparison, a product finder and a journal. The support assistant answers from the store's own catalog and rules, can look at a photo of a damaged item, and prepares a reply or a refund. A person approves the exact amount and text. One approval allows exactly one refund and one reply, and an unclear result is held for a person, never repeated. On December 11, 2026 this ran on a test order: one refund of $149.00 in Shopify's test mode and one email reply, and a second approval was refused. The merchant app was installed and uninstalled for real on a staging server, and its two safety rules were proven inside Shopify's checkout. 584 automated tests pass in the three main parts, and all nine steps of the shopping journey pass with the NVDA screen reader, run by a script. Going back to the previous version took 45 seconds on the live site, and the assistant's data is copied every 15 minutes. On a simulated phone, Lighthouse gives the catalog 95 of 100 and the 3D home page 57 to 58. Ordering is not open yet: the six products are original designs that still need production, and refunds and email replies are switched off on the live site.",
    "technologies": [
      "Shopify Hydrogen",
      "Python / FastAPI",
      "Claude",
      "Three.js",
      "Rust / WebAssembly"
    ],
    "achievements": [
      "One approval, one refund and one reply on a test order; a second approval was refused",
      "584 automated tests pass in the three main parts"
    ],
    "liveUrl": "https://regenai.zahidul-islam.com/",
    "githubUrl": "https://github.com/Zahidulislam2222/regenai",
    "featured": true,
    "isHeadless": true,
    "metrics": {
      "delivery": "Storefront and support assistant live · ordering not open yet"
    },
    "pdfUrl": "/docs/regenai-build-snapshot.pdf"
  },
  {
    "id": "kindred-grove",
    "thumbnail": "/studio/kindred-grove-cover.webp",
    "title": "Kindred Grove — Published Custom Shopify Storefront",
    "category": [
      "shopify",
      "fullstack"
    ],
    "description": "A Shopify storefront with a film-led homepage, careful cart and consent engineering, and a read-only AI shopping assistant in testing.",
    "fullDescription": "An independent build, not client work: a premium pantry storefront made with Shopify Liquid, CSS and vanilla JavaScript Web Components, with a film-led homepage, a cart drawer, a pantry quiz, consent controls and seven native content pages. The December 22 release made it faster. On a simulated slow phone the first picture of the homepage film arrives after 4.4 seconds instead of 32.4, and the largest paint fell from 4.18 to 2.44 seconds. Shoppers get a clear message when Shopify refuses an item, and the newest gift note is saved even while the cart is busy. Beside the store there is a read-only AI shopping assistant. It answers questions about products and store pages with Shopify's own prices, says that it is AI, and cannot change a cart or an order. All 27 fixed test questions met the bar. It is deployed for testing and not shown to visitors yet. 313 automated tests pass and all 158 published files match the reviewed release. An automatic check from outside runs several times a day and sends an email when the store stops answering, and restoring an earlier release was rehearsed twice on an unpublished theme, about 20 seconds of machine time each. Shopify's development-store rules require a shared visitor password and prevent real orders or a transfer to a client.",
    "technologies": [
      "Shopify",
      "Liquid",
      "Web Components",
      "Claude"
    ],
    "achievements": [
      "First film picture on a simulated slow phone: 32.4 to 4.4 seconds",
      "313 automated tests pass · 158 of 158 published files match"
    ],
    "githubUrl": "https://github.com/Zahidulislam2222/kindred-grove",
    "featured": false,
    "metrics": {
      "delivery": "Published Shopify storefront · December 22 release, password protected"
    },
    "pdfUrl": "/docs/kindred-grove-project-status.pdf"
  },
  {
    "id": "abcker-technologies",
    "title": "Abcker Technologies — WordPress Healthcare IT Site (Client Project, Canada)",
    "category": [
      "wordpress",
      "healthcare"
    ],
    "description": "Problem: An Ottawa-based healthcare IT consultancy had a WordPress site full of placeholder content, fake stats, broken nav, lorem-ipsum FAQs, 24 plugins (most unused), no SMTP, no SEO, and 12 irrelevant template pages. Solution: Full content + technical cleanup — wrote a real Healthcare Solutions page, 6 unique service descriptions, full Privacy Policy; deleted 12 template pages and 13 junk plugins (24 → 11); fixed all broken navigation and 404s; configured SMTP with a successful test submission; installed and configured Yoast SEO with meta titles and descriptions on the four main pages.",
    "fullDescription": "Abcker Technologies is a paid WordPress engagement (April 2026) — full content and technical cleanup for an Ottawa-based healthcare IT consultancy at abckertechnologies.com.\n\nCONTENT CLEANUP\nRemoved all fake/placeholder stats — '5K+ Reviews', '0k+ Applications', '0%' counters. Removed 'Innovative Healthcare Solutions' page heading per client request. Replaced entire Email Marketing content on Healthcare Solutions page with real Healthcare IT content. Replaced all 6 identical service card descriptions on Services page with unique real descriptions. Removed Lorem Ipsum placeholder text from all FAQ answers. Replaced stock office photos on Services page with healthcare-relevant images. Removed unrelated stock photo from 'Who we are' section on Home page. Fixed awkward footer tagline across all pages.\n\nPAGE DELETION — 12 IRRELEVANT TEMPLATE PAGES\nBusiness Strategy, Content Writer, Email Marketing, Extras, PixelPulse Media, Pricing, Projects, Sample Page, SEO Management, Social Media Management, Hello, Blog — all permanently deleted.\n\nCONTACT DETAILS — UPDATED ALL PAGES\nPhone: +1 613 800 0310 · Email: contact@abckertechnologies.com · Address: Ottawa ON Canada. Removed all fake placeholder contact details (fake US address, fake phone numbers, template emails). Google Map on Contact page updated to Ottawa, ON, Canada.\n\nBROKEN LINKS FIXED\n'Let's Talk Now' nav button — was pointing to /mediazen/contact/ (broken). Fixed to /contact/. 'Get Started' hero button — had no link. Fixed to /contact/. 'More About Us' button — was pointing to old broken URL. Fixed to /healthcare-solutions/.\n\nSEO OPTIMIZATION\nURL slug fixed from /halthcare-solutions/ (typo) to /healthcare-solutions/. Meta title and description added to the four main pages (Home, Services, Healthcare Solutions, Contact). Yoast SEO plugin installed and configured. Heading structure reviewed across all pages.\n\nNEW CONTENT WRITTEN\nHealthcare Solutions page — full new page content: main description, Our Approach section (4 subsections), 6 FAQ answers all healthcare IT specific. Services page — 6 unique service descriptions written for each card. Privacy Policy — complete Privacy Policy written and published.\n\nEMAIL & FORM CONFIGURATION\nWP Mail SMTP plugin activated and configured. The site mailer was configured. SMTP test submission succeeded.\n\nPLUGIN CLEANUP\nSite reduced from 24 plugins to 11 plugins. 13 junk/unused plugins removed.",
    "thumbnail": "",
    "technologies": [
      "WordPress",
      "Yoast SEO",
      "WP Mail SMTP (Configured + Submission Tested)",
      "Elementor (Cleanup + Manual Edits)",
      "Custom WordPress Privacy Policy",
      "Google Maps (Embed Update)",
      "URL Slug + Permalinks",
      "Meta Titles + Descriptions (Four Main Pages)",
      "SMTP Configuration"
    ],
    "achievements": [
      "Real paid WordPress engagement — Ottawa, Canada healthcare IT consultancy (April 2026)",
      "Plugin count reduced from 24 → 11 (13 junk/unused plugins removed)",
      "Wrote full new Healthcare Solutions page, 6 unique service descriptions, and complete Privacy Policy",
      "Removed all fake stats ('5K+ Reviews', '0k+ Applications', '0%' counters) and placeholder Lorem Ipsum FAQ answers",
      "Deleted 12 irrelevant template pages (Business Strategy, Content Writer, Email Marketing, Pricing, Sample Page, Hello, Blog, etc.)",
      "Fixed 3 broken navigation buttons (Let's Talk Now, Get Started, More About Us) and URL slug typo (/halthcare-solutions/ → /healthcare-solutions/)",
      "Configured WP Mail SMTP — test submission succeeded",
      "Installed and configured Yoast SEO with meta titles and descriptions on the four main pages; reviewed heading hierarchy across the site",
      "Updated Google Map embed and replaced all fake US contact details with real Ottawa contact info"
    ],
    "liveUrl": "https://abckertechnologies.com",
    "featured": false,
    "isWordpress": true,
    "isHealthcare": true,
    "metrics": {
      "client": "Abcker Technologies (Ottawa, Canada) — paid WordPress cleanup",
      "plugins": "24 → 11 (13 Junk Plugins Removed)",
      "pages": "12 Template Pages Deleted · 4 Real Pages With New Meta Titles + Descriptions",
      "content": "New Healthcare Solutions Page · 6 Service Descriptions · Privacy Policy",
      "smtp": "WP Mail SMTP Configured · Test Submission Passed",
      "seo": "Yoast SEO Installed + Configured · URL Slug Typo Fixed",
      "nav": "3 Broken Buttons Fixed (Let's Talk Now · Get Started · More About Us)"
    }
  },
  {
    "id": "ftm-seo-automation",
    "title": "Fine Touch Marketing — WordPress SEO Automation (Client Project)",
    "category": [
      "automation",
      "ai-ml",
      "wordpress"
    ],
    "description": "AI metadata jobs with validation, per-item results and recovery.",
    "fullDescription": "A protected operator interface queues WordPress metadata work through a PHP/Python runtime. Title normalization, industry and location constraints, deterministic repair and per-item results govern AIOSEO updates. September recovery work added supervised restart and boot recovery, separate frontend/API health checks and fault-injection verification. Twelve scoped recovery criteria passed in the retained record. Later headline, quality and article features were deployed, but their paid end-to-end generation test still needs a usable WordPress test target. The historical n8n implementation is separate from the current runtime.",
    "thumbnail": "/studio/ftm-seo-automation-cover.webp",
    "technologies": [
      "Flask",
      "WordPress",
      "Async jobs"
    ],
    "achievements": [
      "Operational PHP/Python workflow",
      "September 4 recovery records · October 10 public case study"
    ],
    "featured": false,
    "metrics": {
      "delivery": "Operational PHP/Python workflow"
    },
    "pdfUrl": "/docs/ftm-seo-automation-technical-overview.pdf"
  },
  {
    "id": "ftm-sms-followup",
    "title": "Fine Touch Marketing — Multi-Site SMS Follow-Up Automation (Client Project)",
    "category": [
      "automation",
      "wordpress"
    ],
    "description": "Multi-site lead routing with complete booking confirmations, provider-acceptance checks and consent-aware follow-ups.",
    "fullDescription": "Client automation connecting JotForm, n8n, Google Sheets and Twilio for site-specific lead intake, welcome messages and scheduled follow-ups across nine active routes. The October 20 release gives one client site a complete booking confirmation (service, contact details, appointment time, timezone and consent choices) in warmer wording, sent identically to the customer and the business. The other eight routes keep their behavior, and all three deployed workflows matched local source. An earlier controlled booking test reached provider status delivered for both messages; the revised wording was checked offline without paid sends. Twelve site-specific follow-ups are prepared but switched off pending cost confirmation. October 11 repairs require matched provider acceptance before marking a message sent and suppress marketing after an explicit opt-out. Blank or unknown marketing consent is not yet rejected, so this is not a general fail-closed consent guarantee.",
    "thumbnail": "/studio/ftm-sms-followup-cover.webp",
    "technologies": [
      "n8n",
      "Twilio",
      "Configuration"
    ],
    "achievements": [
      "Client automation · October 20 booking-confirmation release live",
      "Google Doc release note reviewed October 25, 2026; verification dates and open gates stated above"
    ],
    "metrics": {
      "delivery": "Client automation · October 20 booking-confirmation release live"
    },
    "featured": true,
    "pdfUrl": "/docs/ftm-sms-followup-technical-overview.pdf"
  },
  {
    "id": "ftm-social-media",
    "title": "Fine Touch Marketing — Social Content Generation & Approval Platform (Client Project)",
    "category": [
      "automation",
      "ai-ml"
    ],
    "description": "Creative automation with a human approval loop.",
    "fullDescription": "A media-first campaign workflow with approved asset intake, background copy generation, client media/date selection, revisions, internal approval and controlled asset delivery. The August release included real client dashboard/calendar approval checks and deployment parity. Approved deliverables are downloaded for manual publishing; direct social-network publishing is not the verified path.",
    "thumbnail": "/studio/ftm-social-media-cover.webp",
    "technologies": [
      "n8n",
      "Python",
      "Client portals"
    ],
    "achievements": [
      "Production workflow",
      "Current platform snapshot, August 11, 2026"
    ],
    "metrics": {
      "delivery": "Production workflow"
    },
    "featured": true,
    "pdfUrl": "/docs/ftm-social-media-technical-overview.pdf"
  },
  {
    "id": "wordpress-incident-response",
    "title": "Server-Wide WordPress Malware Containment & Incident Response (Client Engagement)",
    "category": [
      "security",
      "wordpress",
      "compliance"
    ],
    "description": "Trace persistence. Contain carefully. Verify recovery.",
    "fullDescription": "A backup-first response to a multi-layer WordPress compromise. Process inspection and writer tracing expanded the investigation beyond known filenames. Repeated scans found zero known indicators after containment, and 21 checked sites returned successful public responses. Successful containment is distinct from rebuilding a historically compromised environment from a trusted image.",
    "thumbnail": "/studio/wordpress-incident-response-cover.webp",
    "technologies": [
      "Linux",
      "WordPress",
      "Forensics"
    ],
    "achievements": [
      "Documented containment engagement",
      "Anonymized technical case study, August 26, 2026"
    ],
    "metrics": {
      "delivery": "Documented containment engagement"
    },
    "featured": false,
    "isWordpress": true,
    "pdfUrl": "/docs/cybersecurity-incident-response-case-study.pdf"
  },
  {
    "id": "secure-hybrid-ai-hub",
    "title": "Secure Hybrid AI Development Hub — Fail-Closed Local AI Broker",
    "category": [
      "ai-ml",
      "fullstack",
      "compliance"
    ],
    "description": "A local policy broker for scoped AI work, typed artifacts and verification evidence.",
    "fullDescription": "An experimental Python broker and CLI for governed Codex, Claude Code, VS Code and local Ollama workflows. Deterministic controls mediate scope, policy, artifacts and privileged transitions while models propose work. The September public snapshot recorded 257 passing tests with one expected private-dossier skip and Python 3.11–3.13 CI/security checks. The October review did not rerun those gates. Phase 1 closure, authority enforcement and test-data end-to-end acceptance remain incomplete; real-client operation, browser/API delivery and distributed capacity retain separate gates.",
    "thumbnail": "/studio/secure-hybrid-ai-hub-cover.webp",
    "technologies": [
      "Python",
      "Typed artifacts",
      "Policy broker"
    ],
    "achievements": [
      "Experimental open source · end-to-end acceptance open",
      "Source review October 14, 2026 · dated verification"
    ],
    "featured": false,
    "metrics": {
      "delivery": "Experimental open source · end-to-end acceptance open"
    },
    "pdfUrl": "/docs/secure-hybrid-ai-hub-technical-overview.pdf",
    "githubUrl": "https://github.com/Zahidulislam2222/secure-hybrid-hub"
  },
  {
    "id": "vitalprobe",
    "title": "VitalProbe — Healthcare AI Safety Testing & Evidence",
    "category": [
      "ai-ml",
      "healthcare",
      "compliance"
    ],
    "description": "Test healthcare AI scenarios, inspectable evidence and regression comparison.",
    "fullDescription": "A Python healthcare-AI testing engine and published React product website. Test scenarios exercise REST/MCP targets with deterministic checks, optional semantic judging, multi-turn simulation, HTML/JSON dossiers and baseline comparison. Recorded engineering gates include 190 Python tests, 39 frontend tests and a 226-check local verifier. The completed 1:51 evidence film shows a deliberately weak target across 25 test cases: three PASS, 22 FAIL and zero ERROR. New audits execute locally; the public website has no hosted audit, upload or payment service. Human clinical/legal calibration remains open, and the film’s social publication is not claimed.",
    "thumbnail": "/studio/vitalprobe-cover.webp",
    "technologies": [
      "Python",
      "FastAPI",
      "MCP"
    ],
    "achievements": [
      "Published product website · local audit engine",
      "Source review October 14, 2026 · dated verification"
    ],
    "featured": false,
    "isHealthcare": true,
    "metrics": {
      "delivery": "Published product website · local audit engine"
    },
    "pdfUrl": "/docs/vitalprobe-technical-overview.pdf",
    "githubUrl": "https://github.com/Zahidulislam2222/vitalprobe",
    "liveUrl": "https://vitalprobe.zahidul-islam.com/"
  },
  {
    "id": "fleetwright",
    "title": "Fleetwright MCP — Reliable Browser Operations",
    "category": [
      "automation",
      "fullstack",
      "security"
    ],
    "description": "Coordinated browser fleet with owner-approved MCP workflows, a durable crawler, a local agent and a console AI help assistant, with signed, file-verified releases.",
    "fullDescription": "A deployed browser-operations platform that runs many logged-in browser sessions against authorized sites. Each job is acted on at most once, an interrupted action is settled from evidence instead of a blind retry, and every outcome can be investigated. It combines a warm Playwright fleet with PostgreSQL fencing, owner-approved freight and maintenance workflows supervised through six scoped MCP tools, a durable catalogue crawler, a local SQLite/Ollama agent and an operator console. The November 25 release adds an AI help assistant in the console that answers from approved public documents and read-only console data, with a documentation-search answer whenever a limit, timeout or provider failure stops the model. It passed 16 of 16 held-out cases including prompt injection, with a p95 of 4.98 seconds and at most USD 0.0010 per question under a USD 0.16 daily cap. Every container image was patched and pinned with zero high or critical findings at the recorded scan. The release is signed: 147 of 147 deployed files and 8 of 8 service images match, and 25 of 25 origin checks passed. The October 15 regression run passed 289 tests with six accounted skips; the 27 tests added since each have a passing run, but there is no single clean full-suite run yet. One workflow job has been UNKNOWN since October 27: its reconciliation currently fails, and the action itself is never repeated. It works only against destinations I own; arbitrary-site execution, million-session capacity and the 99% and 99.9% availability objectives are design targets, not measurements.",
    "thumbnail": "",
    "technologies": [
      "Python",
      "Playwright",
      "Postgres",
      "MCP",
      "FastAPI"
    ],
    "achievements": [
      "Deployed release, November 25 · signed and verified file by file",
      "Google Doc technical overview updated November 25, 2026"
    ],
    "liveUrl": "https://fleetwright.zahidul-islam.com/",
    "githubUrl": "https://github.com/Zahidulislam2222/fleetwright",
    "pdfUrl": "/docs/fleetwright-technical-overview.pdf",
    "featured": true,
    "metrics": {
      "delivery": "Deployed release, November 25 · signed and verified file by file",
      "workflows": "2 owned workflows",
      "verification": "147 deployed files and 8 service images matched"
    }
  },
  {
    "id": "adrevora-ai",
    "title": "AdRevora AI — Advertising-to-Revenue Intelligence",
    "category": [
      "ai-ml",
      "automation",
      "fullstack"
    ],
    "description": "Shows which ad campaigns brought in collected cash: a typed revenue ledger, payment and CRM connections, an AI assistant that cites its sources and AI drafts checked against the evidence. People make every decision.",
    "fullDescription": "A deployed advertising-to-revenue workspace that follows a lead from the ad to the payment and answers which campaigns bring in real cash. The November 22 release completes six build phases. Leads, journey stages, invoices, payments, refunds, fees and disputes live in typed, tenant-scoped tables that the database constrains, and revenue that cannot be attributed is shown as unknown instead of being spread across campaigns. A 25,540-record dataset loads through the real import path in about 2.5 seconds and reconciles with zero difference under all three attribution views. In payment test mode a payment, a partial refund, a dispute and the processing fee reached the ledger through signed webhooks, and replaying the same seven events changed nothing. A help assistant answers from the guides and the signed-in user's own report with sources: it answered 37 of 37 covered questions and declined all 10 out-of-scope and 2 injected ones. Campaign briefs and ad copy are drafted from a code-built evidence snapshot by a privately run model. All 24 final drafts passed the content check (11 written by the model, 13 replaced by a code-filled template), and approval never publishes, sends or spends. The public site loads no advertising script until a visitor accepts. The release was promoted with a 3.2-second interruption, all 90 release files matched the reviewed build, 270 application and 77 deployment tests pass, and an encrypted backup restored with all 23 tables matching. Verification used provider test environments, test-mode payments and generated records; no customer data is processed, and phases 7 to 10 of the build plan are still planned.",
    "thumbnail": "/studio/adrevora-ai.png",
    "technologies": [
      "React",
      "TypeScript",
      "Node.js",
      "SQLite",
      "Meta / GoHighLevel",
      "Stripe"
    ],
    "achievements": [
      "Deployed release, November 22 · 270 app tests pass",
      "Google Doc technical overview updated November 25, 2026"
    ],
    "liveUrl": "https://adrevora.zahidul-islam.com/",
    "pdfUrl": "/docs/adrevora-ai-technical-overview.pdf",
    "featured": false,
    "metrics": {
      "delivery": "Deployed release, November 22 · 270 app tests pass",
      "verification": "270 application + 77 deployment tests"
    },
    "githubLinks": [
      {
        "label": "Private repository",
        "url": "https://github.com/Zahidulislam2222/AdRevora-AI"
      }
    ]
  },
  {
    "id": "vericommerce-ai",
    "title": "VeriCommerce AI",
    "category": [
      "ai-ml",
      "fullstack",
      "automation"
    ],
    "description": "Turns product data into cited evidence: an assistant that answers only when every part of a question is supported, reviewed drafts, and guarded publishing to Shopify with a tested undo.",
    "fullDescription": "An independently built commerce evidence platform. Release 0.3.0 went live on December 12 and completes the ten build phases. It takes in catalogs, PDFs and images, keeps every source revision, and answers with cited quotations. An optional outside AI model, capped per day, can only choose which quotations answer the question; it never writes the answer. On a fresh 40-question set, written and frozen by an independent AI agent and run on a generated three-product catalog, it scored 40 of 40 with no critical answer. Approved drafts can now be published to one Shopify development store, with an exact before and after view, a second-factor confirmation, a read-back from the store, a kill switch and an undo. Publishing was exercised there on December 12 and is currently paused by the kill switch. Accounts gained email verification, password recovery, two-step sign-in, data export and deletion. Five model experiments ran on local hardware under a promotion rule, and none of the trained models is served yet. 315 backend and infrastructure tests pass against PostgreSQL, all 249 deployed files match the release manifest, encrypted backups leave the server every night and a restore rehearsal took 13.6 seconds. The public help assistant, a separate tool, scored 12 of 16 with one critical answer on its latest set, so it still needs work. The product records are generated test data, not a customer's catalog; million-user capacity and 99% availability are future targets, not measurements.",
    "thumbnail": "/studio/vericommerce-ai-cover.webp",
    "technologies": [
      "React / TypeScript",
      "FastAPI",
      "PostgreSQL",
      "ONNX",
      "Shopify Admin API"
    ],
    "achievements": [
      "Release 0.3.0 live December 12 · 315 backend tests pass, all ten build phases complete",
      "Technical overview updated December 12, 2026; release dates, test results and open items stated above"
    ],
    "liveUrl": "https://vericommerce.zahidul-islam.com/",
    "githubUrl": "https://github.com/Zahidulislam2222/VeriCommerce-AI",
    "featured": true,
    "metrics": {
      "delivery": "Release 0.3.0 live December 12 · 315 backend tests pass, all ten build phases complete"
    },
    "pdfUrl": "/docs/vericommerce-ai-technical-overview.pdf"
  },
  {
    "id": "praxisforge-ai",
    "title": "PraxisForge AI",
    "category": [
      "ai-ml",
      "fullstack",
      "automation"
    ],
    "description": "Three bounded AI roles prepare the work, a person approves the exact action, and only then a separate executor sends it through Gmail, Google Drive or Telegram.",
    "fullDescription": "A self-hosted agent operations platform using Nous Research's Hermes Agent, with PostgreSQL owning the workflow and bounded coordinator, researcher and operator roles. Releases 06 to 14 delivered the ten build phases between October 16 and December 7, with scheduled backups as the one open item. It now has invitations, four workspace roles and two-step sign-in, row-level security on every workspace table, permission-filtered hybrid search with citations, and batches with dependencies, retries and dead letters. Each approved action is bound to a SHA-256 digest and carried out by a separate executor that never resends. Gmail, Google Drive and Telegram run behind it, limited to accounts and recipients I control. 527 automated tests pass (107 frontend, and 420 backend against real PostgreSQL) and the adversarial suite passed 90 of 90 runs. Two targets were missed: the workflow evaluation scored 0.873 against 0.90, and the public help assistant scored 0.50 against 0.80, so it is not shown. In a lab load test on one PC, 500 simulated users ran for five minutes with no errors at about 30 requests per second, but the p95 read took 14 seconds because one API process was the bottleneck. Open registration, subscription checkout and million-user capacity remain open.",
    "thumbnail": "/studio/praxisforge-ai-cover.webp",
    "technologies": [
      "Hermes Agent",
      "Python",
      "PostgreSQL",
      "Next.js",
      "Local inference"
    ],
    "achievements": [
      "Release 14 live December 7 · 527 tests pass, 90 of 90 adversarial runs passed",
      "Technical overview updated December 7, 2026; release dates, test results and open items stated above"
    ],
    "liveUrl": "https://praxisforge.zahidul-islam.com/",
    "githubUrl": "https://github.com/Zahidulislam2222/PraxisForge-AI",
    "featured": true,
    "metrics": {
      "delivery": "Release 14 live December 7 · 527 tests pass, 90 of 90 adversarial runs passed"
    },
    "pdfUrl": "/docs/praxisforge-ai-technical-overview.pdf"
  },
  {
    "id": "synqharbor-ai",
    "title": "SynqHarbor AI",
    "category": [
      "ai-ml",
      "fullstack",
      "automation"
    ],
    "description": "One workspace where clients, developers and bounded AI agents share the same task, and two different people must approve before anything ships.",
    "fullDescription": "An independent, self-hostable collaboration product. Release 0.4.0, live since December 10, has a signed-in application that stores tasks, conversations, files, runs and approvals in PostgreSQL. A local AI model writes a cited draft from selected sources, or proposes a Python change whose protected tests run in a sandbox with no network. A separate reviewer step checks the exact result, then the client approves the content and a developer separately approves the release. An approved code change becomes a GitHub review branch and pull request. Workspaces also have private files, live updates, recurring schedules, permanent source erasure, two-step sign-in and row-level security on all 22 workspace tables. Encrypted backups are copied off the server every night and have been restored in drills. 194 backend tests pass on SQLite and 199 on PostgreSQL 18, with 30 frontend tests, and every deployed file matched the reviewed release. A load test of 10 requests per second for 60 seconds returned no errors with p95 under 450 ms. The help assistant is built but switched off, because the current local model scored 0.25 against the 0.9 it needs. Accounts are enrolled by the operator, customer personal data waits for a legal review, and 99% availability and million-user capacity are targets, not results.",
    "thumbnail": "/studio/synqharbor-ai-cover.webp",
    "technologies": [
      "FastAPI",
      "PostgreSQL",
      "Next.js / React",
      "TypeScript",
      "gVisor sandbox"
    ],
    "achievements": [
      "Release 0.4.0 live December 10 · 199 backend tests pass on PostgreSQL",
      "Technical overview updated December 10, 2026; release dates, test results and open items stated above"
    ],
    "liveUrl": "https://synqharbor.zahidul-islam.com/",
    "githubUrl": "https://github.com/Zahidulislam2222/synqharbor-ai",
    "featured": true,
    "metrics": {
      "delivery": "Release 0.4.0 live December 10 · 199 backend tests pass on PostgreSQL"
    },
    "pdfUrl": "/docs/synqharbor-ai-technical-overview.pdf"
  },
  {
    "id": "playwright-cline-integration",
    "title": "Playwright MCP + Cline — Windows Browser Integration",
    "category": [
      "automation",
      "ai-ml"
    ],
    "description": "Human-approved browser actions through Cline on Windows, with restart, recovery and saved evidence.",
    "fullDescription": "Prepared a Windows integration extending an existing Cline installation with Microsoft’s official Playwright MCP server. Two recorded local Cline GUI workflows each passed five browser assertions on a test page. Actual editor restarts, server disable/re-enable and exact configuration restoration were exercised. An explicit process working directory fixed misplaced screenshot evidence; the final browser run saved the verified image in its intended workspace. Existing provider settings, unrelated MCP servers and browser profiles were preserved, with automatic approvals disabled. Client-machine installation, live walkthrough and contractual acceptance remain pending.",
    "thumbnail": "/studio/playwright-cline-integration.webp",
    "technologies": [
      "Playwright",
      "MCP",
      "Cline",
      "Windows",
      "Node.js"
    ],
    "achievements": [
      "Local Windows rehearsal verified · client acceptance pending",
      "Source review October 18, 2026 · recorded local evidence"
    ],
    "featured": true,
    "metrics": {
      "delivery": "Local Windows rehearsal verified · client acceptance pending"
    },
    "pdfUrl": "/docs/playwright-cline-integration-technical-overview.pdf"
  },
  {
    "id": "project-video-studio",
    "title": "Project Video Studio — Local AI Video Production Engine",
    "category": [
      "ai-ml",
      "automation"
    ],
    "description": "Turns a script, recording or brief into an editable layered video with captions, checked audio and portable source packages.",
    "fullDescription": "A local Python engine that turns an approved script, recorded explanation or brief into an editable video project. It prepares narration or transcription, renders up to four visual layers with masks and depth-ordered callouts, composes separate portrait and landscape layouts and exports verified masters plus portable source packages. The October 21 v2 rebuild added recorded-speech timing, style checkpoints, local reference measurements, a Blender 3D adapter and safe shot reuse; the latest addition is local human matting, so text can sit behind a presenter. 95 automated tests pass; type checks, lint, Bandit, Semgrep and secret scanning pass, and GitHub CI passed all four jobs. Real 70.7-second portrait and 307.1-second landscape validation films fully decode at about -16 LUFS. It is local software with no hosted service; full style reconstruction, autonomous shot production and native editor round trips remain unfinished, and natural talking-head matting needs separate review.",
    "thumbnail": "/studio/project-video-studio-cover.webp",
    "technologies": [
      "Python",
      "FFmpeg",
      "Blender",
      "ONNX",
      "SQLite"
    ],
    "achievements": [
      "Open-source local engine · 95 tests pass · hosted service not built",
      "Source review October 25, 2026 · recorded local evidence"
    ],
    "githubUrl": "https://github.com/Zahidulislam2222/project-video-studio",
    "featured": true,
    "metrics": {
      "delivery": "Open-source local engine · 95 tests pass · hosted service not built"
    },
    "pdfUrl": "/docs/project-video-studio-technical-overview.pdf"
  },
  {
    "id": "self-hosted-email-infrastructure",
    "title": "Self-Hosted Email Infrastructure — Six Mailboxes and a Private Mail Hub",
    "category": [
      "automation",
      "security"
    ],
    "description": "Six authenticated domain mailboxes and a private mail hub with one login, scheduled sending, folders and attachments.",
    "fullDescription": "A domain had been registered without any mailbox service. I set up five separate authenticated mailboxes with sending, receiving and HTTPS webmail on an existing virtual server, using Docker Mailserver (Postfix, Dovecot, Rspamd), Roundcube and Caddy, with Cloudflare DNS. The work added MX, SPF, DKIM, DMARC and matching reverse DNS, TLS-only submission and IMAP, relay and cross-account sender blocking, an encrypted off-server backup and an isolated five-account restore. Deployment matched 20 owned files while all 17 existing proxy files and 64 unrelated containers stayed unchanged. The October 21 review passed 22 of 22 external protocol, authentication and denial checks; 16 owner diagnostics passed SPF, DKIM and DMARC across three Gmail destinations, and all 25 later sends were reconciled against live Sent folders (23 accepted, 2 failed). On November 2 a sixth mailbox and a private web hub went live: one login with an authenticator code for all six, folders with search, replies from the receiving mailbox, scheduled sending at the recipient's local time with per-mailbox caps, a do-not-contact list, duplicate checks, one follow-up and attachments. The two hub releases passed 56 and then 98 tests, and an isolated restore of the hub database passed 14 of 14 checks. External alerts, automatic off-server backups, image vulnerability scanning and full disaster recovery remain open; authentication results do not guarantee inbox placement.",
    "thumbnail": "/studio/self-hosted-email-infrastructure-cover.webp",
    "technologies": [
      "Docker Mailserver",
      "Roundcube",
      "Caddy",
      "Cloudflare DNS",
      "Postfix / Dovecot"
    ],
    "achievements": [
      "Operating on a shared server · single host, not high availability",
      "Source review October 25, 2026 · dated operating evidence"
    ],
    "featured": true,
    "metrics": {
      "delivery": "Operating on a shared server · single host, not high availability"
    },
    "pdfUrl": "/docs/self-hosted-email-infrastructure-case-study.pdf"
  },
  {
    "id": "personal-ai-agent",
    "title": "Personal AI Agent: ChatGPT with Automatic DeepSeek Backup",
    "category": [
      "ai-ml",
      "automation"
    ],
    "description": "An always-on AI agent on a ChatGPT plan that switches to DeepSeek by itself, sends new client leads every 6 hours, and answers on Telegram, with Slack posts only after approval.",
    "fullDescription": "A private, always-on AI agent for daily business work and finding clients, built on Nod, the personal agent application from n8n Labs, with my own deployment layer, live failover test, client lead finder and public documentation. Everyday chat is billed to the ChatGPT plan; a DeepSeek model through OpenRouter takes over by itself when ChatGPT fails.",
    "thumbnail": "/studio/personal-ai-agent-cover.webp",
    "technologies": [
      "Nod (n8n Labs)",
      "Docker Compose",
      "Caddy / Cloudflare",
      "OpenRouter / DeepSeek",
      "Telegram / Slack"
    ],
    "achievements": [
      "Live since November 27, 2026 · live mid-task failover test passed",
      "Client lead finder every 6 hours since November 29 · latest run 5 leads at $0",
      "Public repository with green CI · technical overview December 1, 2026"
    ],
    "featured": true,
    "metrics": {
      "delivery": "Live on a shared server · single host, restore drill still open"
    },
    "githubUrl": "https://github.com/Zahidulislam2222/personal-ai-agent-ops",
    "pdfUrl": "/docs/personal-ai-agent-technical-overview.pdf"
  },
  {
    "id": "client-call-recorder",
    "title": "Client Call Recorder: One-Click Recording, Balanced Sound and Local Transcripts",
    "category": [
      "automation",
      "ai-ml"
    ],
    "description": "A one-click Windows recorder for client calls in Google Meet and WhatsApp Desktop that checks every recording, puts both voices at the same loudness and writes a local Whisper transcript; the audio never leaves the PC.",
    "fullDescription": "My own Windows tool for client calls: one click records the screen, my microphone and every speaker the call can play through on separate tracks, then checks the recording, adds a balanced sound track and writes a who-said-what transcript on the same computer. In the first real client call my voice was recorded 24 dB under the client's; the balanced track brings the two voices 0.3 dB apart.",
    "thumbnail": "/studio/client-call-recorder-cover.webp",
    "technologies": [
      "OBS Studio / obs-websocket",
      "Windows PowerShell 5.1",
      "ffmpeg / local Whisper",
      "Python / NumPy",
      "GitHub Actions"
    ],
    "achievements": [
      "Live Google Meet test passed December 1 · first real client call recorded December 2, 2026",
      "Voices 24 dB apart → 0.3 dB apart in the balanced track of a real 48-minute call",
      "Public repository with green CI · technical overview December 2, 2026"
    ],
    "featured": true,
    "metrics": {
      "delivery": "In use on my own PC · live WhatsApp re-test after the speaker fix still open"
    },
    "githubUrl": "https://github.com/Zahidulislam2222/client-call-recorder",
    "pdfUrl": "/docs/client-call-recorder-technical-overview.pdf"
  },
  {
    "id": "business-connector",
    "title": "Business Connector: Ask Claude About Your Business",
    "category": [
      "ai-ml",
      "automation"
    ],
    "description": "Lets a business owner ask Claude about customers, bookings and payments, and turn a spoken job note into a quote or invoice. The owner approves every change.",
    "fullDescription": "My own build for MehZ Solution. A small business keeps customers in one tool, bookings in another and payments in a third, so a simple question means opening several pages. Business Connector lets the owner ask Claude instead. Claude reads HubSpot, Google Calendar and Stripe with the access the owner gave it. When it wants to add a booking, cancel one or add a customer, it can only send a request: the signed-in owner sees the exact change on a separate page and chooses yes or no. Each approved change is made once, even if the answer from the other tool gets lost. On December 21, 2026 I used it from my own Claude on the live site: it asked to add a customer and to book a visit, I approved both, and each was made exactly once. Since December 23 it also handles the paperwork after a job. The owner speaks or types a note, AI turns it into a draft, and ordinary code adds the owner's own prices and tax. Issuing a quote or invoice needs the screen lock or Windows Hello, and an issued document cannot be edited afterwards. The Android and Windows apps save notes without signal and send them later. That day one full job ran on the live server with made-up data, on a PC and a phone emulator: a typed note became a quote and then an invoice over £175.00. In tests with made-up written notes, the AI found 99.7% of the expected lines and no wrong item. 676 automated tests pass: 293 for the server, 146 for Android and 237 for Windows. It is a pilot by invitation that accepts Stripe test keys only, and no customer uses it yet. The apps are not in a store and have not been tried on a real phone, and backups are not copied off the server yet.",
    "thumbnail": "/studio/business-connector-cover.webp",
    "technologies": [
      "Python / Django",
      "PostgreSQL",
      "Model Context Protocol",
      "HubSpot / Google Calendar / Stripe",
      "Kotlin / C#"
    ],
    "achievements": [
      "One full job on the live server December 23, 2026: a typed note became a quote and an invoice",
      "676 automated tests pass · public repository and technical overview"
    ],
    "featured": true,
    "metrics": {
      "delivery": "Live pilot with test accounts · December 23, 676 tests pass"
    },
    "liveUrl": "https://connect.mehzsolution.com/",
    "githubUrl": "https://github.com/Zahidulislam2222/business-connector",
    "pdfUrl": "/docs/business-connector-technical-overview.pdf"
  },
  {
    "id": "plumbing-website-previews",
    "title": "Plumbing Website Previews",
    "category": [
      "fullstack",
      "automation"
    ],
    "description": "A personal preview website for each plumbing business, built only from its public Google listing, with one-tap calling and a ready-written message.",
    "fullDescription": "My own build for MehZ Solution. Many small plumbing businesses in Jamaica have only a Google Maps listing, so each preview shows the owner what their own website could look like before they decide anything. Every sentence comes from the public listing or is neutral advice, and the tests fail if a page promises a warranty, a price or a response time. A visitor can call in one tap, or answer four short questions and send a ready-written message by WhatsApp or text; the site itself sends and stores nothing. The first version came from a website template with promises no listing supports and stock photos. On December 4 it was rebuilt around facts only, private by default: no cookies, no tracking and no third-party requests until a visitor asks for the map. On a slowed-down phone in lab tests, a first visit dropped from 528 KB to 218 KB and the largest content from 3.8 to 2.3 seconds. Automated WCAG 2.2 AA checks find no serious or critical issue on any of the eight pages, and 32 unit, 5 build and 19 real-browser tests pass. Release files are checksum-matched on the server and through the public address, going back to the previous release took 7.6 seconds in a drill, and an uptime check runs every 3 hours. Every page says it is a preview and not the official website, offers removal and stays out of search engines. The businesses are not listed here.",
    "thumbnail": "/studio/plumbing-website-previews-cover.webp",
    "technologies": [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Playwright / axe-core",
      "Docker / nginx"
    ],
    "achievements": [
      "Live since October 29 · rebuilt and verified December 4, 2026",
      "Public repository and technical overview, December 4, 2026; test results and limits stated above"
    ],
    "liveUrl": "https://plumbing.mehzsolution.com/",
    "githubUrl": "https://github.com/Zahidulislam2222/plumbing-website-previews",
    "featured": false,
    "metrics": {
      "delivery": "Live since October 29 · rebuilt and verified December 4, 2026"
    },
    "pdfUrl": "/docs/plumbing-website-previews-technical-overview.pdf"
  }
],

  /* ========================================
     💼 SKILLS & EXPERTISE
     ========================================
     
     Skill Template:
     {
       category: "Category Name",
       icon: "icon-name", // Lucide icon name
       skills: [
         { name: "Skill Name", level: 90 } // level: 0-100
       ]
     }
     
     ======================================== */
  skillCategories: [
    {
      category: "AI, RAG & Agents",
      icon: "Brain",
      color: "primary",
      skills: [
        { name: "Agentic AI Harness Orchestration (Claude Code / Agent SDK)", tier: "expert" },
        { name: "MCP + Tool-Use / Function Calling Integration", tier: "proficient" },
        { name: "AI Circuit Breaker (Bedrock / Vertex / Azure OpenAI)", tier: "expert" },
        { name: "LightRAG + RAG-Anything", tier: "proficient" },
        { name: "Pinecone + Cohere Rerank + BM25 Hybrid Retrieval", tier: "expert" },
        { name: "OpenAI GPT-4o (Structured Outputs + Query Rewriting)", tier: "expert" },
        { name: "Anthropic Claude API (Agentic + Content Generation)", tier: "expert" },
        { name: "BGE-M3 Multilingual Embeddings (1024-dim) + Self-Hosted Cross-Encoder Rerank", tier: "expert" },
        { name: "LangChain + n8n Automation", tier: "proficient" },
        { name: "LangGraph Agent Orchestration", tier: "proficient" },
        { name: "WhatsApp AI Chatbots (Interakt Webhooks, HMAC, SSE Streaming)", tier: "expert" },
        { name: "Dialogflow ES", tier: "proficient" },
        { name: "Prometheus / Grafana / Loki / Jaeger", tier: "proficient" },
        { name: "AI Safety Evaluation Harnesses (Deterministic Checks + Semantic Judges)", tier: "expert" },
        { name: "LLM Regression Baselines (PASS→WARN / PASS→FAIL Drift Detection)", tier: "expert" },
        { name: "MCP Server Authoring + REST/MCP Target Adapters", tier: "proficient" },
        { name: "Fail-Closed AI Policy Brokering (Deterministic Authority Separation)", tier: "proficient" },
        { name: "Local Model Workers (Ollama) + Bounded Provider Fallback", tier: "proficient" },
        { name: "Multi-Turn Test Scenario Simulation + Trajectory Evaluation", tier: "proficient" },
        { name: "Evidence Artifacts for AI Runs (Canonical JSON + Self-Contained HTML Dossier)", tier: "expert" },
        { name: "Reciprocal Rank Fusion over SQLite FTS5 + NumPy Cosine (Hybrid RAG, No Vector Database)", tier: "proficient" },
        { name: "Measured Relevance Floors + Refusal Guardrails (Per-Embedding-Model Thresholds)", tier: "proficient" },
        { name: "Pluggable Embedding Providers + Dimension Contract (Local CPU 384-dim / Hosted 768-dim)", tier: "proficient" },
        { name: "Google Gemini Flash (Grounded Generation + Restricted, Fail-Closed Web Search)", tier: "proficient" },
        { name: "Atomic Snapshot Sync for RAG Corpora (Stable Source Keys + Content Hashes, Add/Edit/Delete)", tier: "proficient" },
        { name: "Editable Persona Separated from Locked No-Fabrication Rules", tier: "proficient" },
      ],
    },
    {
      category: "Cloud & DevOps",
      icon: "Cloud",
      color: "primary",
      skills: [
        { name: "AWS (Cognito, DynamoDB, KMS, Bedrock, IoT, Lambda, MSK)", tier: "expert" },
        { name: "GCP (Cloud Run, Compute Engine, BigQuery, Vertex AI)", tier: "expert" },
        { name: "Azure (AKS, Cosmos DB, OpenAI)", tier: "proficient" },
        { name: "Terraform (Multi-Cloud IaC, 414 Resources)", tier: "expert" },
        { name: "Docker & Kubernetes (AKS/EKS)", tier: "proficient" },
        { name: "GitHub Actions CI/CD", tier: "expert" },
        { name: "Cloudflare (Tunnels, Pages, Workers)", tier: "proficient" },
        { name: "nginx (FastCGI Micro-Cache, Multi-Tenant TLS) + PM2 + Vercel", tier: "expert" },
        { name: "Zero-Cost Hosting Architecture (Cloudflare Pages + Always-Free GCP VM + Let's Encrypt)", tier: "expert" },
        { name: "Security & Compliance Scanning (Checkov, Prowler, Trivy, OWASP ZAP, SonarQube, Inferno)", tier: "expert" },
        { name: "AWS GuardDuty + Security Hub (Threat Detection)", tier: "proficient" },
        { name: "Health-Based Service Supervision + Watchdogs (Not Process-Name Checks)", tier: "expert" },
        { name: "Deployment Parity Verification (Local vs Published/Live State)", tier: "expert" },
        { name: "Capability-Based Secret Handling (Values Never Enter Model Context)", tier: "proficient" },
        { name: "Ruff + strict mypy + Python Quality Gates", tier: "expert" },
        { name: "gitleaks + Pre-Commit Security Gates", tier: "expert" },
        { name: "Additive Deployment Templates (systemd + nginx) onto Hosts Running Unrelated Services", tier: "proficient" },
        { name: "Allowlist Release Packaging + Forbidden-Path Audit (Secret-Safe Client Archives)", tier: "proficient" },
        { name: "Semgrep Python/OWASP + Bandit (Zero Findings, Zero Suppressions)", tier: "proficient" },
      ],
    },
    {
      category: "Frontend",
      icon: "Code",
      color: "primary",
      skills: [
        { name: "React 18/19 + TypeScript", tier: "expert" },
        { name: "Next.js 16", tier: "expert" },
        { name: "Tailwind CSS + shadcn/ui", tier: "expert" },
        { name: "Vite + Framer Motion + GSAP", tier: "expert" },
        { name: "Capacitor 8 (Mobile)", tier: "proficient" },
        { name: "TanStack React Query + React Router v7", tier: "expert" },
      ],
    },
    {
      category: "Backend & Data",
      icon: "Database",
      color: "primary",
      skills: [
        { name: "Node.js / Express", tier: "expert" },
        { name: "Python / FastAPI", tier: "proficient" },
        { name: "PHP 8.1+ / WordPress 7.0", tier: "expert" },
        { name: "GraphQL + REST APIs + Kafka + MQTT", tier: "expert" },
        { name: "PostgreSQL (RLS, pgcrypto) + DynamoDB + Supabase", tier: "expert" },
        { name: "Redis + MySQL + BigQuery", tier: "proficient" },
        { name: "Stripe (Subscriptions + Webhooks)", tier: "expert" },
        { name: "Strapi + Contentful (Headless CMS)", tier: "proficient" },
        { name: "MongoDB / Mongoose", tier: "proficient" },
        { name: "Twilio (SMS) + AWS SES / Mailgun (Transactional Email)", tier: "proficient" },
        { name: "Python Flask (Async Job APIs, Background Workers, Status Polling)", tier: "proficient" },
        { name: "SQLite Transactional State + Content-Addressed Artifact Stores", tier: "proficient" },
        { name: "AIOSEO API (Bulk WordPress Metadata Persistence)", tier: "expert" },
        { name: "SQLite FTS5 Full-Text Search + Online Backup + Legacy Schema Migration", tier: "proficient" },
        { name: "HMAC-Signed Short-Lived Member Tokens from WordPress (Signing Secret Never in Browser JS)", tier: "proficient" },
        { name: "Google Drive Service Account (Read-Only Scope, Recursive Discovery)", tier: "proficient" },
        { name: "Multi-Format Text Extraction (PDF, Word, HTML, Markdown) with No Network Access", tier: "proficient" },
      ],
    },
    {
      category: "Shopify & E-Commerce",
      icon: "ShoppingBag",
      color: "primary",
      skills: [
        { name: "Shopify Plus + Hydrogen 2026.4 + React Router v7", tier: "expert" },
        { name: "Shopify Functions (Rust → WASM, Cargo Tested)", tier: "expert" },
        { name: "Custom Shopify Theme Blocks (Horizon-Style 8-Level Nesting)", tier: "expert" },
        { name: "Shopify Polaris (Custom Merchant Apps)", tier: "expert" },
        { name: "Shopify OAuth + HMAC (Hand-Rolled, No Library)", tier: "proficient" },
        { name: "Liquid + theme-check (Zero Offenses)", tier: "expert" },
        { name: "Metaobjects + Markets API (5 Markets, 5 Locales incl. Arabic RTL)", tier: "expert" },
        { name: "WooCommerce + WPGraphQL (Headless WordPress E-Commerce)", tier: "expert" },
      ],
    },
    {
      category: "ADA / WCAG Accessibility",
      icon: "Shield",
      color: "primary",
      skills: [
        { name: "WCAG 2.1 Level AA (Full Site Remediation)", tier: "expert" },
        { name: "WAVE + Lighthouse Accessibility Auditing", tier: "expert" },
        { name: "Alt Text, ARIA Labels, Skip Navigation, Form Labels", tier: "expert" },
        { name: "Color Contrast Remediation (4.5:1 AA Minimum)", tier: "expert" },
        { name: "Keyboard Navigation & Focus Management", tier: "proficient" },
        { name: "WordPress/Elementor ADA Fixes (PHP Code Snippets)", tier: "expert" },
        { name: "Accessibility Overlay Investigation & Removal", tier: "proficient" },
      ],
    },
    {
      category: "Automation & Workflow Ops",
      icon: "Workflow",
      color: "primary",
      skills: [
        { name: "n8n Multi-Site Workflow Suites (Cloud + Self-Hosted VPS)", tier: "expert" },
        { name: "Config-Driven Multi-Tenancy (One Row Per Site, Zero Hardcoded Values)", tier: "expert" },
        { name: "Webhook Intake Boundaries + Payload Validation", tier: "expert" },
        { name: "Idempotency + Delivery-State Integrity (Post-Send State Writes)", tier: "expert" },
        { name: "Per-Site Failure Containment (Per-site malformed-data isolation with fault-injection verification)", tier: "expert" },
        { name: "Scheduled Follow-Up Engines (Explicit Due Dates + Sent Markers)", tier: "expert" },
        { name: "Tokenized Client Approval Portals (Two-Layer Approval Gates)", tier: "expert" },
        { name: "Watermarking + Protected Clean-Asset Delivery + ZIP Packaging", tier: "proficient" },
        { name: "Google Sheets as Controlled Config & Operational State", tier: "expert" },
        { name: "Google OAuth 2.0 Token Refresh Handling", tier: "proficient" },
      ],
    },
    {
      category: "Security & Incident Response",
      icon: "ShieldAlert",
      color: "primary",
      skills: [
        { name: "Linux / WordPress Malware Incident Response (Containment \u2192 Verification \u2192 Monitoring)", tier: "expert" },
        { name: "Self-Healing Persistence Chain Analysis (MU-Plugins, Drop-ins, auto_prepend_file Loaders, Cache Twins)", tier: "expert" },
        { name: "Process-Level Forensics (Memory-Resident Runners, Open File Descriptor Recovery of Deleted Payloads)", tier: "expert" },
        { name: "Structural Malware Classification (Markers, Decoder Structure, Path Relationships, Archive Members)", tier: "expert" },
        { name: "Backup-First Quarantine (Dry-Run Default, Manifests, Atomic Replace + Syntax Check, Reclassify on Drift)", tier: "expert" },
        { name: "Convergence Verification (Request-Triggered + Delayed Rescans, Not Deletion Counts)", tier: "expert" },
        { name: "PHP-FPM Shared Worker State Handling (Account-Scoped Recycle Before Approved Shared Reload/Restart)", tier: "proficient" },
        { name: "WordPress Database Compromise Repair (Rogue Admins, Malicious Options, Attacker Posts, Page-Builder Metadata)", tier: "expert" },
        { name: "HTTP Presence Probing with Randomized Negative Controls", tier: "proficient" },
        { name: "Alert-Only Recurrence Monitoring with Proven Off-Box Transport (No Auto-Remediation)", tier: "expert" },
        { name: "Change Control on Shared Production Hosts (Explicit Approval Gates per Mutation Class)", tier: "proficient" },
        { name: "Residual-Risk Reporting + Clean-Rebuild Planning (Containment \u2260 Restored Trust)", tier: "expert" },
      ],
    },
    {
      category: "Healthcare & Compliance",
      icon: "Heart",
      color: "success",
      skills: [
        { name: "Healthcare Privacy & Security Controls", tier: "expert" },
        { name: "GDPR / Schrems II + SOC 2 + CCPA", tier: "expert" },
        { name: "FHIR R4 (42 Resources) + SMART on FHIR + HL7 v2.x", tier: "expert" },
        { name: "C-CDA 2.1 + DICOMweb + OSHA + ESIGN", tier: "proficient" },
        { name: "Medical Terminology (LOINC, SNOMED CT, RxNorm, ICD-10/11, CVX, NDC, CPT, HCPCS)", tier: "proficient" },
        { name: "PHI Encryption (KMS / AES-256 / pgcrypto)", tier: "expert" },
      ],
    },
  ],

  /* ========================================
     💰 SERVICES & PRICING
     ========================================
     
     Service Template:
     {
       name: "Package Name",
       price: "$XXX",
       period: "/month" or "/project" or "custom",
       description: "Brief description",
       features: ["Feature 1", "Feature 2"],
       highlighted: false, // Set true for recommended package
       ctaText: "Get Started"
     }
     
     ======================================== */
  services: [
    {
      name: "AI Agents & Automation",
      price: "Custom",
      period: "pricing",
      description: "AI assistants, n8n integrations and custom agent tools, with the full-stack engineering needed to connect them to your workflow.",
      features: [
        "RAG & Knowledge Assistants",
        "n8n & Business API Integrations",
        "Custom MCP Servers & Agent Tools",
        "Claude Code / Codex Engineering Workflows",
        "Browser Automation & Durable Jobs",
        "Operator Interfaces & Cloud Deployment",
        "Acceptance Checks & Documented Handoff",
      ],
      highlighted: true,
      ctaText: "Discuss Your Workflow",
    },
    {
      name: "WordPress & CMS",
      price: "From $500",
      period: "/project",
      description: "Professional WordPress sites with custom themes, headless architecture, and Gutenberg blocks.",
      features: [
        "Custom Theme or Headless Build",
        "WooCommerce / E-Commerce Setup",
        "Performance Investigation & Optimization",
        "SEO + Structured Data",
        "Accessibility Checks & Remediation",
        "CI/CD Pipeline + cPanel/Cloudflare Deploy",
        "3 Months Support",
      ],
      highlighted: false,
      ctaText: "Get Started",
    },
    {
      name: "Full Stack Application",
      price: "From $2,000",
      period: "/project",
      description: "Production-grade web applications with cloud infrastructure, real-time features, and AI integration.",
      features: [
        "React/Next.js + Node.js/Python Backend",
        "Cloud Infrastructure (AWS/GCP/Azure)",
        "Database Design + API Development",
        "AI/ML Integration (Multi-Provider)",
        "Stripe Payments + Webhooks",
        "CI/CD + Docker + Monitoring",
        "6 Months Support",
      ],
      highlighted: true,
      ctaText: "Most Popular",
    },
    {
      name: "Healthcare & Compliance",
      price: "Custom",
      period: "pricing",
      description: "Healthcare systems with privacy controls, FHIR interoperability, audit infrastructure and documentation for compliance review.",
      features: [
        "Healthcare Privacy & Security Controls",
        "GDPR / Schrems II Data Sovereignty",
        "HL7 FHIR R4 Interoperability",
        "SOC 2 Type II Readiness",
        "PHI Encryption + Audit Logging",
        "Compliance Audit Scanner",
        "Dedicated Support + SLA",
      ],
      highlighted: false,
      ctaText: "Let's Discuss",
    },
  ],

  /* ========================================
     🤝 ETHICAL COMMITMENT
     ======================================== */
  ethicalCommitment: {
    title: "MY ETHICAL & PROFESSIONAL COMMITMENT",
    subtitle: "I believe in technical honesty. I do not \"check boxes\"; I verify data integrity.",
    items: [
      {
        key: "Ethical Boundaries",
        value: "I do not work on projects involving interest-based finance (Riba), conventional insurance, gambling, adult content, or any haram activities."
      },
      {
        key: "Transparency",
        value: "You get 100% ownership of the source code (GitHub/GitLab) and complete documentation."
      },
      {
        key: "Communication",
        value: "I provide clear, technical updates and am available for deep-dive architectural discussions."
      }
    ]
  },

  /* ========================================
     ⭐ TESTIMONIALS
     ========================================
     
     Testimonial Template:
     {
       name: "Client Name",
       role: "Job Title",
       company: "Company Name",
       image: "/client-image.jpg", // Optional
       content: "Testimonial text...",
       rating: 5 // 1-5 stars
     }
     
     ======================================== */
  upworkProfileUrl: "https://www.upwork.com/freelancers/~015799bfae8562d0eb",

  testimonials: [
    {
      // Direct (non-Upwork) client. Combined from the client's own WhatsApp messages,
      // Nov 4-24, 2026; owner rule: no client or business name.
      name: "Direct client",
      role: "Canadian immigration law firm",
      company: "Direct client",
      image: "",
      content: "Thank you for fixing the booking form on our site. Now when you press a selection, it brings you straight to the next step. The full video walkthrough was very helpful. As we import everything from Clio Grow and fully transition to GHL, thank you for your patience and understanding. Much better, thank you.",
      rating: 5,
      date: "Nov 2026",
      tags: ["Booking Automation", "GoHighLevel CRM", "Clio Integration", "Zapier Workflows", "Site Speed", "Clio Grow Migration"],
      upwork: false,
    },
    {
      name: "Verified Upwork Client",
      role: "Freelance RAG Engineer (LLM Systems) — Evaluation & Optimization",
      company: "via Upwork",
      image: "",
      content: "We had an excellent experience working with this freelancer on enhancing our RAG (Retrieval-Augmented Generation) chatbot. From the beginning, he demonstrated strong technical expertise, a clear understanding of our requirements, and exceptional professionalism. The quality of work delivered exceeded our expectations. He successfully improved the accuracy, performance, and overall functionality of our RAG bot while maintaining high development standards. All deliverables were completed on time, and communication throughout the project was outstanding. What impressed us the most was his quick response time, attention to detail, and ability to provide effective solutions whenever challenges arose. He was proactive, reliable, and consistently focused on delivering the best possible outcome. Additionally, his services were very affordable compared to the value and quality of work provided, making him an excellent choice for any AI, chatbot, or RAG-related project. We are extremely happy with the results and would highly recommend him to anyone looking for a skilled, dependable, and cost-effective freelancer. We look forward to working with him again in the future.",
      rating: 5,
      date: "Jul 2026",
      tags: ["RAG / LLM Systems", "Accuracy & Performance", "On-Time Delivery", "Proactive", "Cost-Effective"],
      upwork: true,
    },
    {
      name: "Verified Upwork Client",
      role: "Claude Code Expert Needed",
      company: "via Upwork",
      image: "",
      content: "We needed a true Claude Code expert, and Zahidul exceeded every expectation. From the start, he fully understood the project requirements, communicated clearly, and got to work immediately. His knowledge of AI development, Claude-based projects, and automation workflows is outstanding, and the final results were beyond impressive. He also worked extensively with the n8n platform and our server environment to successfully implement everything we needed. Zahidul handled the integrations, automation setup, and technical deployment smoothly and professionally, making the entire process stress-free for our team. What really stood out was his speed, problem-solving ability, and attention to detail throughout the entire project. If you need someone reliable, skilled, and highly experienced in AI, Claude projects, n8n automations, or server-side implementations, Zahidul is absolutely the person to hire. Highly recommended, and I look forward to working with him again.",
      rating: 5,
      date: "May 2026",
      tags: ["Reliable", "Clear Communicator", "Detail Oriented", "Accountable for Outcomes", "Professional"],
      upwork: true,
    },
    {
      name: "Verified Upwork Client",
      role: "WordPress Website Content Cleanup",
      company: "via Upwork",
      image: "",
      content: "Excellent freelancer. Very professional and quick delivery. Will rehire for future projects.",
      rating: 5,
      date: "Apr–May 2026",
      tags: ["Committed to Quality", "Clear Communicator", "Accountable for Outcomes", "Professional"],
      upwork: true,
      heroProof: true,
    },
  ],

  /* ========================================
     ⚙️ HOW I WORK
     ======================================== */
  process: [
    {
      step: "01",
      title: "Discovery & Architecture",
      description: "I start by understanding the business problem — not just the feature list. Together we define scope, compliance requirements, and success metrics. Then I design the system architecture and present it for review before writing a single line of code.",
      icon: "Search",
    },
    {
      step: "02",
      title: "Build & Iterate",
      description: "I ship working software in short cycles — not slides. Every sprint delivers deployable code with automated tests, CI/CD pipelines, and compliance checks baked in from day one. You get access to the repo and see every commit.",
      icon: "Code",
    },
    {
      step: "03",
      title: "Test & Harden",
      description: "Security and compliance are not afterthoughts. I run Prowler, Checkov, and Trivy scans on infrastructure. I write test assertions that verify business logic, not just code coverage. Implemented controls and scoped checks provide evidence for compliance review; they do not establish certification or whole-system legal compliance.",
      icon: "Shield",
    },
    {
      step: "04",
      title: "Ship & Support",
      description: "You get 100% source code ownership, complete documentation, and a production-ready deployment. I provide post-launch support, monitoring setup, and knowledge transfer so your team can maintain the system independently.",
      icon: "Rocket",
    },
  ],

  /* ========================================
     🎨 THEME CUSTOMIZATION
     ======================================== */
  theme: {
    // Gradient for hero section background animation
    heroGradient: "from-primary/20 via-blue-500/10 to-transparent",
    // Card hover effects
    cardGlow: true,
    // Enable particle animation in hero
    particles: true,
  },
};

/* ========================================
   📁 PROJECT CATEGORIES (for filtering)
   ======================================== */
export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "shopify", label: "Shopify" },
  { id: "hybrid-cloud", label: "Hybrid Cloud" },
  { id: "wordpress", label: "WordPress" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "ai-ml", label: "AI/ML" },
  { id: "automation", label: "Automation" },
  { id: "healthcare", label: "Healthcare" },
  { id: "fullstack", label: "Full Stack" },
  { id: "compliance", label: "Compliance" },
  { id: "security", label: "Security" },
];

/* ========================================
   ℹ️ HELPER TYPES (for TypeScript)
   ======================================== */

export interface Project {
  id: string;
  title: string;
  category: string[];
  description: string;
  fullDescription: string;
  thumbnail: string;
  images?: string[];         // Optional array for slider
  technologies: string[];
  achievements: string[];
  liveUrl?: string;          
  githubUrl?: string;        // Optional (Single link)
  githubLinks?: {            // Optional (Multiple links)
    label: string;
    url: string;
  }[];
  pdfUrl?: string;           // Optional PDF link (single)
  pdfLinks?: {               // Optional (Multiple PDFs)
    label: string;
    url: string;
  }[];
  videoId?: string;          // Optional
  playlistId?: string;       // Optional YouTube playlist ID
  featured?: boolean;        // Optional
  isHealthcare?: boolean;    // Optional
  isHybridCloud?: boolean;
  isHeadless?: boolean;   // Optional
  isWordpress?: boolean;
  isStrapi?: boolean;
  isContentful?: boolean;
  metrics?: Record<string, string>;
  // Before → After state change pairs (shown in the project modal)
  beforeAfter?: {
    label?: string;          // optional row label e.g. "Cost", "Security"
    before: string;
    after: string;
  }[];
  // Problems faced and how they were solved (scrubbed — no exploit/vuln detail)
  challenges?: {
    problem: string;
    solution: string;
    outcome?: string;
  }[];
}

// Update these to use the new Interface
export type SkillCategory = typeof portfolioConfig.skillCategories[0];
export type Service = typeof portfolioConfig.services[0];
export type Testimonial = typeof portfolioConfig.testimonials[0];
