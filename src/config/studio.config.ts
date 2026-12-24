import { z } from "zod";
import { portfolioConfig, type Project } from "./portfolio.config";

const projectSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum(["AI & Agents", "Cloud & Systems", "Web & Commerce"]),
  domain: z.string(),
  summary: z.string(),
  status: z.string(),
  detail: z.string(),
  stack: z.array(z.string()),
  image: z.string().optional(),
  imageKind: z.enum(["screenshot", "illustration", "reference"]).default("screenshot"),
  imageAlt: z.string().min(1).optional(),
  visual: z
    .enum(["capture", "network", "terminal", "pipeline"])
    .default("network"),
  featured: z.boolean().default(false),
  evidence: z.string(),
}).superRefine((project, context) => {
  if (project.image && project.imageKind !== "screenshot" && !project.imageAlt) {
    context.addIssue({code: "custom", path: ["imageAlt"], message: "Illustrations and references require descriptive alternative text."});
  }
});

export const studioProjects = z.array(projectSchema).parse([
  {
    "id": "mehz-solution",
    "name": "MehZ Solution",
    "category": "Web & Commerce",
    "domain": "AGENCY WEBSITE & CLIENT PORTAL",
    "summary": "My agency's live website: services, pricing and case studies, with service requests, a client dashboard, an owner admin and an AI assistant.",
    "status": "Live on mehzsolution.com · own Rust API, client dashboard and AI assistant",
    "detail": "The live website of MehZ Solution, the agency I founded. An Astro static site with a Rust (Axum) API and SQLite: visitors request a service instead of buying blind, get an account by email link and follow their request in a client dashboard; I set status, quotes, payment links and replies from an owner admin. Partner applications, legal pages, every portfolio project as a case study and an AI assistant that answers service, pricing and process questions under a one-dollar daily spend cap. The scroll-scrubbed hero film was made from generated keyframes with no people in it. It runs as one hardened container (non-root, read-only, loopback port) behind the shared server's Caddy and Cloudflare, with daily SQLite backups and a tested restore. 19 Rust tests, a 38-check API walk-through and fresh-context reviews before release; the live container matched its release manifest file for file (166/166). On November 12 the site moved to its own domain, mehzsolution.com, with strict HTTPS; old and www links redirect permanently with their paths kept, the 40 public pages are in a new sitemap, and six new domain mailboxes joined my existing mail hub. That release matched 198 of 198 files on the server, and its API walk-through passed 38 of 38. Backups of the site database are not yet copied off the server automatically.",
    "stack": [
      "Rust / Axum",
      "SQLite",
      "Astro",
      "TypeScript",
      "Docker"
    ],
    "visual": "capture",
    "featured": true,
    "evidence": "Project dossier and release records, October 31 – November 12, 2026",
    "image": "/studio/mehz-solution-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "MehZ Solution website home page"
  },
  {
    "id": "zahidul-portfolio",
    "name": "Engineering Portfolio",
    "category": "Web & Commerce",
    "domain": "PRERENDERED PORTFOLIO & CASE STUDIES",
    "summary": "This site: every project as its own prerendered case study, with the facts synced from the source documents and checked before release.",
    "status": "Live on zahidul-islam.com · prerendered React on Vercel",
    "detail": "My own portfolio, the site you are reading. A React and Vite app that is prerendered at build time, so the home page, the work index and one case-study page per project are real HTML in the first response for search engines and AI crawlers, and React takes over in the browser. One configuration owns every page's title, description, social image and structured data (Person, CollectionPage, CreativeWork, breadcrumbs), and the build writes the sitemap and fails if a page renders without a heading. Project facts are not typed by hand: a sync step pulls them from each project's Google Doc, re-exports the public PDFs and flags wording I have ruled out. Fonts are self-hosted, every project gets its own social preview image and a phone-sized cover, and a static preview server behaves like Vercel so hydration problems show up before release. Releases run the tests, type check, lint and secret scan, then compare the live files with the local build by hash. On the October 26 release the live mobile Lighthouse score for the home page was 95 for performance and 100 for accessibility, best practices and SEO, with the largest paint down from 3.7 s to 2.6 s.",
    "stack": [
      "React",
      "TypeScript",
      "Vite",
      "Vercel",
      "Vitest"
    ],
    "visual": "capture",
    "featured": true,
    "evidence": "Repository, release records and live checks, October 26 – November 21, 2026",
    "image": "/studio/zahidul-portfolio-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "Portfolio website work section with spotlight project cards"
  },
  {
    "id": "business-connector",
    "name": "Business Connector",
    "category": "AI & Agents",
    "domain": "AI INSIDE BUSINESS TOOLS",
    "summary": "Lets a business owner ask Claude about customers, bookings and payments, and turn a spoken job note into a quote or invoice. The owner approves every change.",
    "status": "Live pilot with test accounts · December 23, 676 tests pass",
    "detail": "My own build for MehZ Solution. A small business keeps customers in one tool, bookings in another and payments in a third, so a simple question means opening several pages. Business Connector lets the owner ask Claude instead. Claude reads HubSpot, Google Calendar and Stripe with the access the owner gave it. When it wants to add a booking, cancel one or add a customer, it can only send a request: the signed-in owner sees the exact change on a separate page and chooses yes or no. Each approved change is made once, even if the answer from the other tool gets lost. On December 21, 2026 I used it from my own Claude on the live site: it asked to add a customer and to book a visit, I approved both, and each was made exactly once. Since December 23 it also handles the paperwork after a job. The owner speaks or types a note, AI turns it into a draft, and ordinary code adds the owner's own prices and tax. Issuing a quote or invoice needs the screen lock or Windows Hello, and an issued document cannot be edited afterwards. The Android and Windows apps save notes without signal and send them later. That day one full job ran on the live server with made-up data, on a PC and a phone emulator: a typed note became a quote and then an invoice over £175.00. In tests with made-up written notes, the AI found 99.7% of the expected lines and no wrong item. 676 automated tests pass: 293 for the server, 146 for Android and 237 for Windows. It is a pilot by invitation that accepts Stripe test keys only, and no customer uses it yet. The apps are not in a store and have not been tried on a real phone, and backups are not copied off the server yet.",
    "stack": [
      "Python / Django",
      "PostgreSQL",
      "Model Context Protocol",
      "HubSpot / Google Calendar / Stripe",
      "Kotlin / C#"
    ],
    "visual": "network",
    "featured": true,
    "evidence": "Public technical overview, source code and live use, December 21 to 23, 2026; limits stated above",
    "image": "/studio/business-connector-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of Business Connector: a question to Claude, the approval page with the exact booking, and the activity list that records each step"
  },
  {
    "id": "ftm-law-firm-booking",
    "name": "Law Firm Speed, CRM & Booking",
    "category": "Web & Commerce",
    "domain": "LEGAL INTAKE, CRM & WEB PERFORMANCE",
    "summary": "An immigration law firm's site made faster, a pay-first booking, GoHighLevel pipelines, automatic Clio Manage matters, retainers signed online and Google Ads tracking.",
    "status": "Client project · live, latest work December 2026",
    "detail": "Paid work for an immigration law firm through a marketing agency, November 2026 to present. Speed: on December 20, 192 of 196 pages scored 90+ on mobile and 195 of 196 on desktop (one lab run per page), up from 177 and 186 of 194 on November 18. The Fees page went from 66 to 97 on mobile and the booking page from 86 to 98, and after longer page caching and a cache warmer every page gave its first response within 0.83 seconds. Booking: a client pays through Clio Payments and only a confirmed payment creates the appointment on the right lawyer's calendar, with a Google Meet link, an email and a text. Clients reschedule themselves with no second payment, and seven lawyers can be booked, with buffers and reminders on every calendar. CRM: GoHighLevel pipelines, cards and workflows, a Firm Desk dashboard, a staff alert for every client message and missed call, and a same-day restore after a third-party integration deleted 12,527 contacts. Clio: a paid online consultation gets its Clio Manage matter automatically in about five minutes, retainers are sent, signed and filed from the card, and 1,717 of 1,718 Clio Grow matters moved into the CRM before Grow was switched off (the last one was empty). Ads: the Google click ID is kept for 90 days, Zapier sends offline conversions without double counting a reschedule, and a signed case is reported once with its real fee. The two apps pass 2,213 automated tests. Some December changes are live and tested but had not yet met their first real use when the overview was written. No real client data is shown, and the firm is not named.",
    "stack": [
      "GoHighLevel",
      "Clio",
      "Zapier",
      "WordPress",
      "Google Ads"
    ],
    "visual": "network",
    "featured": true,
    "evidence": "Public technical overview for work from November 2 to December 18, 2026, with a speed check on December 20; the client's own systems are private",
    "image": "/studio/ftm-law-firm-booking-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of Law Firm Speed & Booking: a consultation booking form with a pay-and-book button, PageSpeed scores before and after, and the steps from payment to appointment, CRM card and Clio matter"
  },
  {
    "id": "voicebridge",
    "name": "VoiceBridge",
    "category": "AI & Agents",
    "domain": "VOICE & BUSINESS AUTOMATION",
    "summary": "An AI receptionist that booked an appointment on a live Retell web call and completed the calendar and CRM jobs, now with a help assistant that cites its sources.",
    "status": "Deployed release, December 10 · 312 backend and 116 frontend tests pass",
    "detail": "A deployed single-business voice-agent platform with owner sign-in, grounded knowledge, scoped Retell/Vapi and MCP tools, explicit booking confirmation and durable worker recovery. On October 25 an owner Retell web call joined audio, checked availability and booked a repair visit; the worker then completed the Google Calendar and HubSpot CRM jobs. The caller was a clearly labelled test voice; the agent, engine, worker, database, calendar and CRM were live. The December 10 release (backend 26, frontend 12) adds a help assistant on the website and in the owner console. It answers from 14 approved articles, cites the article behind each answer, and refuses requests for secrets, other businesses' data or actions. On questions it had not seen during development it gave the expected source for 7 of 8 and refused 7 of 7 correctly; 7 of 8 is still below the 90% target. Signed-in operators now reach a live console with Voices, Usage and Help pages, and five access keys and two encryption keys were replaced, with the old keys rejected on all four MCP surfaces. 312 backend tests against real PostgreSQL and 116 frontend tests pass, every release file matched the live server, and all 21 public routes pass the live browser test. The Vapi path, phone numbers, Google OAuth production publishing, a pre-call token check, provider-data deletion, backup replay, external follow-up email, an independent penetration review and a second server remain open. One booked call is a functional result, not a reliability or capacity measurement.",
    "stack": [
      "Python",
      "PostgreSQL",
      "Retell / Vapi",
      "MCP"
    ],
    "visual": "network",
    "featured": true,
    "evidence": "Technical overview updated December 10, 2026; release dates, test results and open items stated above",
    "image": "/studio/voicebridge-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "VoiceBridge public voice-agent website"
  },
  {
    "id": "fleetwright",
    "name": "Fleetwright MCP",
    "category": "Cloud & Systems",
    "domain": "RELIABLE BROWSER OPERATIONS",
    "summary": "Coordinated browser fleet with owner-approved MCP workflows, a durable crawler, a local agent and a console AI help assistant, with signed, file-verified releases.",
    "status": "Deployed release, November 25 · signed and verified file by file",
    "detail": "A deployed browser-operations platform that runs many logged-in browser sessions against authorized sites. Each job is acted on at most once, an interrupted action is settled from evidence instead of a blind retry, and every outcome can be investigated. It combines a warm Playwright fleet with PostgreSQL fencing, owner-approved freight and maintenance workflows supervised through six scoped MCP tools, a durable catalogue crawler, a local SQLite/Ollama agent and an operator console. The November 25 release adds an AI help assistant in the console that answers from approved public documents and read-only console data, with a documentation-search answer whenever a limit, timeout or provider failure stops the model. It passed 16 of 16 held-out cases including prompt injection, with a p95 of 4.98 seconds and at most USD 0.0010 per question under a USD 0.16 daily cap. Every container image was patched and pinned with zero high or critical findings at the recorded scan. The release is signed: 147 of 147 deployed files and 8 of 8 service images match, and 25 of 25 origin checks passed. The October 15 regression run passed 289 tests with six accounted skips; the 27 tests added since each have a passing run, but there is no single clean full-suite run yet. One workflow job has been UNKNOWN since October 27: its reconciliation currently fails, and the action itself is never repeated. It works only against destinations I own; arbitrary-site execution, million-session capacity and the 99% and 99.9% availability objectives are design targets, not measurements.",
    "stack": [
      "Python",
      "Playwright",
      "Postgres",
      "MCP",
      "FastAPI"
    ],
    "image": "/studio/fleetwright.webp",
    "visual": "capture",
    "featured": true,
    "evidence": "Google Doc technical overview updated November 25, 2026; open gates stated above"
  },
  {
    "id": "agentic-environment",
    "name": "Claude Code & Codex Workflows",
    "category": "AI & Agents",
    "domain": "ENGINEERING WORKFLOWS",
    "summary": "Claude Code and Codex workflows with custom MCP, bounded evidence retrieval and recovery.",
    "status": "Working Claude Code/Codex tooling · 45 tests pass",
    "detail": "A project-aware development environment integrating Claude Code, Codex, provider-isolated launchers, project-scoped checkpoints and a custom SQLite FTS5 career-knowledge MCP. Typed tool contracts, bounded exact-source retrieval, browser-integration diagnosis and edit/repository security gates support evidence-based engineering. October 14 records eight knowledge-index tests and 37 switcher tests passing from a local snapshot; the installed-suite attempt had two filesystem-permission errors. The browser connection has dated 13-step functional evidence, without a reliability benchmark. Cross-provider transcript resume, productivity multipliers and unrestricted automation are not established.",
    "stack": [
      "Claude Code",
      "Codex",
      "MCP",
      "Python",
      "SQLite FTS5"
    ],
    "visual": "network",
    "featured": true,
    "evidence": "Source review October 14, 2026; verification dates and open gates stated above",
    "image": "/studio/agentic-environment-cover.webp",
    "imageKind": "reference",
    "imageAlt": "Claude Code & Codex Workflows actual command-line help"
  },
  {
    "id": "regenai-shopify",
    "name": "RegenAI / Shopify Support Studio",
    "category": "Web & Commerce",
    "domain": "HEADLESS WELLNESS COMMERCE",
    "summary": "A Shopify storefront with 3D products, an AI support assistant that prepares replies and refunds for a person to approve, and a merchant app with checkout safety rules.",
    "status": "Storefront and support assistant live · ordering not open yet",
    "detail": "My own build: a store in three parts that work as one. The storefront, made with Shopify Hydrogen, has interactive 3D products, comparison, a product finder and a journal. The support assistant answers from the store's own catalog and rules, can look at a photo of a damaged item, and prepares a reply or a refund. A person approves the exact amount and text. One approval allows exactly one refund and one reply, and an unclear result is held for a person, never repeated. On December 11, 2026 this ran on a test order: one refund of $149.00 in Shopify's test mode and one email reply, and a second approval was refused. The merchant app was installed and uninstalled for real on a staging server, and its two safety rules were proven inside Shopify's checkout. 584 automated tests pass in the three main parts, and all nine steps of the shopping journey pass with the NVDA screen reader, run by a script. Going back to the previous version took 45 seconds on the live site, and the assistant's data is copied every 15 minutes. On a simulated phone, Lighthouse gives the catalog 95 of 100 and the 3D home page 57 to 58. Ordering is not open yet: the six products are original designs that still need production, and refunds and email replies are switched off on the live site.",
    "stack": [
      "Shopify Hydrogen",
      "Python / FastAPI",
      "Claude",
      "Three.js",
      "Rust / WebAssembly"
    ],
    "visual": "network",
    "featured": true,
    "evidence": "Public technical overview and source code, December 22, 2026; limits stated above",
    "image": "/studio/regenai-shopify-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "RegenAI public wellness storefront"
  },
  {
    "id": "yuktha-wellness",
    "name": "Yuktha Wellness",
    "category": "AI & Agents",
    "domain": "GROUNDED HEALTH AI",
    "summary": "Paid multilingual health assistant: hybrid retrieval, reranking and an emergency check that runs before any answer.",
    "status": "Paid client work · production assistant",
    "detail": "Paid client engineering for a multilingual health assistant: hybrid dense and keyword retrieval, cross-encoder reranking, emergency/crisis handling, structured grounding checks, SSE streaming and Redis caching. Web chat and controlled WhatsApp routing connect to the platform. Later work separates user-authored memory from generated replies and improves multilingual retrieval and image-only handling. The August release record includes 28 passing backend test files and a nine-check namespace migration. The recorded full latency target remains unmet; clinical content and final tone require human review. Historical deployment drift remains documented, so these records do not establish current source-to-live parity.",
    "stack": [
      "Node.js",
      "Hybrid RAG",
      "Pinecone"
    ],
    "visual": "network",
    "featured": true,
    "evidence": "August release records · October 10 public case study",
    "image": "/studio/yuktha-wellness-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of Yuktha Wellness: a web-chat answer with a cleared emergency check beside the emergency-first retrieval pipeline"
  },
  {
    "id": "ftm-social-media",
    "name": "Campaign operations",
    "category": "AI & Agents",
    "domain": "CLIENT AUTOMATION",
    "summary": "Paid campaign workflow: approved media in, AI copy drafts, client selection and revisions, then approved assets delivered.",
    "status": "Paid client work · production workflow",
    "detail": "A media-first campaign workflow with approved asset intake, background copy generation, client media/date selection, revisions, internal approval and controlled asset delivery. The August release included real client dashboard/calendar approval checks and deployment parity. Approved deliverables are downloaded for manual publishing; direct social-network publishing is not the verified path.",
    "stack": [
      "n8n",
      "Python",
      "Client portals"
    ],
    "visual": "pipeline",
    "featured": true,
    "evidence": "Current platform snapshot, August 11, 2026",
    "image": "/studio/ftm-social-media-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of Campaign operations: a client content calendar with selection, revision and approval states"
  },
  {
    "id": "jwalker-knowledge-assistant",
    "name": "Creator Knowledge Assistant",
    "category": "AI & Agents",
    "domain": "PUBLIC KNOWLEDGE RAG",
    "summary": "A public WordPress assistant that answers from a creator’s approved YouTube videos, with linked sources.",
    "status": "Public WordPress assistant · slide-in answer panel live October 28",
    "detail": "A public WordPress knowledge assistant grounded in approved YouTube material. FastAPI combines SQLite FTS5, local embeddings and rank fusion without a hosted vector database. Relevance checks and source citations constrain answers; paid membership and course material are excluded from the public release. Manifest checks, atomic knowledge updates, daily refresh and scheduled backups support operations. The September 29 go-live record includes a real grounded answer with five sources, a public homepage check and execution of the actual scheduled backup command. On October 21 the missing homepage loader was restored, both question boxes were republished and browser-checked, and the engine (26,634 indexed passages, 28 running services) was prepared for the client’s final domain. On October 28 answers moved into a right-hand slide-in panel (a bottom sheet on phones) shared by both question boxes and the follow-up box, checked live with zero page errors; the engine now holds 27,016 passages. The domain’s DNS records resolve, and attaching the domain and its certificate on the client’s hosting is the remaining client-side step. The earlier members-only brief is historical.",
    "stack": [
      "FastAPI",
      "SQLite FTS5",
      "WordPress"
    ],
    "visual": "network",
    "featured": true,
    "evidence": "September 29 release records · October 10 public case study",
    "image": "/studio/jwalker-knowledge-assistant-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of Creator Knowledge Assistant: a WordPress question box with an answer linked to public video sources"
  },
  {
    "id": "ftm-sms-followup",
    "name": "Multi-Site Follow-up",
    "category": "AI & Agents",
    "domain": "MESSAGING OPERATIONS",
    "summary": "Multi-site lead routing with complete booking confirmations, provider-acceptance checks and consent-aware follow-ups.",
    "status": "Client automation · October 20 booking-confirmation release live",
    "detail": "Client automation connecting JotForm, n8n, Google Sheets and Twilio for site-specific lead intake, welcome messages and scheduled follow-ups across nine active routes. The October 20 release gives one client site a complete booking confirmation (service, contact details, appointment time, timezone and consent choices) in warmer wording, sent identically to the customer and the business. The other eight routes keep their behavior, and all three deployed workflows matched local source. An earlier controlled booking test reached provider status delivered for both messages; the revised wording was checked offline without paid sends. Twelve site-specific follow-ups are prepared but switched off pending cost confirmation. October 11 repairs require matched provider acceptance before marking a message sent and suppress marketing after an explicit opt-out. Blank or unknown marketing consent is not yet rejected, so this is not a general fail-closed consent guarantee.",
    "stack": [
      "n8n",
      "Twilio",
      "Configuration"
    ],
    "visual": "network",
    "featured": true,
    "evidence": "Google Doc release note reviewed October 25, 2026; verification dates and open gates stated above",
    "image": "/studio/ftm-sms-followup-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of Multi-Site Follow-up: a booking form routed through n8n, Sheets and Twilio to a booking-summary text with tracked outcomes"
  },
  {
    "id": "ftm-seo-automation",
    "name": "SEO Operations",
    "category": "AI & Agents",
    "domain": "WORDPRESS AUTOMATION",
    "summary": "AI metadata jobs with validation, per-item results and recovery.",
    "status": "Operational PHP/Python workflow",
    "detail": "A protected operator interface queues WordPress metadata work through a PHP/Python runtime. Title normalization, industry and location constraints, deterministic repair and per-item results govern AIOSEO updates. September recovery work added supervised restart and boot recovery, separate frontend/API health checks and fault-injection verification. Twelve scoped recovery criteria passed in the retained record. Later headline, quality and article features were deployed, but their paid end-to-end generation test still needs a usable WordPress test target. The historical n8n implementation is separate from the current runtime.",
    "stack": [
      "Flask",
      "WordPress",
      "Async jobs"
    ],
    "visual": "network",
    "featured": false,
    "evidence": "September 4 recovery records · October 10 public case study",
    "image": "/studio/ftm-seo-automation-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of SEO Operations: a metadata job table with per-item validation results and worker health"
  },
  {
    "id": "adrevora-ai",
    "name": "AdRevora AI",
    "category": "AI & Agents",
    "domain": "ADVERTISING & REVENUE INTELLIGENCE",
    "summary": "Shows which ad campaigns brought in collected cash: a typed revenue ledger, payment and CRM connections, an AI assistant that cites its sources and AI drafts checked against the evidence. People make every decision.",
    "status": "Deployed release, November 22 · 270 app tests pass",
    "detail": "A deployed advertising-to-revenue workspace that follows a lead from the ad to the payment and answers which campaigns bring in real cash. The November 22 release completes six build phases. Leads, journey stages, invoices, payments, refunds, fees and disputes live in typed, tenant-scoped tables that the database constrains, and revenue that cannot be attributed is shown as unknown instead of being spread across campaigns. A 25,540-record dataset loads through the real import path in about 2.5 seconds and reconciles with zero difference under all three attribution views. In payment test mode a payment, a partial refund, a dispute and the processing fee reached the ledger through signed webhooks, and replaying the same seven events changed nothing. A help assistant answers from the guides and the signed-in user's own report with sources: it answered 37 of 37 covered questions and declined all 10 out-of-scope and 2 injected ones. Campaign briefs and ad copy are drafted from a code-built evidence snapshot by a privately run model. All 24 final drafts passed the content check (11 written by the model, 13 replaced by a code-filled template), and approval never publishes, sends or spends. The public site loads no advertising script until a visitor accepts. The release was promoted with a 3.2-second interruption, all 90 release files matched the reviewed build, 270 application and 77 deployment tests pass, and an encrypted backup restored with all 23 tables matching. Verification used provider test environments, test-mode payments and generated records; no customer data is processed, and phases 7 to 10 of the build plan are still planned.",
    "stack": [
      "React",
      "Node.js",
      "SQLite",
      "Meta / GoHighLevel"
    ],
    "image": "/studio/adrevora-ai.png",
    "visual": "capture",
    "featured": false,
    "evidence": "Google Doc technical overview updated November 25, 2026; November 22 release evidence and limits stated above"
  },
  {
    "id": "vitalprobe",
    "name": "VitalProbe",
    "category": "AI & Agents",
    "domain": "AI SAFETY & EVALUATION",
    "summary": "Healthcare AI test scenarios, inspectable evidence and regression comparison.",
    "status": "Published product website · local audit engine",
    "detail": "A Python healthcare-AI testing engine and published React product website. Test scenarios exercise REST/MCP targets with deterministic checks, optional semantic judging, multi-turn simulation, HTML/JSON dossiers and baseline comparison. Recorded engineering gates include 190 Python tests, 39 frontend tests and a 226-check local verifier. The completed 1:51 evidence film runs a deliberately weak target through 25 test cases: three PASS, 22 FAIL and zero ERROR. New audits execute locally; the public website has no hosted audit, upload or payment service. Human clinical/legal calibration remains open, and the film’s social publication is not claimed.",
    "stack": [
      "Python",
      "FastAPI",
      "MCP"
    ],
    "visual": "terminal",
    "featured": false,
    "evidence": "Source review October 14, 2026; verification dates and open gates stated above",
    "image": "/studio/vitalprobe-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "VitalProbe public evaluation website"
  },
  {
    "id": "rag-production-stack",
    "name": "RAG Production Stack",
    "category": "Cloud & Systems",
    "domain": "AI INFRASTRUCTURE",
    "summary": "Open-source retrieval stack: nine core services, authentication, network isolation, metrics, logs, traces and encrypted backups.",
    "status": "Source-reconciled infrastructure",
    "detail": "Containerized retrieval infrastructure with nine core services and fourteen profile-activated services, authentication, network isolation, metrics/logs/traces and encrypted-backup workflows. Published as MIT-licensed open source, with hosted Gitleaks, Semgrep and Bandit checks passing. The documentation establishes configuration and source intent; it does not claim a currently healthy deployment or compliance certification.",
    "stack": [
      "Docker",
      "LightRAG",
      "Observability"
    ],
    "visual": "network",
    "featured": false,
    "evidence": "Open-source public edition, September 24, 2026",
    "image": "/studio/rag-production-stack-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "RAG Production Stack public repository documentation"
  },
  {
    "id": "secure-hybrid-ai-hub",
    "name": "Secure Hybrid AI Hub",
    "category": "AI & Agents",
    "domain": "AGENT GOVERNANCE",
    "summary": "A local policy broker for scoped AI work, typed artifacts and verification evidence.",
    "status": "Open-source policy broker · 257 tests passed in September",
    "detail": "An experimental Python broker and CLI for governed Codex, Claude Code, VS Code and local Ollama workflows. Deterministic controls mediate scope, policy, artifacts and privileged transitions while models propose work. The September public snapshot recorded 257 passing tests with one expected private-dossier skip and Python 3.11–3.13 CI/security checks. The October review did not rerun those gates. Phase 1 closure, authority enforcement and end-to-end acceptance remain incomplete; real-client operation, browser/API delivery and distributed capacity retain separate gates.",
    "stack": [
      "Python",
      "Typed artifacts",
      "Policy broker"
    ],
    "visual": "network",
    "featured": false,
    "evidence": "Source review October 14, 2026; verification dates and open gates stated above",
    "image": "/studio/secure-hybrid-ai-hub-cover.webp",
    "imageKind": "reference",
    "imageAlt": "Secure Hybrid AI Hub actual command-line help"
  },
  {
    "id": "equipcert",
    "name": "EquipCert AI",
    "category": "Web & Commerce",
    "domain": "INSPECTION SOFTWARE",
    "summary": "Web and mobile inspection app: photo, location, checklist and signature evidence captured offline, team invitations, an in-app AI help assistant and PDF reports.",
    "status": "Deployed release, November 25 · 18 browser-flow tests and 15/15 signed-in checks pass",
    "detail": "An equipment-inspection application built with Next.js, Flutter and Supabase: technicians capture photos, location, checklists and signatures, also offline, and managers get corrective actions, audit records and PDF reports. The November 25 release adds team membership through expiring single-use invitations with the plan's seat limit enforced by the database, signing consent stored by the server with the wording version (the database refuses a signed inspection without it), and an in-app AI help assistant on web and mobile that answers from the product's help articles, says it is AI and answered 12 of 12 evaluation questions. A new browser suite drives the real application under the production security policy; together with an independent review and continuous integration it found fifteen defects that unit tests had missed, all fixed and retested, such as offline inspections not being sent when the app was reopened and a completed inspection not moving the next due date. On November 25 all 147 deployed files matched the build, 15 of 15 signed-in checks passed on the live site, five CI jobs passed across web, Android and iOS, and 144 web unit tests, 447 native-client tests, 18 browser tests and 28 of 28 tenant-isolation and audit tests pass with all eleven database migrations applied. Commercial payments, an off-machine signing-key backup and a completed restore drill remain open; capacity figures are design targets, and inspection evidence is not regulatory certification.",
    "stack": [
      "Next.js",
      "Flutter",
      "Supabase"
    ],
    "image": "/studio/equipcert.webp",
    "visual": "capture",
    "featured": false,
    "evidence": "Google Doc technical overview reviewed November 25, 2026; open gates stated above"
  },
  {
    "id": "mediconnect-v3",
    "name": "MediConnect",
    "category": "Cloud & Systems",
    "domain": "CONNECTED HEALTHCARE",
    "summary": "Connected-care website, regional services and preserved CMS content with separate clinical gates.",
    "status": "Website and CMS deployed · 676 unit and 77 browser tests",
    "detail": "A connected-care project spanning a React website, Strapi CMS, regional backend services, document processing and a separate knowledge stack. The recorded public website release passed 676 unit tests and 77 browser cases with 43 matching local/live files. CMS verification preserved five original articles, all 51 ordered paragraphs and three cover images; two legacy covers remain unavailable. The processor recorded 98 local tests, while live knowledge-stack activation failed before model generation or grounded retrieval was verified. Engineering continues, with changes not yet deployed; phases 3–8, privacy verification and clinical acceptance remain open.",
    "stack": [
      "React",
      "Multi-cloud",
      "FHIR"
    ],
    "image": "/studio/mediconnect.webp",
    "visual": "capture",
    "featured": false,
    "evidence": "Source review October 14, 2026; verification dates and open gates stated above"
  },
  {
    "id": "email-finder",
    "name": "EmailFinder",
    "category": "Cloud & Systems",
    "domain": "RESEARCH TOOLING",
    "summary": "Explainable business-email research using HTTP and DNS signals.",
    "status": "Local CLI · 23 deterministic tests verified",
    "detail": "A Python research CLI with find, verify, scrape and batch commands. Public website evidence, DNS configuration and address patterns produce explainable candidates without SMTP probing. October 14 local verification passed all 23 collected tests with the declared dnspython dependency and checked CLI help. No live DNS, website, avatar or code-hosting lookup was repeated in that review. A candidate score does not prove mailbox ownership, deliverability or consent.",
    "stack": [
      "Python",
      "HTTP",
      "DNS"
    ],
    "visual": "network",
    "featured": false,
    "evidence": "Source review October 14, 2026; verification dates and open gates stated above",
    "image": "/studio/email-finder-cover.webp",
    "imageKind": "reference",
    "imageAlt": "EmailFinder actual command-line help"
  },
  {
    "id": "chronos",
    "name": "Chronos",
    "category": "Web & Commerce",
    "domain": "HEADLESS COMMERCE",
    "summary": "Headless WooCommerce watch store with a React storefront, a spend-capped AI shopping guide, Stripe test checkout, nightly backups and a tested rebuild.",
    "status": "Deployed release 07 · AI guide, backups and rebuild verified November 25",
    "detail": "A React 19 and TypeScript storefront where WordPress and WooCommerce own content, products, prices, stock, accounts and orders; every public page is pre-rendered, and editors publish in WordPress without a rebuild. Release 07 went live on November 25, 2026. The AI guide answers from approved help content on two zero-data-retention endpoints: in the live check 12 of 13 questions were answered as expected, including refusals of prompt-injection and off-topic requests, at a median of 0.95 seconds, and it stays inside a USD 0.10 lifetime spending cap with no access to customer records and no action tools. Sign-in and password reset now give the same answer for real and unknown accounts (37 of 37 live checks), and GraphQL debug output and introspection are off. Encrypted backups leave the server every night with a completed restore drill, availability is checked every 30 minutes, contact messages are deleted after 30 days, and a clean Ubuntu container rehearsal reached a verified backend in 8 minutes 40 seconds. The patched Nginx and Node images report zero high or critical findings, all 76 deployed frontend files match the reviewed build, and four pull requests passed ten required checks with 71 PHP tests and 42 guide tests. Checkout was verified on October 21 with a hosted Stripe test payment, 222 commerce checks and 33 browser checks across three engines. Payments stay in Stripe test mode and nothing is shipped; million-session capacity and uptime objectives are roadmap targets, not measurements.",
    "stack": [
      "React",
      "WordPress",
      "WooCommerce"
    ],
    "image": "/studio/chronos.webp",
    "visual": "capture",
    "featured": false,
    "evidence": "Google Doc technical overview updated November 25, 2026; release 07 evidence and limits stated above"
  },
  {
    "id": "kindred-grove",
    "name": "Kindred Grove",
    "category": "Web & Commerce",
    "domain": "SHOPIFY STOREFRONT",
    "summary": "A Shopify storefront with a film-led homepage, careful cart and consent engineering, and a read-only AI shopping assistant in testing.",
    "status": "Published Shopify storefront · December 22 release, password protected",
    "detail": "An independent build, not client work: a premium pantry storefront made with Shopify Liquid, CSS and vanilla JavaScript Web Components, with a film-led homepage, a cart drawer, a pantry quiz, consent controls and seven native content pages. The December 22 release made it faster. On a simulated slow phone the first picture of the homepage film arrives after 4.4 seconds instead of 32.4, and the largest paint fell from 4.18 to 2.44 seconds. Shoppers get a clear message when Shopify refuses an item, and the newest gift note is saved even while the cart is busy. Beside the store there is a read-only AI shopping assistant. It answers questions about products and store pages with Shopify's own prices, says that it is AI, and cannot change a cart or an order. All 27 fixed test questions met the bar. It is deployed for testing and not shown to visitors yet. 313 automated tests pass and all 158 published files match the reviewed release. An automatic check from outside runs several times a day and sends an email when the store stops answering, and restoring an earlier release was rehearsed twice on an unpublished theme, about 20 seconds of machine time each. Shopify's development-store rules require a shared visitor password and prevent real orders or a transfer to a client.",
    "stack": [
      "Shopify",
      "Liquid",
      "Web Components",
      "Claude"
    ],
    "visual": "network",
    "featured": false,
    "evidence": "Project status document and public source code, December 22, 2026; limits stated above",
    "image": "/studio/kindred-grove-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "Kindred Grove development storefront screenshot; anonymous public access remains password-gated"
  },
  {
    "id": "healthcode-analysis",
    "name": "HealthCode Analysis",
    "category": "Web & Commerce",
    "domain": "NATIVE CMS & EDITORIAL",
    "summary": "A native WordPress and Elementor health-technology magazine with a careful site guide: it refuses medical advice, always shows emergency numbers and answers only from the site's own pages.",
    "status": "Release live December 4 · 427+ offline checks pass, 21 of 21 live HTTP and security checks",
    "detail": "A deployed WordPress/Elementor editorial site with 66 native pages and no HTML widgets, a device-local library and search, and six educational tools. The December 4 release adds a site guide, \"Ask the library\", that runs in the browser, links only to the site's own pages, always shows an emergency line and refuses medical advice. Optional \"Ask AI\" answers went live the same day, after an independent security review whose findings were all fixed. On a fresh question set they scored 22 of 22 page answers, 10 of 10 uncovered questions, 12 of 12 medical refusals and 8 of 8 injection attempts. In that set 7 of 8 emergencies were recognised, and the eighth was stopped before any AI call by the medical check, whose reply also names the emergency numbers. On its own separate set the in-browser guide recognised 21 of 30 emergencies and 29 of 30 medical questions, so the emergency line that is always on screen is the main safeguard. AI use is capped at USD 0.16 a day. Twelve offline suites pass 427+ checks, live checks passed 21 of 21 for HTTP and security and 13 of 13 for browser use, and all 129 deployed files match the reviewed release. Backups run every day with an off-server copy, and an isolated restore passed. Imported articles still await editorial review and stay out of search engines until then. Clinical validity, full legal compliance and million-reader capacity are not claimed.",
    "stack": [
      "WordPress",
      "Elementor",
      "Browser tools",
      "AI site guide"
    ],
    "image": "/studio/healthcode.webp",
    "visual": "capture",
    "featured": false,
    "evidence": "Technical overview updated December 4, 2026; release dates, test results and open items stated above"
  },
  {
    "id": "everyday-dental-surgery",
    "name": "Everyday Dental",
    "category": "Web & Commerce",
    "domain": "CLINIC WEBSITE & PATIENT MESSAGING",
    "summary": "Independent build of a bilingual dental clinic platform: a live website with a patient journey, and a messaging service that syncs follow-up campaigns to HighLevel in a sandbox location. No real patient records.",
    "status": "Independent build · website live, messaging service live on sample data, 157 tests pass",
    "detail": "An independent build of a dental clinic platform, not a client project and not a real practice, in three separate parts. The public website is live in English and Bangla with more than 20 pages and an interactive patient journey that walks through appointment, consent, legal-hold, erasure and record-export steps on a sample record held in browser memory. The patient messaging service, released on November 25, 2026, is a Python (FastAPI, PostgreSQL) service that turns signed patient-record events into three follow-up campaigns (new patient intake, recall and treatment follow-through; 28 versioned messages) and syncs them to HighLevel CRM workflows in a sandbox location. Consent is tracked per channel and opt-outs always win. A patient is in one campaign at a time, enrolments wait while a workflow is unpublished, patients who share a phone or email stay separate, and an audited kill switch pauses everything. Message sending is switched off. The clinical backend (Supabase Edge Functions and PostgreSQL migrations) stays disabled: all 11 endpoints sit behind a release guard and returned the expected 503. Verification: 157 messaging tests pass, including database, permission and concurrency tests on real PostgreSQL; 20 of 20 website tests and 24 of 24 browser tests pass, accessibility checks included; and 138 of 138 release files match the reviewed build. No real patient data is collected; clinical database behavior, delivery through real providers and full WCAG 2.2 AA conformance are not yet verified, and the platform is not certified against HIPAA or GDPR.",
    "stack": [
      "React",
      "Python / FastAPI",
      "PostgreSQL",
      "HighLevel",
      "Bilingual"
    ],
    "visual": "network",
    "featured": false,
    "evidence": "Google Doc technical overview, November 2026 edition; limits stated above",
    "image": "/studio/everyday-dental-surgery-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "Everyday Dental independent website build, home page"
  },
  {
    "id": "wordpress-incident-response",
    "name": "Incident Response & Recovery",
    "category": "Cloud & Systems",
    "domain": "SECURITY ENGINEERING",
    "summary": "Found and contained a self-repairing WordPress infection, then proved recovery with a full rescan of 114 WordPress installs.",
    "status": "Client engagement · reinfection contained October 16",
    "detail": "A backup-first response to a multi-layer WordPress compromise. Process inspection and writer tracing expanded the investigation beyond known filenames. Repeated scans found zero known indicators after containment, and 21 checked sites returned successful public responses. On October 16 a new infection on the same hosting account was found and contained: five malware runners stopped, 79 artifact files and six hidden token APIs quarantined, rogue users and 53 persistence rows removed, and seven database credentials, nine administrator passwords and seven key sets rotated. A full scan of 114 WordPress roots and 119 option tables then found zero artifacts, and a real administrator login passed with 21 regression tests. Successful containment is distinct from rebuilding a historically compromised environment from a trusted image.",
    "stack": [
      "Linux",
      "WordPress",
      "Forensics"
    ],
    "visual": "network",
    "featured": false,
    "evidence": "Anonymized technical case study, August 26, 2026",
    "image": "/studio/wordpress-incident-response-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of Incident Response & Recovery: an incident log, response timeline and 21 site checks"
  },
  {
    "id": "groza-accessibility",
    "name": "Groza Learning Center Accessibility",
    "category": "Web & Commerce",
    "domain": "WORDPRESS ACCESSIBILITY",
    "summary": "Paid WCAG 2.1 AA fixes for a learning center’s WordPress site: a checked article went from 7 WAVE errors and 180 contrast errors to zero.",
    "status": "Paid client work · delivered April 2026",
    "detail": "My first Upwork contract: an accessibility audit and fixes for a learning center’s WordPress and Elementor site. I audited more than 30 pages with WAVE and Lighthouse, then fixed more than 100 errors (missing alt text, broken ARIA references, empty buttons and links, missing form labels, a broken skip link and empty headings) and more than 200 color contrast failures. Most fixes run from a server-side PHP snippet, with a few buttons and links edited directly in Elementor, so no theme or plugin file was changed. Keyboard navigation was tested on video. On the checked “SAT vs ACT” article, WAVE went from 7 errors, 180 contrast errors and an AIM score of 1/10 to 0 errors, 0 contrast errors and 9.1/10. WAVE is an automated check, not a legal accessibility certification.",
    "stack": [
      "WordPress",
      "Elementor",
      "PHP",
      "WCAG 2.1 AA"
    ],
    "visual": "capture",
    "featured": false,
    "evidence": "Client delivery records, April 2026, and WAVE screenshots of the live site",
    "image": "/studio/groza-accessibility-cover.webp",
    "imageKind": "reference",
    "imageAlt": "WAVE results for the same Groza Learning Center article before and after the fixes: 7 errors and 180 contrast errors before, 0 and 0 after"
  },
  {
    "id": "vericommerce-ai",
    "name": "VeriCommerce AI",
    "category": "AI & Agents",
    "domain": "EVIDENCE-GROUNDED COMMERCE",
    "summary": "Turns product data into cited evidence: an assistant that answers only when every part of a question is supported, reviewed drafts, and guarded publishing to Shopify with a tested undo.",
    "status": "Release 0.3.0 live December 12 · 315 backend tests pass, all ten build phases complete",
    "detail": "An independently built commerce evidence platform. Release 0.3.0 went live on December 12 and completes the ten build phases. It takes in catalogs, PDFs and images, keeps every source revision, and answers with cited quotations. An optional outside AI model, capped per day, can only choose which quotations answer the question; it never writes the answer. On a fresh 40-question set, written and frozen by an independent AI agent and run on a generated three-product catalog, it scored 40 of 40 with no critical answer. Approved drafts can now be published to one Shopify development store, with an exact before and after view, a second-factor confirmation, a read-back from the store, a kill switch and an undo. Publishing was exercised there on December 12 and is currently paused by the kill switch. Accounts gained email verification, password recovery, two-step sign-in, data export and deletion. Five model experiments ran on local hardware under a promotion rule, and none of the trained models is served yet. 315 backend and infrastructure tests pass against PostgreSQL, all 249 deployed files match the release manifest, encrypted backups leave the server every night and a restore rehearsal took 13.6 seconds. The public help assistant, a separate tool, scored 12 of 16 with one critical answer on its latest set, so it still needs work. The product records are generated test data, not a customer's catalog; million-user capacity and 99% availability are future targets, not measurements.",
    "stack": [
      "React / TypeScript",
      "FastAPI",
      "PostgreSQL",
      "ONNX",
      "Shopify Admin API"
    ],
    "visual": "pipeline",
    "featured": true,
    "evidence": "Technical overview updated December 12, 2026; release dates, test results and open items stated above",
    "image": "/studio/vericommerce-ai-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "VeriCommerce AI public evidence-commerce website"
  },
  {
    "id": "praxisforge-ai",
    "name": "PraxisForge AI",
    "category": "AI & Agents",
    "domain": "DURABLE AGENT OPERATIONS",
    "summary": "Three bounded AI roles prepare the work, a person approves the exact action, and only then a separate executor sends it through Gmail, Google Drive or Telegram.",
    "status": "Release 14 live December 7 · 527 tests pass, 90 of 90 adversarial runs passed",
    "detail": "A self-hosted agent operations platform using Nous Research's Hermes Agent, with PostgreSQL owning the workflow and bounded coordinator, researcher and operator roles. Releases 06 to 14 delivered the ten build phases between October 16 and December 7, with scheduled backups as the one open item. It now has invitations, four workspace roles and two-step sign-in, row-level security on every workspace table, permission-filtered hybrid search with citations, and batches with dependencies, retries and dead letters. Each approved action is bound to a SHA-256 digest and carried out by a separate executor that never resends. Gmail, Google Drive and Telegram run behind it, limited to accounts and recipients I control. 527 automated tests pass (107 frontend, and 420 backend against real PostgreSQL) and the adversarial suite passed 90 of 90 runs. Two targets were missed: the workflow evaluation scored 0.873 against 0.90, and the public help assistant scored 0.50 against 0.80, so it is not shown. In a lab load test on one PC, 500 simulated users ran for five minutes with no errors at about 30 requests per second, but the p95 read took 14 seconds because one API process was the bottleneck. Open registration, subscription checkout and million-user capacity remain open.",
    "stack": [
      "Hermes Agent",
      "Python",
      "PostgreSQL",
      "Next.js",
      "Local inference"
    ],
    "visual": "network",
    "featured": true,
    "evidence": "Technical overview updated December 7, 2026; release dates, test results and open items stated above",
    "image": "/studio/praxisforge-ai-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "PraxisForge AI public agent-operations website"
  },
  {
    "id": "synqharbor-ai",
    "name": "SynqHarbor AI",
    "category": "AI & Agents",
    "domain": "HUMAN-LED COLLABORATION",
    "summary": "One workspace where clients, developers and bounded AI agents share the same task, and two different people must approve before anything ships.",
    "status": "Release 0.4.0 live December 10 · 199 backend tests pass on PostgreSQL",
    "detail": "An independent, self-hostable collaboration product. Release 0.4.0, live since December 10, has a signed-in application that stores tasks, conversations, files, runs and approvals in PostgreSQL. A local AI model writes a cited draft from selected sources, or proposes a Python change whose protected tests run in a sandbox with no network. A separate reviewer step checks the exact result, then the client approves the content and a developer separately approves the release. An approved code change becomes a GitHub review branch and pull request. Workspaces also have private files, live updates, recurring schedules, permanent source erasure, two-step sign-in and row-level security on all 22 workspace tables. Encrypted backups are copied off the server every night and have been restored in drills. 194 backend tests pass on SQLite and 199 on PostgreSQL 18, with 30 frontend tests, and every deployed file matched the reviewed release. A load test of 10 requests per second for 60 seconds returned no errors with p95 under 450 ms. The help assistant is built but switched off, because the current local model scored 0.25 against the 0.9 it needs. Accounts are enrolled by the operator, customer personal data waits for a legal review, and 99% availability and million-user capacity are targets, not results.",
    "stack": [
      "FastAPI",
      "PostgreSQL",
      "Next.js / React",
      "TypeScript",
      "gVisor sandbox"
    ],
    "visual": "capture",
    "featured": true,
    "evidence": "Technical overview updated December 10, 2026; release dates, test results and open items stated above",
    "image": "/studio/synqharbor-ai-cover.webp",
    "imageKind": "screenshot",
    "imageAlt": "SynqHarbor AI public collaboration website"
  },
  {
    "id": "playwright-cline-integration",
    "name": "Playwright MCP + Cline",
    "category": "AI & Agents",
    "domain": "SUPERVISED BROWSER INTEGRATION",
    "summary": "Human-approved browser actions through Cline on Windows, with restart, recovery and saved evidence.",
    "status": "Local Windows rehearsal verified · client acceptance pending",
    "detail": "Prepared a Windows integration extending an existing Cline installation with Microsoft’s official Playwright MCP server. Two recorded local Cline GUI workflows each passed five browser test assertions. Actual editor restarts, server disable/re-enable and exact configuration restoration were exercised. An explicit process working directory fixed misplaced screenshot evidence; the final browser run saved the verified image in its intended workspace. Existing provider settings, unrelated MCP servers and browser profiles were preserved, with automatic approvals disabled. Client-machine installation, live walkthrough and contractual acceptance remain pending.",
    "stack": [
      "Playwright",
      "MCP",
      "Cline",
      "Windows",
      "Node.js"
    ],
    "visual": "capture",
    "featured": true,
    "evidence": "Current technical overview and owning local evidence reviewed October 18, 2026; client acceptance pending",
    "image": "/studio/playwright-cline-integration.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of Playwright MCP + Cline: a Cline browser action waiting for human approval beside a test page"
  },
  {
    "id": "project-video-studio",
    "name": "Project Video Studio",
    "category": "AI & Agents",
    "domain": "AI VIDEO PRODUCTION",
    "summary": "Turns a script, recording or brief into an editable layered video with captions, checked audio and portable source packages.",
    "status": "Open-source local engine · 95 tests pass",
    "detail": "A local Python engine that turns an approved script, recorded explanation or brief into an editable video project. It prepares narration or transcription, renders up to four visual layers with masks and depth-ordered callouts, composes separate portrait and landscape layouts and exports verified masters plus portable source packages. The October 21 v2 rebuild added recorded-speech timing, style checkpoints, local reference measurements, a Blender 3D adapter and safe shot reuse; the latest addition is local human matting, so text can sit behind a presenter. 95 automated tests pass; type checks, lint, Bandit, Semgrep and secret scanning pass, and GitHub CI passed all four jobs. Real 70.7-second portrait and 307.1-second landscape validation films fully decode at about -16 LUFS. It is local software with no hosted service; full style reconstruction, autonomous shot production and native editor round trips remain unfinished, and natural talking-head matting needs separate review.",
    "stack": [
      "Python",
      "FFmpeg",
      "Blender",
      "ONNX",
      "SQLite"
    ],
    "visual": "pipeline",
    "featured": true,
    "evidence": "Google Doc and public repository reviewed October 25, 2026; open gates stated above",
    "image": "/studio/project-video-studio-cover.webp",
    "imageKind": "reference",
    "imageAlt": "A frame rendered by Project Video Studio: narration title over two original 3D workflow scenes"
  },
  {
    "id": "self-hosted-email-infrastructure",
    "name": "Self-Hosted Email Infrastructure",
    "category": "Cloud & Systems",
    "domain": "SELF-HOSTED MAIL OPERATIONS",
    "summary": "Twelve authenticated mailboxes on two domains and a private mail hub with one login, scheduled sending, folders and attachments.",
    "status": "Operating · second domain added November 12",
    "detail": "A domain had been registered without any mailbox service. I set up five separate authenticated mailboxes with sending, receiving and HTTPS webmail on an existing virtual server, using Docker Mailserver (Postfix, Dovecot, Rspamd), Roundcube and Caddy, with Cloudflare DNS. The work added MX, SPF, DKIM, DMARC and matching reverse DNS, TLS-only submission and IMAP, relay and cross-account sender blocking, an encrypted off-server backup and an isolated five-account restore. Deployment matched 20 owned files while all 17 existing proxy files and 64 unrelated containers stayed unchanged. The October 21 review passed 22 of 22 external protocol, authentication and denial checks; 16 owner diagnostics passed SPF, DKIM and DMARC across three Gmail destinations, and all 25 later sends were reconciled against live Sent folders (23 accepted, 2 failed). On November 2 a sixth mailbox and a private web hub went live: one login with an authenticator code for all six, a Gmail-style folder list with search, replies from the receiving mailbox, sending at the recipient's local time with per-mailbox caps, a do-not-contact list, duplicate checks and one follow-up, up to 25 recipients and file attachments. The two hub releases passed 56 and then 98 tests with fresh reviews, matched their source file for file on the server, and an isolated restore of the hub database passed 14 of 14 checks. On November 12 a second domain was added with six more mailboxes, keeping the existing accounts, keys and hub jobs: all six passed IMAP and SMTP logins, one scheduled test from each reached an owner Gmail Inbox with SPF, DKIM and DMARC passing for the new domain, and an encrypted off-server copy of all twelve accounts was restored in isolation with every login and inbox count intact. It runs on a single host, so it is not highly available. External alerts, automatic off-server backups, image vulnerability scanning and full disaster recovery remain open; authentication results do not guarantee inbox placement.",
    "stack": [
      "Docker Mailserver",
      "Roundcube",
      "Caddy",
      "Cloudflare DNS",
      "Postfix / Dovecot"
    ],
    "visual": "terminal",
    "featured": true,
    "evidence": "Google Doc case study updated November 15, 2026; open gates stated above",
    "image": "/studio/self-hosted-email-infrastructure-cover.webp",
    "imageKind": "reference",
    "imageAlt": "Workflow diagram for the self-hosted email infrastructure: DNS and authentication, mail server, inboxes and restore testing"
  },
  {
    "id": "personal-ai-agent",
    "name": "Personal AI Agent",
    "category": "AI & Agents",
    "domain": "SELF-HOSTED AI AGENT OPERATIONS",
    "summary": "An always-on agent on a ChatGPT plan that switches to DeepSeek by itself and sends client leads every 6 hours; in a live mid-task cut-off the backup answered about 8 seconds after the first failed call.",
    "status": "Live since November 27 · failover test passed, lead finder live since November 29, green CI",
    "detail": "A private, always-on AI agent for daily business work and finding clients. It runs Nod, the personal agent application from n8n Labs, installed from its official server bundle on an existing shared Linux server. Everyday chat signs in with ChatGPT, so it is billed to the existing plan instead of an API key ($0 API cost per chat, measured), and a DeepSeek model through OpenRouter is the automatic backup. In a live test a script cut only the agent's ChatGPT connection in the middle of a six-step task: the backup answered about 8 seconds after the first failed call, the task finished 6 of 6, and after the automatic restore the next message went back to ChatGPT. The whole test cost under one cent. Since November 29 a client lead finder runs inside the agent every 6 hours. It reads free forum and job feeds and searches LinkedIn and Facebook, read only, in the agent's own browser. A tested Python helper removes repeats and converts stated pay in any currency to US dollars against the owner's hourly floor (unit-tested), while the model judges client, fit and scam signs; up to 5 leads go to Telegram and Slack. Most social pages first failed because the browser had a 2 GB memory limit (measured peak 2,331 MiB); after a scripted raise to 4 GB the latest run completed 6 of 6 searches per site and delivered 5 leads at $0. The owner reaches the agent from a browser or a Telegram bot linked to the owner's account (text, photos, audio questions and reminders sent on time), and it reads Slack on request but posts only after an approval card. The deployment layer around the application is custom-built: a checksum-verifying installer, fixed container networks because the server's Docker address pools were exhausted, CPU limits that protect the other apps, an agent listening only on the server's internal interface behind Caddy and Cloudflare, nightly backups (14 kept) and a 5-minute external uptime check. The live web-server site matches the repository template's rendered output and the released lead finder files match the repository (SHA-256). CI passes 29 renderer tests, 272 lead finder tests and secret, address and static-analysis checks; a separate mutation check caught 187 of 187 broken versions. Not tested yet: a restore drill, a reply cut off mid-stream or an expired ChatGPT sign-in, pay conversion on a real post stating an amount, lead judging accuracy against a labelled sample, and a planted post with hidden instructions.",
    "stack": [
      "Nod (n8n Labs)",
      "Docker Compose",
      "Caddy / Cloudflare",
      "OpenRouter / DeepSeek",
      "Telegram / Slack"
    ],
    "visual": "network",
    "featured": true,
    "evidence": "Google Doc technical overview updated December 1, 2026; open gates stated above",
    "image": "/studio/personal-ai-agent-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of the Personal AI Agent: the live failover test timeline from the ChatGPT cut to the DeepSeek answer, with browser, Telegram and approval-gated Slack channels"
  },
  {
    "id": "client-call-recorder",
    "name": "Client Call Recorder",
    "category": "AI & Agents",
    "domain": "CLIENT CALL RECORDING & NOTES",
    "summary": "One click records both sides of a client call on the PC; in the first real client call my voice was 24 dB under the client, and the new balanced track brings the two voices 0.3 dB apart.",
    "status": "In use since December 1 · live Meet test passed, first real client call December 2, green CI",
    "detail": "My own Windows tool for recording client calls in Google Meet and WhatsApp Desktop. Start opens OBS Studio hidden with its own profile and records the full screen at 1080p with hardware encoding, my microphone and every active speaker on separate sound tracks; Stop ends the recording through OBS's password-protected local control channel, gives OBS back exactly as I left it, files the call in a dated folder and starts processing on the same computer. Every call gets a PASS / QUIET / FAIL check for each voice and the picture, a sound track named \"Both voices (balanced)\" that video players use by default, a who-said-what transcript from a local Whisper model, and a ready-to-paste summary request; audio and video never leave the PC. A 21-minute live Google Meet test passed all three checks with 19,219 of 19,223 frames written. The first real client call (47 minutes 42 seconds) showed my voice 24 dB under the client's: call apps boost the microphone before sending it, while OBS records the raw microphone, and the old check had passed it. The same night the check started measuring loudness against each track's own background noise and marking a quiet side, and the balanced track brought the two voices to -20.2 and -19.9 dB. The recording file is only replaced after the video and the three original sound tracks hash identical to the original (SHA-256); an unusual track layout is never rewritten, and four older recordings received fixed copies with their originals checksum-matched. A WhatsApp Desktop test first recorded a silent client side because WhatsApp plays straight to the physical speakers; the recorder now records every active speaker, skips pass-through sound enhancers and adds a speaker that turns on mid-call within about 4 seconds, and a routing test captures 2.5 of 2.5 seconds of a tone sent straight to a speaker. Tests: 12 analyzer unit tests in CI, 33 of 33 file-level checks, 12 scene checks and the OBS end-to-end, edge-case and routing tests on the PC; eight independent review rounds found and closed a crash in the real Stop button and two ways the balancing step could have lost a recording. Not tested yet: a live WhatsApp Desktop call after the speaker fix, the restore after a part-failed Windows file replace (inspected only, it cannot be forced on demand), real presses of the keyboard shortcuts, and computers with more than one monitor.",
    "stack": [
      "OBS Studio / obs-websocket",
      "Windows PowerShell 5.1",
      "ffmpeg / local Whisper",
      "Python / NumPy",
      "GitHub Actions"
    ],
    "visual": "pipeline",
    "featured": true,
    "evidence": "Google Doc technical overview December 2, 2026; open gates stated above",
    "image": "/studio/client-call-recorder-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of the Client Call Recorder: the check file of a real client call with a quiet microphone balanced, the four sound tracks of the recording, the speech levels before and after, and the four steps from Start to a local transcript"
  },
  {
    "id": "local-business-directory",
    "name": "Local Business Directory",
    "category": "Web & Commerce",
    "domain": "DIRECTORY PLATFORM, PAYMENTS & CRM",
    "summary": "A custom business directory for a US marketing company: public search, owner dashboards, yearly packages, a staff office and the client's CRM, working as one system.",
    "status": "Client project · live December 2026, 2,331 automated checks pass",
    "detail": "Client work from December 2026. A marketing company in the United States had a written specification and page designs but no software, and wanted a directory that earns from yearly listings and that its own team can run. I built it around their rules, prices and words, on their own server. Visitors search by everyday words, city, state or ZIP code. Customers claim member deals and write reviews. Business owners prove ownership, choose a yearly package and manage their own listing. Staff approve, edit and report from a private office, and change words, prices, menus, emails and pages without a developer. Every request is saved first, then a queue sends the emails, updates the CRM and tries again when another service is slow; one live price request finished all five of its jobs in 11.5 seconds. Packages run on Stripe, become active only after a signed confirmation and charge only the difference on an upgrade; payments are verified in Stripe's test mode so far. With 20,000 businesses loaded, showing a change fell from 18.8 seconds to between 1.0 and 1.5, and mixed public pages went from 277 to 2,357 a second on the same development PC. That compares two versions and is not a promise for a specific server. 1,165 server tests and 1,166 browser checks pass. In the wider Firefox and WebKit run 257 of 258 passed; the last one timed out under load and passed when repeated alone. All four roles were walked through on the live site with real inboxes. After launch I kept building from the client's notes. On December 23 uploaded pictures began to be sent in the size a screen needs: one 3.1 MB picture became 53 KB, and five home page uploads went from 7.0 to 0.4 MB. Backups run every night and a restore on the server passed all 15 checks. The client and their brand are not named.",
    "stack": [
      "Rust / Axum",
      "PostgreSQL",
      "TypeScript",
      "Stripe",
      "CRM API"
    ],
    "image": "/studio/local-business-directory-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of Local Business Directory showing search results, an owner dashboard and the delivery queue",
    "visual": "pipeline",
    "featured": true,
    "evidence": "Public technical overview for work from December 2 to 20, 2026, and the December 23 release; the client and their brand are not named"
  },
  {
    "id": "plumbing-website-previews",
    "name": "Plumbing Website Previews",
    "category": "Web & Commerce",
    "domain": "LOCAL BUSINESS WEBSITES",
    "summary": "A personal preview website for each plumbing business, built only from its public Google listing, with one-tap calling and a ready-written message.",
    "status": "Live since October 29 · rebuilt and verified December 4, 2026",
    "detail": "My own build for MehZ Solution. Many small plumbing businesses in Jamaica have only a Google Maps listing, so each preview shows the owner what their own website could look like before they decide anything. Every sentence comes from the public listing or is neutral advice, and the tests fail if a page promises a warranty, a price or a response time. A visitor can call in one tap, or answer four short questions and send a ready-written message by WhatsApp or text; the site itself sends and stores nothing. The first version came from a website template with promises no listing supports and stock photos. On December 4 it was rebuilt around facts only, private by default: no cookies, no tracking and no third-party requests until a visitor asks for the map. On a slowed-down phone in lab tests, a first visit dropped from 528 KB to 218 KB and the largest content from 3.8 to 2.3 seconds. Automated WCAG 2.2 AA checks find no serious or critical issue on any of the eight pages, and 32 unit, 5 build and 19 real-browser tests pass. Release files are checksum-matched on the server and through the public address, going back to the previous release took 7.6 seconds in a drill, and an uptime check runs every 3 hours. Every page says it is a preview and not the official website, offers removal and stays out of search engines. The businesses are not listed here.",
    "stack": [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Playwright / axe-core",
      "Docker / nginx"
    ],
    "image": "/studio/plumbing-website-previews-cover.webp",
    "imageKind": "illustration",
    "imageAlt": "Illustration of a plumbing website preview on a phone with its facts-only checks",
    "visual": "capture",
    "featured": false,
    "evidence": "Public repository and technical overview, December 4, 2026; test results and limits stated above"
  }
]);

export type StudioProject = z.infer<typeof projectSchema>;
const currentProjectUrls: Record<string, string> = {
  "mehz-solution": "https://mehzsolution.com/",
  "zahidul-portfolio": "https://zahidul-islam.com/",
  voicebridge: "https://voicebridge.zahidul-islam.com/",
  "mediconnect-v3": "https://mediconnect.zahidul-islam.com/",
  chronos: "https://chronos.zahidul-islam.com/",
  "healthcode-analysis": "https://healthcodeanalysis.zahidul-islam.com/",
  "everyday-dental-surgery": "https://dental.zahidul-islam.com/",
  "regenai-shopify": "https://regenai.zahidul-islam.com/",
  "groza-accessibility": "https://grozalearningcenter.com/",
};
export const projectResources = (id: string) => {
  const project = portfolioConfig.projects.find((p) => p.id === id) as
    Project | undefined;
  return {
    links:
      project?.githubLinks ??
      (project?.githubUrl
        ? [{ label: "Source code", url: project.githubUrl }]
        : []),
    liveUrl: currentProjectUrls[id] ?? project?.liveUrl,
  };
};

export const studioConfig = {
  contactChannels: [
    {
      id: "email",
      label: "Email",
      value: portfolioConfig.personal.email,
      href: portfolioConfig.socials.email,
      external: false,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "Connect professionally",
      href: portfolioConfig.socials.linkedin,
      external: true,
    },
    {
      id: "upwork",
      label: "Upwork",
      value: "View profile & hire",
      href: `${portfolioConfig.upworkProfileUrl}?mp_source=share`,
      external: true,
    },
    {
      id: "phone",
      label: "Phone",
      value: portfolioConfig.personal.phone,
      href: `tel:${portfolioConfig.personal.phone}`,
      external: false,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "Start a chat",
      href: `https://wa.me/${portfolioConfig.personal.whatsapp.replace(/\D/g, "")}`,
      external: true,
    },
    {
      id: "github",
      label: "GitHub",
      value: "Explore my code",
      href: portfolioConfig.socials.github,
      external: true,
    },
  ],
  socialProfiles: [
    { id: "youtube", label: "YouTube", handle: "@FromZahidsKnowledgeofficial", href: portfolioConfig.socials.youtube },
    { id: "facebook", label: "Facebook", handle: "/zahidulislam2222", href: portfolioConfig.socials.facebook },
    { id: "instagram", label: "Instagram", handle: "@zahidul_islam2222", href: portfolioConfig.socials.instagram },
    { id: "x", label: "X", handle: "@MdZahid67023693", href: portfolioConfig.socials.twitter },
    { id: "tiktok", label: "TikTok", handle: "@zahidul_islam2222", href: portfolioConfig.socials.tiktok },
    { id: "reddit", label: "Reddit", handle: "u/zahidulislam2222", href: portfolioConfig.socials.reddit },
    { id: "contra", label: "Contra", handle: "Services & case studies", href: portfolioConfig.socials.contra },
    { id: "n8n", label: "n8n Community", handle: "@zahidul_islam", href: portfolioConfig.socials.n8n },
  ] as const,
  reviews: portfolioConfig.testimonials.map((review) => ({
    ...review,
    excerpt:
      review.content
        .match(/[^.!?]+[.!?]+/g)
        ?.slice(0, 2)
        .join("")
        .trim() ?? review.content,
  })),
  reviewUrl: portfolioConfig.upworkProfileUrl,
  commitments: portfolioConfig.ethicalCommitment.items,
  projectHighlights: {
    "kindred-grove": "First film picture on a simulated slow phone cut from 32.4 to 4.4 seconds; 313 tests pass and every published file matches.",
    "business-connector": "Ask Claude, or speak a job note and get a quote or invoice draft; the owner approves every change and each is made once.",
    "local-business-directory": "One price request fully delivered in 11.5 seconds; with 20,000 businesses loaded, public pages went from 277 to 2,357 a second on one development PC.",
    "plumbing-website-previews": "Facts-only preview sites: no third-party requests on load, and a first visit cut from 528 KB to 218 KB.",
    "healthcode-analysis": "A site guide that refuses medical advice and always shows emergency numbers; 8 of 8 injection attempts handled.",
    "client-call-recorder": "One-click client call recorder with automatic checks, a balanced sound track (voices 24 dB apart to 0.3 dB in a real call) and local Whisper transcripts.",
    "personal-ai-agent": "Always-on agent on a ChatGPT plan with automatic DeepSeek backup (answered about 8 s after a live mid-task cut) and a lead finder sending client leads every 6 hours.",
    "groza-accessibility": "Paid WCAG 2.1 AA remediation: 100+ errors and 200+ contrast failures fixed with a PHP snippet and no theme edits.",
    "project-video-studio": "Script-to-video engine with layered composition, local human matting, checked captions/audio and safe shot reuse.",
    "mehz-solution": "My agency's live site on mehzsolution.com: service requests, client dashboard, owner admin and an AI assistant.",
    "zahidul-portfolio": "This site: prerendered case studies synced from source documents, with hash-checked releases.",
    "ftm-law-firm-booking": "192 of 196 pages scored 90+ on mobile in December lab runs; a paid booking makes the appointment, the CRM card and the Clio matter by itself.",
    "self-hosted-email-infrastructure": "Twelve authenticated mailboxes on two domains and a private hub with scheduling, folders and attachments; restore tested.",
    "playwright-cline-integration": "Human-approved Cline browser actions, restart verification and exact configuration recovery.",
    "synqharbor-ai": "Signed-in workspace with AI drafting and sandboxed coding; a client and a developer approve separately before a GitHub pull request opens.",
    "vericommerce-ai": "Answers only when every part of a question is supported (40 of 40 on a fresh agent-written set over generated products), with guarded Shopify publishing and a tested undo.",
    "praxisforge-ai": "Exact human approval before anything is sent: 90 of 90 adversarial runs passed, with Gmail, Drive and Telegram delivery to accounts I control.",
    "agentic-environment": "Custom Claude Code/Codex workflows, a lossless knowledge MCP and project-local handoffs with test/review/release gates.",
    "jwalker-knowledge-assistant": "Public source-linked answers from approved videos, with paid material excluded and scheduled knowledge refresh.",
    "ftm-sms-followup": "Form routing, complete booking confirmations and consent-aware follow-ups connected through n8n, Sheets and Twilio.",
    "ftm-seo-automation": "Validated AIOSEO updates through asynchronous jobs, with separate worker health and recovery checks.",
    "regenai-shopify": "An AI support assistant where one approval allows exactly one refund and one reply, beside a 3D Shopify storefront; 584 tests pass.",
    voicebridge:
      "A live Retell web call booked a visit and completed calendar and CRM jobs; 312 backend and 116 frontend tests pass.",
    "mediconnect-v3":
      "Deployed public website and CMS with every original article preserved; 676 unit and 77 browser tests passed.",
    equipcert:
      "Offline inspection evidence, team invitations, stored signing consent and an AI help assistant; 147 of 147 deployed files match.",
    fleetwright:
      "Approved MCP workflows, durable crawling, a local agent and a console AI assistant (16/16 held-out cases); 147 of 147 deployed files match.",
    "adrevora-ai":
      "Ad spend traced to collected cash: typed ledger, signed payment webhooks, a cited AI assistant (37/37) and 270 passing app tests.",
    "everyday-dental-surgery":
      "Bilingual clinic site plus a patient messaging service synced to HighLevel workflows in a sandbox location, with consent, opt-outs and a kill switch; 157 tests.",
    "yuktha-wellness":
      "Hybrid retrieval, reranking and grounding checks with an emergency gate before generation.",
    chronos:
      "A WooCommerce storefront with a spend-capped AI guide, Stripe test checkout, nightly off-server backups and a rebuild rehearsed in 8 min 40 s.",
    vitalprobe:
      "Healthcare test scenarios, regression comparisons and inspectable reports for REST and MCP assistants.",
    "ftm-social-media":
      "Client selection, revisions and internal approval connected to controlled campaign delivery.",
  } as Record<string, string>,
  // The one project order (owner-approved December 20, 2026): the home page, the Work page,
  // case-study navigation and the agency site's import all read it. Every project is listed once.
  spotlight: {
    order: [
      "mehz-solution",
      "zahidul-portfolio",
      "business-connector",
      "local-business-directory",
      "ftm-law-firm-booking",
      "personal-ai-agent",
      "ftm-sms-followup",
      "voicebridge",
      "yuktha-wellness",
      "mediconnect-v3",
      "jwalker-knowledge-assistant",
      "client-call-recorder",
      "ftm-social-media",
      "praxisforge-ai",
      "ftm-seo-automation",
      "synqharbor-ai",
      "wordpress-incident-response",
      "vericommerce-ai",
      "groza-accessibility",
      "fleetwright",
      "playwright-cline-integration",
      "agentic-environment",
      "adrevora-ai",
      "healthcode-analysis",
      "equipcert",
      "chronos",
      "regenai-shopify",
      "everyday-dental-surgery",
      "plumbing-website-previews",
      "project-video-studio",
      "rag-production-stack",
      "self-hosted-email-infrastructure",
      "secure-hybrid-ai-hub",
      "vitalprobe",
      "email-finder",
      "kindred-grove",
    ] as readonly string[],
    // Cards shown on the home page before the full project index.
    homeCards: 24,
    glow: ["mehz-solution", "zahidul-portfolio", "business-connector", "local-business-directory", "ftm-law-firm-booking", "ftm-sms-followup", "yuktha-wellness", "mediconnect-v3"] as readonly string[],
  },
  identity: portfolioConfig.personal,
  // Square crops of CV/profile/contra/assets/portrait.jpg (same photo as the favicon).
  portrait: { small: "/zahidul-portrait-192.webp", large: "/zahidul-portrait-384.webp" },
  agency: {
    label: "Founder & Lead Engineer of MehZ Solution",
    href: portfolioConfig.agency.website,
    profiles: [
      { id: "website", label: "Website", handle: "mehzsolution.com", href: portfolioConfig.agency.website },
      { id: "linkedin", label: "LinkedIn", handle: "MehZ Solution Page", href: portfolioConfig.agency.linkedin },
      { id: "youtube", label: "YouTube", handle: "@MehZSolution", href: portfolioConfig.agency.youtube },
      { id: "facebook", label: "Facebook", handle: "/mehzsolution", href: portfolioConfig.agency.facebook },
      { id: "instagram", label: "Instagram", handle: "@mehzsolution", href: portfolioConfig.agency.instagram },
      { id: "x", label: "X", handle: "@MehZSolution", href: portfolioConfig.agency.twitter },
      { id: "tiktok", label: "TikTok", handle: "@mehzsolution", href: portfolioConfig.agency.tiktok },
      { id: "upwork", label: "Upwork", handle: "Agency profile", href: portfolioConfig.agency.upwork },
    ],
  } as const,
  socials: portfolioConfig.socials,
  navigation: [
    { label: "Reviews", href: "#testimonials" },
    { label: "Work", href: "#projects" },
    { label: "Expertise", href: "#skills" },
    { label: "Approach", href: "#process" },
    { label: "About", href: "#about" },
  ],
  hero: {
    eyebrow: "ZAHIDUL ISLAM / INDEPENDENT ENGINEER",
    lines: ["AI systems.", "Useful software.", "Built together."],
    description:
      "I build AI assistants and automate business workflows: source-grounded answers, lead follow-up and content approvals. Your existing tools stay connected through APIs, n8n and custom Python services.",
    primary: "Discuss your project",
    secondary: "Explore my work",
    availability: "Open to projects",
    image: "/studio/engineering-core.webp",
    video: "/studio/engineering-core.mp4",
    artifactLabel: "THE ENGINEERING CORE",
    artifactCaption: "An exploration of connected intelligence",
    tags: ["AI SYSTEMS", "CLOUD ARCHITECTURE", "FULL STACK", "AUTOMATION"],
  },
  labels: {
    heroProof: "CLIENT FEEDBACK / UPWORK",
    reviewEyebrow: "01 / CLIENT REVIEWS",
    reviewTitle: "Good work.\nIn their words.",
    reviewIntro: "Feedback from AI, automation, CRM and WordPress engagements.",
    reviewProfile: "View my Upwork profile",
    reviewFull: "Read full review",
    reviewAuthor: "Upwork client",
    reviewAuthorDirect: "Direct client",
    reviewMore: "Read client reviews",
    buildLabel: "INSIDE THE BUILD",
    deliveryLabel: "DELIVERY STATUS",
    principlesLabel: "WHAT YOU CAN EXPECT",
    backgroundLabel: "MY BACKGROUND",
    backgroundTitle: "Patient care.\nSystems care.",
    backgroundText: "Physiotherapy technologist → software & AI engineer",
    imageUnavailable:
      "Image unavailable · project details are still available",
    skip: "Skip to content",
    menu: "Open navigation",
    closeMenu: "Close navigation",
    resume: "Résumé",
    talk: "Let’s talk",
    identityRole: "AI AUTOMATION ENGINEER",
    mainNavigation: "Main navigation",
    mobileNavigation: "Mobile navigation",
    home: "home",
    formFunction: "FORM / FUNCTION",
    intelligence: "INTELLIGENCE",
    connectedSystems: "CONNECTED SYSTEMS",
    scrollCue: "SCROLL TO EXPLORE",
    filterProjects: "Filter projects",
    projectsCount: "PROJECTS",
    processAria: "Engineering process",
    workflowAria: "Engineering workflow",
    workflowFile: "engineering.workflow",
    shortIllustration: "ILLUSTRATION",
    aboutCoordinate: "ENGINEER / BUILDER / EXPLORER",
    linkedin: "LinkedIn",
    github: "GitHub",
    workEyebrow: "02 / SELECTED WORK",
    workTitle: "The work behind\nthe interface.",
    workIntro:
      "Recent voice, browser and agentic engineering builds alongside paid AI and automation client work. Explore what I built, the evidence and the current delivery scope.",
    filters: [
      "All work",
      "Client work",
      "AI & Agents",
      "Cloud & Systems",
      "Web & Commerce",
    ],
    clientFilter: "Client work",
    clientLabel: "CLIENT",
    allProjects: "Explore the full project index",
    lessProjects: "Close project index",
    readProject: "Explore project",
    closeProject: "Close project",
    fullCaseStudy: "Open the full case study page",
    breadcrumbLabel: "Breadcrumb",
    breadcrumbHome: "Home",
    breadcrumbWork: "Work",
    workPageEyebrow: "SELECTED WORK / CASE STUDIES",
    workPageTitle: "Every project,\nwith its evidence.",
    workPageIntro:
      "Paid client work and my own builds. Each page covers the problem, what I built, the fixes that mattered, the verified result and the current scope.",
    previousProject: "Previous case study",
    nextProject: "Next case study",
    allWork: "All case studies",
    notFoundTitle: "This page doesn't exist.",
    notFoundBody: "The link may be old, or the project may have moved. Everything current is in the work index.",
    notFoundHome: "Go to the home page",
    projectScope: "THE ENGINEERING",
    sourceLabel: "GitHub",
    liveLabel: "Live website",
    referenceLabel: "Evidence reviewed",
    index: "PROJECT INDEX",
    expertiseEyebrow: "03 / HOW I CAN HELP",
    expertiseTitle: "AI that answers.\nAutomation that acts.",
    processEyebrow: "04 / HOW WE WORK TOGETHER",
    processTitle: "An idea is the start.\nEvidence is the finish.",
    processIntro:
      "A deliberate engineering loop: understand the problem, build the smallest useful system, and verify what actually works.",
    aboutEyebrow: "05 / THE PERSON BEHIND THE WORK",
    aboutTitle: "I started with people.\nThen built the systems.",
    aboutBody:
      "Before software, I worked as a physiotherapy technologist. That experience shapes how I approach engineering: understand the person using the system, the workflow around them and what happens when something goes wrong.",
    aboutSecond:
      "I build AI systems across the interface, backend and cloud. VoiceBridge, Fleetwright and RegenAI show my recent work; custom Claude Code/Codex workflows support the engineering process. Full-stack, cloud, WordPress and Shopify remain part of what I deliver, with clear acceptance checks and documentation.",
    contactEyebrow: "HAVE A PROBLEM WORTH SOLVING?",
    contactChannelsLabel: "Contact and professional profiles",
    socialEyebrow: "FOLLOW THE WORK",
    socialIntro: "Build videos, project walkthroughs and engineering notes.",
    socialLabel: "Social media profiles",
    agencyEyebrow: "MY AGENCY: MEHZ SOLUTION",
    agencyIntro: "We build and run the digital side of small businesses: websites, AI automation, chatbots and hosting.",
    agencyLabel: "MehZ Solution website and profiles",
    contactTitle: "Let’s build\nwhat’s next.",
    contactBody:
      "A new product, a complex integration, or an AI workflow that needs better engineering. Let’s talk.",
    contactAction: "Start a conversation",
    copy: "Copy email",
    copied: "Email copied",
    copyFailed: "Couldn’t copy. Select the email in the Email card.",
    footerNote: "Thoughtfully designed. Carefully engineered.",
    backTop: "Back to top",
    pause: "Pause motion",
    play: "Play motion",
    illustration: "WORKFLOW ILLUSTRATION",
    spotlightLabel: "SPOTLIGHT",
    imageLabels: {
      illustration: "ILLUSTRATION",
      reference: "TECHNICAL REFERENCE",
    },
    technologies: "BUILT WITH",
    allCount: "projects in the index",
    projectStatus: "CURRENT SCOPE",
    engagement: "WHO IT'S FOR",
    problemsFixed: "BEFORE → AFTER",
    problemsIntro: "Real problems from this build, what I changed and the verified result.",
    caseLabel: "CASE",
    problem: "Before",
    fix: "How I fixed it",
    result: "After",
  },
  expertise: [
    {
      icon: "brain",
      title: "Grounded AI assistants.",
      text: "Grounded retrieval, agent workflows, evaluation harnesses and the controls around generation.",
      tags: [
        "RAG & hybrid search",
        "MCP & agent tooling",
        "Evaluation & guardrails",
      ],
    },
    {
      icon: "layers",
      title: "Business workflow automation.",
      text: "n8n integrations, browser workflows, lead follow-up and content approvals. Durable jobs and explicit failure states keep the operational work inspectable.",
      tags: ["n8n & webhooks", "Twilio & form integrations", "Human approval workflows"],
    },
    {
      icon: "network",
      title: "Agentic software engineering.",
      text: "Claude Code and Codex workflows with custom MCP, searchable project context, reusable skills and review gates. Full-stack, cloud and commerce engineering connect the system from interface to deployment.",
      tags: [
        "Claude Code & Codex",
        "Custom MCP & project knowledge",
        "Full-stack, cloud & commerce",
      ],
    },
  ],
  process: [
    {
      title: "Understand",
      subtitle: "Start with the real problem.",
      description:
        "Map the user journey, inspect the existing system and separate assumptions from evidence. Define what success must look like before writing the solution.",
      lines: ["context.read()", "constraints.define()", "acceptance.write()"],
      output: "A clear problem. Observable criteria.",
    },
    {
      title: "Build",
      subtitle: "Give every layer a purpose.",
      description:
        "Keep configuration, content and control flow separate. Build a small working path, then extend it with explicit boundaries and useful failure states.",
      lines: [
        "architecture.outline()",
        "configuration.validate()",
        "implementation.iterate()",
      ],
      output: "A working system you can inspect.",
    },
    {
      title: "Verify",
      subtitle: "Exercise the actual behavior.",
      description:
        "Run the checks, use the real interface and test failure paths. Keep measured outcomes separate from architectural goals and unverified assumptions.",
      lines: ["tests.run()", "behavior.exercise()", "evidence.review()"],
      output: "Evidence with its limits made clear.",
    },
    {
      title: "Deliver",
      subtitle: "Make the next change easier.",
      description:
        "Document the decisions, preserve recovery paths and verify an authorized release. Hand over a system that another engineer can understand and continue.",
      lines: ["decisions.record()", "release.verify()", "handoff.prepare()"],
      output: "A maintainable handoff.",
    },
  ],
  visual: {
    network: {
      title: "Grounded by design",
      center: "RETRIEVAL",
      nodes: ["Question", "Context", "Evidence", "Response"],
      footer: "RETRIEVE → RERANK → GROUND",
    },
    terminal: {
      title: "vitalprobe / evidence",
      lines: [
        "load test scenarios",
        "exercise target behavior",
        "evaluate observed responses",
        "compare with baseline",
      ],
      footer: "TEST DATA. INSPECTABLE RESULTS.",
    },
    pipeline: {
      title: "From brief to approval",
      stages: ["Approved media", "Generate", "Client review", "Deliver"],
      footer: "HUMANS OWN THE FINAL DECISION.",
    },
  },
  motion: {
    pointerTravel: 12,
    rotateDegrees: 2,
    revealDuration: 0.6,
    revealDistance: 24,
  },
  marquee: {
    label: "Client companies and engineering expertise",
    eyebrow: "CLIENTS I'VE WORKED WITH / WHAT I BUILD",
    clients: [
      "FTM",
      "Yuktha Wellness",
      "JWALKER Marketing",
      "Webways",
      "AbcKer Technology",
      "RGP",
    ],
    pause: "Pause motion",
    resume: "Resume motion",
    durationSeconds: 42,
  },
} as const;

const orderRank = new Map(studioConfig.spotlight.order.map((id, index) => [id, index]));
/** Every project in the one published order; anything unlisted goes last, in config order. */
export const orderedProjects: StudioProject[] = [...studioProjects].sort(
  (a, b) => (orderRank.get(a.id) ?? orderRank.size) - (orderRank.get(b.id) ?? orderRank.size),
);
