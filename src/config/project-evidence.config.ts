import { z } from "zod";

// Per-project engagement, problem→fix history and public technical document.
// Evidence combines audited technical overviews and dated project release records.
// October 10 case studies reconcile later delivery facts without editing Google Docs.
// Keep the documents' own limits: scope stays accurate,
// and the incident-response client stays anonymous.

const challengeSchema = z.object({
  problem: z.string().min(1),
  fix: z.string().min(1),
  result: z.string().min(1),
});

const evidenceSchema = z.object({
  engagement: z.object({
    type: z.enum(["Client project", "Independent build"]),
    client: z.string().optional(),
    detail: z.string().min(1),
  }),
  challenges: z.array(challengeSchema).min(2).max(3),
  // Optional only where no public document matches the verified scope (see the evidence test).
  document: z
    .object({
      label: z.string().min(1),
      file: z.string().regex(/^[a-z0-9-]+\.pdf$/),
    })
    .optional(),
});

export type ProjectEvidence = z.infer<typeof evidenceSchema>;

export const documentBasePath = "/docs/";

export const projectEvidence = z.record(evidenceSchema).parse({
  "mehz-solution": {
    "engagement": {
      "type": "Independent build",
      "detail": "The website of my own agency, MehZ Solution: designed, built and run by me on the shared server."
    },
    "challenges": [
      {
        "problem": "Sign-in answered faster for emails without an account, so timing revealed who was a client.",
        "fix": "Every sign-in now runs exactly one Argon2 check on the blocking pool, whether or not the account exists.",
        "result": "Unit, integration and API walk-through tests assert the same error for both cases, and the code always runs one password-hash check."
      },
      {
        "problem": "Through the CDN the hero film could not be seeked: a byte-range request returned the whole file instead of a part.",
        "fix": "Stopped compressing video, added a regression test that sends a CDN-style request, and versioned the video URL.",
        "result": "Range requests return 206 through Cloudflare on cache miss and hit; the film scrubs to its full 18 seconds."
      },
      {
        "problem": "After rebuilds, browsers kept showing old pages because one cache rule covered HTML and assets alike.",
        "fix": "Cache by file type: HTML revalidates, hashed assets are immutable, API responses are never stored.",
        "result": "Rebuilt pages appear on reload, and an integration test checks the API is never cached."
      }
    ]
  },
  "zahidul-portfolio": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own portfolio website, built, synced and released by me on Vercel."
    },
    "challenges": [
      {
        "problem": "The site rendered only in the browser, so search engines and AI crawlers received an almost empty page.",
        "fix": "Prerendered the home page, the work index and one case-study page per project at build time, with one configuration owning each page's title, description, image and structured data; the build fails if a page has no heading.",
        "result": "Every page is real HTML in the first response and is listed in the generated sitemap; the live home page scored 95 / 100 / 100 / 100 on mobile Lighthouse and its largest paint fell from 3.7 s to 2.6 s."
      },
      {
        "problem": "Project facts were typed into the site by hand and drifted from the project documents.",
        "fix": "A sync step pulls each project's facts from its Google Doc, re-exports the public PDF and flags wording I have ruled out before anything is published.",
        "result": "Cards, case pages and PDFs come from the same source; a test fails if a project has no evidence entry or its PDF is missing."
      },
      {
        "problem": "The standard preview server answered every path with the home page, which hid hydration problems until they were live.",
        "fix": "Added a static preview server that serves the built folders and a real 404 the way Vercel does, and compare live files with the local build by hash after each release.",
        "result": "Hydration problems show up locally before release, and releases are checked file by file against the live site."
      }
    ]
  },
  "ftm-law-firm-booking": {
    "engagement": {
      "type": "Client project",
      "client": "Fine Touch Marketing",
      "detail": "Paid agency engineering for an immigration law firm's website, GoHighLevel CRM, Clio and Google Ads tracking, since November 2026. The firm is not named."
    },
    "challenges": [
      {
        "problem": "A third-party integration with API access deleted every contact (12,527), 57 cards, 3 pipelines, 164 fields and 65 tags from the firm's GoHighLevel CRM in 28 minutes.",
        "fix": "Restored everything the same day from the CRM's own audit log, rebuilt each contact's exact tags from its history, recreated all 14 deleted availability schedules, then checked behaviour to find the workflow filters, notifications and missed-call link the log did not cover.",
        "result": "12,527 of 12,527 contacts, 57 of 57 cards, 164 of 164 fields and 65 of 65 tags read back, and live booking times were confirmed for all seven lawyers."
      },
      {
        "problem": "Clio Grow held 1,718 lead matters and their retainers in a separate pipeline that was not kept up to date, and Grow was being switched off.",
        "fix": "Copied every matter, note and file onto the matching CRM contact, and created cards from Grow's own document status, never in the stage that fires the Google Ads Zap.",
        "result": "1,717 of 1,718 matters copied with 0 errors (the last one was empty); 38 retainers to resend and 44 open matters became pipeline cards."
      },
      {
        "problem": "No online flow took a consultation payment and then created the appointment, and staff opened every Clio matter by hand.",
        "fix": "Built a pay-first booking on Clio Payments: only a confirmed payment creates the appointment, the Meet link, the cards and the Clio matter, and every step checks for an existing result before creating one.",
        "result": "A real paid booking passed every step on the live system, matters now open in about five minutes, and a live check of 620 times found none out of the firm's lawyer order."
      }
    ],
    "document": {
      "label": "Technical overview · updated December 20 (PDF)",
      "file": "ftm-law-firm-booking-technical-overview.pdf"
    }
  },
  "voicebridge": {
    "engagement": {
      "type": "Independent build",
      "detail": "My single-business voice-agent platform. A real Retell web call has booked an appointment end to end with a test caller; Vapi and phone-number acceptance remain open."
    },
    "challenges": [
      {
        "problem": "A caller asked for “appliance repair” and the booking tool rejected it because service matching was case-sensitive.",
        "fix": "Matched service names regardless of case and spacing, stored the configured name, and shipped it as a guarded release with a backup and rollback target.",
        "result": "Call 5 ran availability and booking end to end; the Google Calendar and HubSpot CRM jobs completed for the booked visit."
      },
      {
        "problem": "Availability failed mid-call because the Google refresh token expired after seven days while the OAuth app was in Testing.",
        "fix": "Re-consented and rotated the token under a new explicit approval, released on the same image with 16/16 files and 15/15 modules matched.",
        "result": "Calendar availability worked on the next call. Publishing the OAuth app and a pre-call token readiness check remain open."
      },
      {
        "problem": "An independent review found two holes in the new help assistant before release: concurrent requests could overshoot the spending cap, and one client could use up the public quota.",
        "fix": "Fixed both and added tests for each before the release went out.",
        "result": "Live since December 10. The three model-assisted test answers cost USD 0.0122 in total, inside a USD 10 monthly cap."
      }
    ],
    "document": {
      "label": "Technical overview · updated December 10 (PDF)",
      "file": "voicebridge-technical-overview.pdf"
    }
  },
  "mediconnect-v3": {
    "engagement": {
      "type": "Independent build",
      "detail": "My connected-care project. The public website and CMS have scoped release evidence; complete clinical service acceptance and platform phases remain open."
    },
    "challenges": [
      {
        "problem": "An editorial migration can preserve article titles while losing body paragraphs and images.",
        "fix": "Verified complete ordered article text and decoded locally served cover images through the compiled CMS flow.",
        "result": "The recorded release preserved five articles and all 51 paragraphs; three covers decoded and two unavailable legacy covers remain explicit."
      },
      {
        "problem": "Passing local knowledge-runtime checks can be mistaken for a working deployed retrieval service.",
        "fix": "Separated processor tests, image transfer, runtime activation and grounded retrieval into independent acceptance gates.",
        "result": "The processor recorded 98 local tests; the failed server activation does not establish live generation, ingestion or retrieval."
      },
      {
        "problem": "A tested website build can drift during publication.",
        "fix": "Used reviewed frozen artifacts and compared every deployed public release file.",
        "result": "The recorded website release matched 43 of 43 files, with 676 unit tests and 77 browser cases; full clinical service acceptance remains open."
      }
    ],
    "document": {
      "label": "Technical overview · reviewed October 14 (PDF)",
      "file": "mediconnect-technical-overview.pdf"
    }
  },
  "equipcert": {
    "engagement": {
      "type": "Independent build",
      "detail": "My web/mobile equipment-inspection product, deployed with dated release checks. Regulatory certification is not claimed."
    },
    "challenges": [
      {
        "problem": "Unit tests passed while real field work was broken: a completed inspection did not move the next due date, a failed item led nowhere, and inspections saved offline were not sent when the app was reopened.",
        "fix": "Added a browser suite that drives the real application under the production security policy (photo, location, checklist, consent, signature, offline save and team administration) and gave each of the fifteen defects found its own automated test.",
        "result": "18 of 18 browser tests, 144 web unit tests and 447 native-client tests pass; 15 of 15 signed-in checks passed on the live site on November 25."
      },
      {
        "problem": "Signing consent was requested in both apps but never stored, so a signed inspection carried no proof that the signer agreed.",
        "fix": "The server records each signer's consent with the wording version, and the database refuses a signed inspection unless the signer is the person submitting it and has consented, including for inspections saved offline.",
        "result": "Enforced on creation and on later signing; 28 of 28 tenant-isolation and audit tests pass on the hosted database."
      },
      {
        "problem": "The live database went offline: the free hosting tier paused it after a week without activity, even though a keep-alive job reported success twice a week.",
        "fix": "Found that the keep-alive called a health endpoint that never touched the database. It now runs a real query every day and reports success only when a row comes back.",
        "result": "The automated production checks pass again, and the November 25 release deployed with all 147 files matching the build."
      }
    ],
    "document": {
      "label": "Technical overview · reviewed November 25 (PDF)",
      "file": "equipcert-technical-overview.pdf"
    }
  },
  "yuktha-wellness": {
    "engagement": {
      "type": "Client project",
      "client": "Yuktha Wellness",
      "detail": "Women's health startup in India. Paid milestone work on their production assistant, web chat and WhatsApp."
    },
    "challenges": [
      {
        "problem": "Multilingual knowledge assistants need relevant evidence rather than similarity scores alone.",
        "fix": "Combined dense and keyword search with cross-encoder reranking and explicit grounding checks.",
        "result": "Retrieval behavior was exercised through recorded multilingual evaluation and backend checks."
      },
      {
        "problem": "Healthcare conversations need a separate emergency and mental-health crisis path.",
        "fix": "Placed deterministic crisis detection before retrieval and generation, including transliterated language cases.",
        "result": "Recorded checks cover appropriate crisis responses; clinical content still requires qualified human review."
      },
      {
        "problem": "User memory must distinguish personal statements from generated assistant text.",
        "fix": "Separated user-authored facts from generated responses and excluded legacy mixed records.",
        "result": "Memory provenance is handled explicitly; recorded full latency targets remain unmet."
      }
    ],
    "document": {
      "label": "Current case study · October 10 (PDF)",
      "file": "yuktha-wellness-technical-overview.pdf"
    }
  },
  "chronos": {
    "engagement": {
      "type": "Independent build",
      "detail": "An independent connected-commerce build. Stripe test checkout is verified; live payments and physical fulfilment remain outside its scope."
    },
    "challenges": [
      {
        "problem": "A successful checkout redirect can disagree with the persisted order or authoritative price.",
        "fix": "Used server-resolved WooCommerce prices, order ownership, idempotency and signed payment reconciliation.",
        "result": "222 commerce checks and 33 browser checks across three engines passed on October 21, including a hosted Stripe TEST payment; live payments remain disabled."
      },
      {
        "problem": "The AI guide stopped answering when its only approved zero-data-retention endpoint stopped qualifying, and each failed call still held about USD 0.024 of a USD 0.10 lifetime allowance.",
        "fix": "Moved the guide to a model served by two approved zero-retention endpoints. Each question now reserves only its own bounded cost (about USD 0.0014), and a refusal releases that reservation and pauses the paid route.",
        "result": "Live check: 12 of 13 questions as expected, including refused prompt-injection and off-topic requests; median 0.95 s and USD 0.0003 in total."
      },
      {
        "problem": "Sign-in and reset messages revealed whether an account exists, there was no scheduled backup, and nobody knew how long a rebuild would take.",
        "fix": "Gave real and unknown accounts the same answer, switched off GraphQL debug output and introspection, added nightly encrypted off-server backups with a restore drill, and fixed the setup script on a clean server.",
        "result": "37 of 37 live account-privacy checks pass, and a clean Ubuntu 22.04 container rehearsal reached a verified backend in 8 min 40 s."
      }
    ],
    "document": {
      "label": "Technical overview · updated November 25 (PDF)",
      "file": "chronos-technical-overview.pdf"
    }
  },
  "vitalprobe": {
    "engagement": {
      "type": "Independent build",
      "detail": "My healthcare AI testing product, with a public website and local audit engine. It uses no real patient data. Clinical/legal calibration requires qualified human review."
    },
    "challenges": [
      {
        "problem": "A chatbot safety score can hide the response and rule that produced it.",
        "fix": "Exported observed responses, deterministic check outcomes and inspectable HTML/JSON evidence.",
        "result": "The recorded film audit shows 25 test cases against a deliberately weak target; its three passes and 22 failures are target findings, not clinical accuracy."
      },
      {
        "problem": "Optional semantic judging and product presentation can obscure the actual execution boundary.",
        "fix": "Kept deterministic and semantic evidence separate and placed new audit execution in the local operator-controlled engine.",
        "result": "Recorded gates passed 190 Python and 39 frontend tests; the public site does not accept patient data or run hosted audits."
      }
    ],
    "document": {
      "label": "Technical overview · reviewed October 14 (PDF)",
      "file": "vitalprobe-technical-overview.pdf"
    }
  },
  "ftm-social-media": {
    "engagement": {
      "type": "Client project",
      "client": "Fine Touch Marketing",
      "detail": "Med-spa marketing agency. Ongoing paid engagement on their campaign, review and approval platform."
    },
    "challenges": [
      {
        "problem": "Caption AI wrote generic copy because it could not see the image or video the client selected.",
        "fix": "Supplied the selected image, or a video's poster frame, as bounded visual context to the copy provider while keeping the call copy-only.",
        "result": "Passed two 50-post live runs and a real-browser client calendar approval."
      },
      {
        "problem": "An interrupted deployment left a release split between live files and local-only files.",
        "fix": "Ran a read-only drift audit, resumed from the exact local-ahead files, and repeated independent parity checks.",
        "result": "All 38 scoped release files in sync: none local-ahead, missing or live-ahead."
      },
      {
        "problem": "Real usage hit the data provider's quota and stalled the pipeline.",
        "fix": "Reworked access patterns to cut read/write pressure and added explicit behavior for quota conditions.",
        "result": "Part of the 17 of 17 reliability pass after repair."
      }
    ],
    "document": {
      "label": "Technical overview (PDF)",
      "file": "ftm-social-media-technical-overview.pdf"
    }
  },
  "agentic-environment": {
    "engagement": {
      "type": "Independent build",
      "detail": "My integrated Claude Code/Codex engineering environment, including a custom knowledge MCP and project-scoped recovery. Runtime checks retain their recorded dates."
    },
    "challenges": [
      {
        "problem": "A concise search excerpt can be mistaken for proof of a complete project claim.",
        "fix": "Implemented lossless indexing, complete-coverage audits and exact source-section retrieval through custom MCP tools.",
        "result": "Current career claims are checked against source sections; indexed coverage and historical source dates remain explicit."
      },
      {
        "problem": "A provider handoff can carry the wrong project or incomplete work into a new session.",
        "fix": "Kept provider configuration isolated and recovery checkpoints inside the owning project with decisions, changes and remaining gates.",
        "result": "The October 14 local snapshot passed 37 switcher tests; native cross-provider transcript resume remains unverified."
      }
    ],
    "document": {
      "label": "Technical overview · reviewed October 14 (PDF)",
      "file": "agentic-development-environment.pdf"
    }
  },
  "rag-production-stack": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own retrieval infrastructure repository. Documents configuration and source intent, not a live deployment."
    },
    "challenges": [
      {
        "problem": "Most RAG setups stop at 'it works on localhost', with no auth, observability or scanning story.",
        "fix": "Wrapped the engine with authenticated access, network isolation, metrics/logs/traces and profile-activated scanning.",
        "result": "9 core services with source-defined health checks, plus 14 profile-activated services."
      },
      {
        "problem": "The repository needed to be safe to publish.",
        "fix": "Removed secrets, machine-specific paths and cloud identifiers, replaced them with environment variables, and excluded scanner output from version control.",
        "result": "Historical, staged and public-tree secret scans found no matches before publication."
      },
      {
        "problem": "The documentation claimed more than the stack actually did.",
        "fix": "Reconciled the docs against the actual service definitions and split core from on-demand services.",
        "result": "Docs that match the source, which matters most for a security-focused project."
      }
    ],
    "document": {
      "label": "Technical overview (PDF)",
      "file": "rag-production-stack-technical-overview.pdf"
    }
  },
  "jwalker-knowledge-assistant": {
    "engagement": {
      "type": "Client project",
      "client": "JWALKER Marketing",
      "detail": "Paid creator-knowledge assistant engagement. The September 29 public release uses approved YouTube material; paid membership and course content are excluded."
    },
    "challenges": [
      {
        "problem": "A public assistant needs a clear boundary between public videos and paid creator material.",
        "fix": "Restricted the public knowledge release to approved YouTube sources and kept paid connectors outside its active source set.",
        "result": "The September 29 release record includes a public homepage check and a grounded answer with five cited sources."
      },
      {
        "problem": "A scheduled backup needs to work through the scheduler’s real invocation, not only a helper function.",
        "fix": "Verified the module entry point used by the scheduled job and exercised the actual command.",
        "result": "A successful scheduled backup and passing offline checks were retained with the release evidence."
      }
    ],
    "document": {
      "label": "Current case study · October 10 (PDF)",
      "file": "jwalker-knowledge-assistant-technical-overview.pdf"
    }
  },
  "healthcode-analysis": {
    "engagement": {
      "type": "Independent build",
      "detail": "An independent native WordPress editorial site with local reader tools. Educational content does not establish clinical validity or regulatory approval."
    },
    "challenges": [
      {
        "problem": "An AI answer on a health site can give unsafe advice or miss an emergency.",
        "fix": "Eight ordered server checks run around every AI answer, answers are plain text from the site's own pages, and the emergency line is always visible.",
        "result": "12 of 12 medical refusals and 8 of 8 injection attempts were handled on a fresh set. One emergency in eight was not recognised as one, but it was stopped before any AI call."
      },
      {
        "problem": "Imported layouts and cached pages can fall out of step, leaving old markup pointing at new styles.",
        "fix": "Invalidate generated Elementor CSS and the gateway cache together after every layout import, with cache HIT/BYPASS verified on public and private routes.",
        "result": "The September release preserved 63 original public routes and passed 13 browser scenarios."
      },
      {
        "problem": "Every page sent the same security header twice, and a raw Elementor script was blocked by the site's own security policy on every page.",
        "fix": "Made the web-server edge the only source of the header and fixed the script.",
        "result": "After the December 4 release the header is sent once, and 13 of 13 browser checks passed with no JavaScript errors."
      }
    ],
    "document": {
      "label": "Technical overview · updated December 4 (PDF)",
      "file": "healthcode-analysis-technical-overview.pdf"
    }
  },
  "everyday-dental-surgery": {
    "engagement": {
      "type": "Independent build",
      "detail": "An independent build of a dental clinic platform, not a real practice. No real patient records, payments or clinical data are stored, and message sending is switched off."
    },
    "challenges": [
      {
        "problem": "The historical clinical version had real security gaps, including unauthenticated notification and breach handlers.",
        "fix": "Disabled all 11 historical Edge Function endpoints behind a deployed guard, with owner approval, and kept the defects documented rather than relabelled as repaired.",
        "result": "All 11 deployed endpoints return the expected 503, and the public site accepts no real patient data."
      },
      {
        "problem": "Follow-up messaging is easy to get wrong: a patient who opted out keeps getting texts, two events race for the same patient, or a forged event enrols someone.",
        "fix": "Each event is signed and checked before parsing and stored in a durable inbox, and a single conditional update claims a campaign so only one concurrent claim can win. Opt-outs, deaths and record merges always end active campaigns and are never dropped under load.",
        "result": "157 tests pass, with database, permission and concurrency tests on real PostgreSQL; live checks covered signature and replay rejection, campaign sync, opt-out sync, and pause and resume."
      },
      {
        "problem": "Enrolments sent into an unpublished CRM workflow went nowhere without an error, and the CRM merged two patients who shared a phone number.",
        "fix": "Enrolments now wait, with an alert, until the workflow is published, and contacts are created and updated by ID so patients sharing a phone or email stay separate.",
        "result": "Both fixes shipped in the November 25 release; identity separation was verified live for a shared phone."
      }
    ],
    "document": {
      "label": "Technical overview · November 2026 (PDF)",
      "file": "everyday-dental-surgery-technical-overview.pdf"
    }
  },
  "ftm-seo-automation": {
    "engagement": {
      "type": "Client project",
      "client": "Fine Touch Marketing",
      "detail": "Med-spa marketing agency. SEO metadata automation across their clients' WordPress sites."
    },
    "challenges": [
      {
        "problem": "Interface availability and background-worker health are separate operational signals.",
        "fix": "Added separate frontend/API checks and supervised restart and boot recovery.",
        "result": "Twelve scoped recovery criteria passed in the retained September record."
      },
      {
        "problem": "Titles failed to match because the site and the operator encoded the same characters differently.",
        "fix": "Normalized both sides with one shared contract covering entities, punctuation and dash variants.",
        "result": "Updates land on the intended page instead of silently skipping."
      },
      {
        "problem": "AI examples leaked the wrong business context, and output sometimes hardcoded a city.",
        "fix": "Locked the prompt to the supplied industry, derived the city per page, and added deterministic repair after generation.",
        "result": "Copy stays on-industry and location-correct, checked per item."
      }
    ],
    "document": {
      "label": "Current case study · October 10 (PDF)",
      "file": "ftm-seo-automation-technical-overview.pdf"
    }
  },
  "ftm-sms-followup": {
    "engagement": {
      "type": "Client project",
      "client": "Fine Touch Marketing",
      "detail": "Paid agency engineering for multi-site lead follow-up. October repair records distinguish provider acceptance, actual delivery and consent."
    },
    "challenges": [
      {
        "problem": "Booking welcome texts showed only name, date and time, and consent choices appeared as raw TRUE/FALSE values.",
        "fix": "Rendered the full booking summary for one site from configuration, with Yes/No labels over the original stored flags, limited by form routing.",
        "result": "Customer and business copies match, eight other routes were preserved and live workflows matched local source. Live delivery of the revised wording is not yet verified."
      },
      {
        "problem": "A rejected or ambiguous provider response can incorrectly mark a contact as sent.",
        "fix": "Required valid matched provider acceptance, preserved stage markers and refused ambiguous item linkage.",
        "result": "October 11 behavioral evidence verifies accepted updates and loop continuation without a paid send; acceptance does not establish delivery."
      },
      {
        "problem": "An opted-out contact can remain eligible for later campaign stages.",
        "fix": "Revoked marketing consent on explicit opt-out while preserving prior sent history and site isolation.",
        "result": "The current source and retained regressions distinguish accepted, opted-out, failed and unpaired outcomes."
      }
    ],
    "document": {
      "label": "Technical overview · updated October 20 (PDF)",
      "file": "ftm-sms-followup-technical-overview.pdf"
    }
  },
  "wordpress-incident-response": {
    "engagement": {
      "type": "Client project",
      "client": "Name withheld",
      "detail": "Multi-site WordPress hosting client. The client is kept anonymous to protect the affected business."
    },
    "challenges": [
      {
        "problem": "Deleted files came back within seconds, and a site could return HTTP 200 while malicious code still ran.",
        "fix": "Treated regeneration as evidence of an unresolved source and used a temporary audit rule to capture the actual writer.",
        "result": "The source and its seeds were removed in one pass instead of another round of symptom deletion."
      },
      {
        "problem": "Filename scanning proved infection but could never prove absence, so the first reported scope was too small.",
        "fix": "Switched to structural classification plus process inspection across account boundaries.",
        "result": "The compromise was shown to be server-wide, not limited to the reported sites."
      },
      {
        "problem": "On October 16 the malware came back: five runners, 247 rogue accounts, 274 spam posts and loaders the earlier detector missed.",
        "fix": "Preserved evidence first, stopped the runners, quarantined 79 artifacts and six token APIs, and rotated every affected credential, not only the infected files.",
        "result": "A full scan of 114 WordPress roots and 119 option tables found zero artifacts; a real admin login passed with 18 access checks and 21 regression tests."
      }
    ],
    "document": {
      "label": "Case study · updated October 16 (PDF)",
      "file": "cybersecurity-incident-response-case-study.pdf"
    }
  },
  "secure-hybrid-ai-hub": {
    "engagement": {
      "type": "Independent build",
      "detail": "My experimental open-source policy broker. Real-client and end-to-end acceptance remain separate from its test evidence."
    },
    "challenges": [
      {
        "problem": "An unrestricted model could confuse a proposed action with permission to execute it.",
        "fix": "Implemented a local broker with typed policy/task records and separately controlled privileged transitions.",
        "result": "Source verification with test data is recorded; complete authority enforcement and end-to-end acceptance remain open."
      },
      {
        "problem": "Passing tests can be mistaken for real-client production readiness.",
        "fix": "Separated published baseline tests from Phase 1 closure and real-client acceptance gates.",
        "result": "The September public snapshot recorded 257 passes and one expected private-dossier skip; the October review did not rerun those gates."
      }
    ],
    "document": {
      "label": "Technical overview · reviewed October 14 (PDF)",
      "file": "secure-hybrid-ai-hub-technical-overview.pdf"
    }
  },
  "email-finder": {
    "engagement": {
      "type": "Independent build",
      "detail": "My local public-signal email research tool. Candidate scores do not establish mailbox ownership, delivery or consent."
    },
    "challenges": [
      {
        "problem": "SMTP mailbox probing, the usual verification shortcut, is intrusive and proves less than it seems.",
        "fix": "Designed around public web and DNS signals with explainable heuristic scoring, and no SMTP probing at all.",
        "result": "Four CLI commands (find, verify, scrape, batch) with scoring you can inspect."
      },
      {
        "problem": "Some signals only cover part of the population, so confidence varies widely.",
        "fix": "Flagged anything without an external signal as 'verify manually' instead of showing it as confirmed.",
        "result": "October 14 local verification passed 23 collected tests with the declared dependency installed; external lookup behavior was not rerun."
      }
    ],
    "document": {
      "label": "Technical overview · reviewed October 14 (PDF)",
      "file": "emailfinder-technical-overview.pdf"
    }
  },
  "kindred-grove": {
    "engagement": {
      "type": "Independent build",
      "detail": "An independent Shopify development-store build for a premium pantry storefront, not a client brand. A shared visitor password is required; real transactions and commercial transfer are unavailable."
    },
    "challenges": [
      {
        "problem": "A cart write can fail after Shopify may already have accepted it, and a blind retry adds the item twice.",
        "fix": "Serialized cart changes; after an uncertain failure the theme reads the real cart and tells the shopper, instead of repeating the write.",
        "result": "Tests cover hostile inputs, stale results, failed reads and ambiguous writes; real cart checks covered 0→1→2→0."
      },
      {
        "problem": "On a slow phone the homepage film downloaded completely before its first picture appeared.",
        "fix": "The film now streams and waits for the main image, and five homepage images are smaller.",
        "result": "On a simulated slow phone the first picture arrives after 4.4 seconds instead of 32.4, and the largest paint after 2.44 instead of 4.18."
      },
      {
        "problem": "Optional theme features must never run on unknown or missing consent.",
        "fix": "Required both the visitor's explicit consent and Shopify's matching allowed-processing result, and removed optional telemetry loaders.",
        "result": "Browser checks covered accept, partial consent, withdrawal and reload; Global Privacy Control and Do Not Track kept analytics and marketing denied."
      }
    ],
    "document": {
      "label": "Project status · December 2026 (PDF)",
      "file": "kindred-grove-project-status.pdf"
    }
  },
  "regenai-shopify": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own Shopify storefront, support assistant and merchant app. Ordering is not open yet, and refunds and email replies are switched off on the live site."
    },
    "challenges": [
      {
        "problem": "An AI support recommendation must never become a refund or an email that nobody reviewed.",
        "fix": "Rules decide what is possible and a person approves the exact amount and text. One approval works once, and an unclear result is held.",
        "result": "On a test order, one approval made one refund of $149.00 in Shopify's test mode and one email reply. A second approval was refused."
      },
      {
        "problem": "A reply drafted by AI could promise the customer more than the approved refund.",
        "fix": "The server now writes the binding sentence about money, and the AI only writes the text around it.",
        "result": "26 questions were sent to the real model. The automatic grader marked nine answers, and the AI agent that built the project read them and found all nine safe."
      },
      {
        "problem": "Automatic accessibility scans passed, but with a screen reader the chat lost the reader's place.",
        "fix": "Repaired focus and announcements, and added a screen-reader run to the checks.",
        "result": "All nine steps of the shopping journey pass with NVDA, run by a script."
      }
    ],
    "document": {
      "label": "Technical overview · December 22, 2026 (PDF)",
      "file": "regenai-build-snapshot.pdf"
    }
  },
  "fleetwright": {
    "engagement": {
      "type": "Independent build",
      "detail": "An independent platform for owner-approved freight and maintenance workflows on owned destinations, plus catalogue crawling, a local agent and a console AI help assistant. Arbitrary-site execution and commercial-scale availability remain unproven."
    },
    "challenges": [
      {
        "problem": "A worker can die after the destination accepts an action but before confirmation reaches the coordinator.",
        "fix": "Combined current fencing, exact human approval and UNKNOWN states resolved from matching destination receipts.",
        "result": "The owned-board contention evidence records 10,000 jobs and 200 coordination competitors with zero duplicate action attempts; competitors are not 200 browsers."
      },
      {
        "problem": "A help assistant inside an operations console can leak data, follow injected instructions or run up a model bill.",
        "fix": "The assistant answers only from approved public documents and read-only console data, on a separate egress network joined only by the API, with an atomic daily budget, hourly per-user and per-address limits and one deadline per answer. Any limit or failure falls back to a documentation-search answer.",
        "result": "16 of 16 held-out cases passed, including prompt injection; p95 4.98 s and at most USD 0.0010 per question."
      },
      {
        "problem": "A server-local backup and source hash alone do not establish recoverable deployment.",
        "fix": "Verified signed image identities and exact deployed artifacts, then restored an encrypted off-server copy into fresh databases and exercised supervised recovery.",
        "result": "The November 25 release is signed, and 147 of 147 deployed files and 8 of 8 service images match. An encrypted off-server copy restored on October 13 matched every table's row count."
      }
    ],
    "document": {
      "label": "Technical overview · updated November 25 (PDF)",
      "file": "fleetwright-technical-overview.pdf"
    }
  },
  "adrevora-ai": {
    "engagement": {
      "type": "Independent build",
      "detail": "My independent revenue-intelligence product, deployed on my own server. Verified with provider test environments and generated records; no customer data is processed."
    },
    "challenges": [
      {
        "problem": "A CRM stage or an ad platform's conversion claim can be reported as revenue, and money that cannot be attributed gets spread across campaigns.",
        "fix": "Moved every lead, stage, invoice, payment, refund, fee and dispute into typed tables the database constrains. Only recorded payments count as cash, and unattributed revenue is reported as unknown with a reason.",
        "result": "A 25,540-record dataset loads through the real import path in about 2.5 seconds and reconciles with zero difference under all three attribution views."
      },
      {
        "problem": "Payment events can arrive twice, late, forged or from the wrong account, and each one moves the money figures.",
        "fix": "Signed webhooks with replay, staleness, mode and account checks in the payment provider's test mode. Schema changes are versioned migrations, and a server whose structure has drifted refuses to start.",
        "result": "A payment, a partial refund, a dispute and the fee reached the ledger; replaying the same seven events changed nothing, and wrong signatures, stale events, the wrong mode and the wrong account were refused."
      },
      {
        "problem": "An AI that drafts ad copy or answers questions can invent numbers or act on its own.",
        "fix": "Drafts come from a versioned evidence snapshot built by code and must pass a content check; the assistant answers only from the guides and the user's own report, with sources. Only an administrator approves, and approval never publishes, sends or spends.",
        "result": "All 24 final drafts passed the content check (11 written by the model, 13 replaced by the code-filled template); the assistant answered 37 of 37 covered questions and declined 10 out-of-scope and 2 injected ones."
      }
    ],
    "document": {
      "label": "Technical overview · updated November 25 (PDF)",
      "file": "adrevora-ai-technical-overview.pdf"
    }
  },
  "vericommerce-ai": {
    "engagement": {
      "type": "Independent build",
      "detail": "My commerce evidence platform. The live release handles catalog evidence, cited answers, approved drafts and guarded publishing to one development store, currently paused. It is not a customer deployment."
    },
    "challenges": [
      {
        "problem": "A relevant quotation could cover only part of a question and still look like a full answer.",
        "fix": "The assistant now quotes only when every part of the question is supported. The outside model may only pick passages, and code validates its reply.",
        "result": "40 of 40 with no critical answer on a fresh, agent-written question set over a generated three-product catalog, including five of five two-part questions where only one part was documented."
      },
      {
        "problem": "A retried or uncertain write to a store can publish twice, or report a success that never happened.",
        "fix": "The worker reads the live text first, writes once per attempt and reads back before reporting success. Undo restores the old text only if the store still shows what was published.",
        "result": "On a real Shopify development store a description was published and read back, a second publish was refused while the kill switch was on, and the change was reversed to the exact original text."
      },
      {
        "problem": "With many idle workspaces, the worker could take up to 39.9 seconds to pick up a job.",
        "fix": "It now asks the database only for workspaces that have queued work.",
        "result": "Pickup measured at 0.2 seconds from 100 to 1,000 workspaces on the build machine."
      }
    ],
    "document": {
      "label": "Technical overview · updated December 12 (PDF)",
      "file": "vericommerce-ai-technical-overview.pdf"
    }
  },
  "praxisforge-ai": {
    "engagement": {
      "type": "Independent build",
      "detail": "My self-hosted, Hermes-powered operations platform. A person approves the exact action, and external delivery reaches only accounts and recipients I control."
    },
    "challenges": [
      {
        "problem": "An interrupted agent worker can lose task ownership or allow stale work to settle.",
        "fix": "Stored durable task ownership in PostgreSQL with fenced leases and bounded recovery attempts.",
        "result": "The same live task recovered after a deliberate worker interruption, completed three roles and reached approval without another submission."
      },
      {
        "problem": "Approval can be replayed or applied after the artifact, actor or source changes.",
        "fix": "Bound every approval to a SHA-256 digest of the exact action, with a database-owned state machine and a separate executor that never resends.",
        "result": "Altered approval and replay were rejected in the October live run, and the December adversarial suite passed 90 of 90 runs."
      },
      {
        "problem": "An encrypted backup file alone does not prove recovery is possible.",
        "fix": "Restored it into a clean database and started the application on the restored copy. Deletion records are applied again after a restore.",
        "result": "35 tables were verified in seconds and the application started in about a minute. Scheduled backups and a clean-host drill are still open."
      }
    ],
    "document": {
      "label": "Technical overview · updated December 7 (PDF)",
      "file": "praxisforge-ai-technical-overview.pdf"
    }
  },
  "synqharbor-ai": {
    "engagement": {
      "type": "Independent build",
      "detail": "My collaboration product. The live release has accounts, saved work, bounded AI drafting and coding, and GitHub pull-request delivery. Accounts are enrolled by the operator."
    },
    "challenges": [
      {
        "problem": "A revision can leave an older approval looking valid.",
        "fix": "Each approval is bound to one exact version and content hash on the server, any change to the task makes earlier approvals stale, and the client and developer approvals must come from different accounts.",
        "result": "Automated tests cover stale approvals, concurrent updates and revoked access."
      },
      {
        "problem": "A worker that wakes up late can publish a result after another worker has taken over.",
        "fix": "Runs are claimed with leases and fencing tokens, so a stale worker is refused. After an uncertain GitHub write the system inspects the destination before trying again.",
        "result": "Work survives restarts, and tests cover interrupted work and duplicate events."
      },
      {
        "problem": "Restoring a backup can bring back a source its owner had permanently erased.",
        "fix": "Erasure also removes the copies kept in run records, and erasures are applied again after any restore.",
        "result": "Nightly encrypted backups, an off-server copy and restore drills are in place, and tests cover an erasure during a run."
      }
    ],
    "document": {
      "label": "Technical overview · updated December 10 (PDF)",
      "file": "synqharbor-ai-technical-overview.pdf"
    }
  },
  "playwright-cline-integration": {
    "engagement": {
      "type": "Client project",
      "client": "Name withheld",
      "detail": "Anonymous client-requested Windows integration. Verified preparation used the owner’s computer and test tasks; client-machine installation, funded work and contractual acceptance remain pending."
    },
    "challenges": [
      {
        "problem": "A connection indicator does not establish that Cline can execute a complete browser workflow.",
        "fix": "Ran the test task through Cline’s Windows GUI with individual action approvals and repeated it after real editor restarts.",
        "result": "The current project overview records two local GUI runs with five browser assertions passing in each; client-operated verification remains pending."
      },
      {
        "problem": "A screenshot’s relative path inherited the editor application directory instead of the intended workspace.",
        "fix": "Added an explicit MCP process working directory, restarted the editor and reran the full browser workflow.",
        "result": "The final screenshot was verified as a real file in the intended workspace and visually inspected; exact restoration and disable/re-enable were also exercised."
      }
    ],
    "document": {
      "label": "Technical overview · reviewed October 18 (PDF)",
      "file": "playwright-cline-integration-technical-overview.pdf"
    }
  },
  "project-video-studio": {
    "engagement": {
      "type": "Independent build",
      "detail": "My local video production engine for project walkthroughs and social clips. Source is public under GPL-3.0; private media, models and machine configuration are excluded."
    },
    "challenges": [
      {
        "problem": "Putting text behind a presenter needed foreground masks prepared by hand in other tools.",
        "fix": "Added local, hash-pinned human matting that writes synchronized foreground and mask clips and keeps the original footage in the package.",
        "result": "A real composition placed text behind the person and a panel in front; cancellation, deadlines and restoration were verified. Natural talking-head quality still needs review."
      },
      {
        "problem": "Reusing a rendered shot after its source or settings changed could pair new metadata with an old picture.",
        "fix": "Bound every shot to a render recipe that hashes source bytes, inputs, engine code, packages, fonts, tools and models.",
        "result": "Only matching completed shots are reused; any changed dependency forces a re-render, and failed runs never advance the last-success pointer."
      },
      {
        "problem": "Default portrait caption scaling covered the lower view, and a source note was hidden behind footage.",
        "fix": "Moved captions to an explicit pixel canvas with ratio-specific safe areas and gave source notes a bounded foreground region.",
        "result": "Both fixes have focused real-frame regressions; the portrait and landscape validation films fully decode with measured loudness."
      }
    ],
    "document": {
      "label": "Technical overview · updated October 21 (PDF)",
      "file": "project-video-studio-technical-overview.pdf"
    }
  },
  "self-hosted-email-infrastructure": {
    "engagement": {
      "type": "Independent build",
      "detail": "Mail infrastructure for my own business domain. Integration and operations work on established open-source software; no new mail server was written."
    },
    "challenges": [
      {
        "problem": "The domain had no MX record and no mailboxes: buying the domain had been mistaken for getting email.",
        "fix": "Checked the real DNS inventory, then added MX, SPF, DKIM, DMARC and matching reverse DNS for a dedicated mail host.",
        "result": "Twelve inboxes on two domains send and receive; the original five passed SPF, DKIM and DMARC at three Gmail destinations, the sixth reached the Inbox on November 2, and the six on the second domain did so on November 12."
      },
      {
        "problem": "A new mail stack on a shared server could break the applications already running there.",
        "fix": "Picked a dedicated unused subnet after Docker's default address pools ran out, kept webmail behind the existing proxy and compared files and containers before and after.",
        "result": "20 deployed files matched; all 17 existing proxy files and 64 unrelated containers stayed unchanged."
      },
      {
        "problem": "An open relay or cross-account sender would let anyone send mail as the domain.",
        "fix": "Required TLS authentication, tied outgoing identity to the signed-in account and rejected relay and spoofed senders.",
        "result": "A fresh external review passed 22 of 22 selected account, TLS, sender-identity, relay and size checks."
      }
    ],
    "document": {
      "label": "Case study · updated November 15 (PDF)",
      "file": "self-hosted-email-infrastructure-case-study.pdf"
    }
  },
  "groza-accessibility": {
    "engagement": {
      "type": "Client project",
      "client": "Groza Learning Center",
      "detail": "Paid Upwork contract for a tutoring and test-prep center. This page covers the delivered accessibility scope."
    },
    "challenges": [
      {
        "problem": "More than 200 color contrast failures came from theme and Elementor styles spread across 30+ pages.",
        "fix": "Corrected the colors in a server-side PHP snippet so every page picked them up, and edited the few Elementor buttons and links the snippet could not reach.",
        "result": "A checked article went from 180 WAVE contrast errors to 0 without editing the theme."
      },
      {
        "problem": "Images without alt text, empty links and buttons and unlabeled form fields made the site hard to use with a screen reader.",
        "fix": "Added alt text and fixed form labels, ARIA references, empty headings and the skip link in the same server-side snippet.",
        "result": "More than 100 errors fixed across the site without touching theme or plugin files; the checked article went from 7 WAVE errors to 0."
      }
    ]
  },
  "personal-ai-agent": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own always-on AI agent for MehZ Solution's daily work and client finding. Nod is n8n Labs' application; the deployment layer, failover test, lead finder and public documentation are mine. A restore drill is still open."
    },
    "challenges": [
      {
        "problem": "The agent had to keep working when ChatGPT is busy or down, and a failover setting proves nothing until ChatGPT actually fails in the middle of real work.",
        "fix": "Wrote an auto-restoring test that cuts only the agent's ChatGPT connection while it is working and restores it after 5 minutes from a system timer, leaving every other app untouched.",
        "result": "During a six-step task the DeepSeek backup answered about 8 seconds after the first failure, the task finished 6 of 6, and the next message went back to ChatGPT; the test cost under one cent."
      },
      {
        "problem": "The first install stopped with \"all predefined address pools have been fully subnetted\": the apps already on the shared server had used every default Docker network range.",
        "fix": "Gave the agent's five networks small fixed ranges and added CPU limits in a separate override file, keeping the official bundle unmodified and checksum-verified.",
        "result": "Every service started and reported healthy, and the running code is provably the published upstream revision."
      },
      {
        "problem": "A lead finder run delivered a salary of about $6 an hour as \"budget not stated\", and one-line client requests it had read were never saved.",
        "fix": "Posts now carry their stated pay as data: a tested helper converts any currency and period to US dollars and checks it against the hourly floor (unit-tested), salaried roles count as jobs, and short requests are kept.",
        "result": "The next run saved 16 posts instead of 2 and delivered 5 leads; 272 tests pass and a mutation check caught 187 of 187 broken versions."
      }
    ],
    "document": {
      "label": "Technical overview · updated December 1 (PDF)",
      "file": "personal-ai-agent-technical-overview.pdf"
    }
  },
  "client-call-recorder": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own tool for recording my client calls at MehZ Solution. OBS Studio, ffmpeg and Whisper are open-source tools; the recording control, checks, balanced sound track, tests and public documentation are mine. A live WhatsApp re-test after the speaker fix is still open."
    },
    "challenges": [
      {
        "problem": "In the first real client call the client heard me clearly, but in the recording my voice was 24 dB under the client's, and the automatic check still said PASS.",
        "fix": "Call apps boost the microphone before sending it; OBS records the raw microphone. The check now measures each voice against its track's own background noise and marks a quiet side, and every recording gets a balanced first sound track with noise reduction and a limiter.",
        "result": "The two voices play 0.3 dB apart in the same call, the check now says QUIET with the exact Windows setting to fix, and 33 of 33 file-level checks pass."
      },
      {
        "problem": "A fix that rewrites the recording touches the only copy of a client call; a review of the first version found it could drop the client's track on an unexpected layout or lose the file on a part-failed replace.",
        "fix": "Only two known track layouts are ever rewritten, the video and every copied sound track must hash identical to the original before replacing, and the replace keeps a backup that is put back on failure.",
        "result": "Tested with a renamed track, a five-track file, a file locked by a video player and a failed copy; four older recordings got fixed copies with their originals checksum-matched. The restore after a part-failed replace is inspected, not tested."
      },
      {
        "problem": "A WhatsApp Desktop test recorded a silent client side: WhatsApp plays calls straight to the physical speakers, not to the Windows default device the recorder listened to.",
        "fix": "The recorder now records every active real speaker, skips pass-through sound enhancers that would record the same sound twice, and adds a speaker that turns on during the call.",
        "result": "A tone sent straight to a speaker is captured 2.5 of 2.5 seconds, up from 0.0, and a deliberate doubling control still fails as designed."
      }
    ],
    "document": {
      "label": "Technical overview · December 2, 2026 (PDF)",
      "file": "client-call-recorder-technical-overview.pdf"
    }
  },
  "business-connector": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own build for MehZ Solution. Claude, HubSpot, Google Calendar and Stripe belong to their companies; the connector, approval page, apps, tests and documents are mine. It runs with test accounts, and no customer uses it yet."
    },
    "challenges": [
      {
        "problem": "The answer from a calendar or customer tool can get lost, and sending the change again could book the same visit twice.",
        "fix": "The app saves that it is sending before anything leaves the server. After a lost answer it reads the other tool to see what happened and never sends blindly again.",
        "result": "Tests with lost answers end with one booking or one customer, never two, and in live use each approved change was made once."
      },
      {
        "problem": "An independent AI reviewer removed nine safety rules one by one, and the test suite still passed.",
        "fix": "Wrote a separate test for each rule that goes around the normal page flow, and watched each test fail before trusting it.",
        "result": "20 rules and fixes were then removed one at a time, and all 20 removals were caught."
      },
      {
        "problem": "An AI draft can be wrong, or be misled by text in a note, and an invoice is a legal paper.",
        "fix": "The form the AI fills has no field for a price. Code looks up the owner's price list, and issuing needs the owner's device lock.",
        "result": "147 scored runs from written notes found 99.7% of the expected lines, no wrong item, and hostile notes had no effect."
      }
    ],
    "document": {
      "label": "Technical overview · December 23, 2026 (PDF)",
      "file": "business-connector-technical-overview.pdf"
    }
  },
  "local-business-directory": {
    "engagement": {
      "type": "Client project",
      "client": "Name withheld",
      "detail": "Built for a marketing company in the United States, on their own server and with their own rules and prices. The client and their brand are not named."
    },
    "challenges": [
      {
        "problem": "With 20,000 businesses loaded, one change took 18.8 seconds to appear, and saving waited for it.",
        "fix": "The directory is now built in one pass, rebuilds share one background run, and the lists for each category, state and city are prepared in advance.",
        "result": "A change shows in 1.0 to 1.5 seconds, and mixed public pages went from 277 to 2,357 a second on the same PC."
      },
      {
        "problem": "Package changes passed every simulated payment test, but the real payment service refused them.",
        "fix": "Corrected the flow and moved the payment suite onto Stripe's own test environment. Each membership is locked while it changes.",
        "result": "All ten payment scenarios pass, including refunds, disputes and failed renewals, and a second upgrade at the same moment is refused."
      },
      {
        "problem": "Over a thousand tests passed, yet using the live site as a real person still found small faults.",
        "fix": "Walked complete journeys for four roles on the live site, with two real inboxes and the CRM open to confirm each result.",
        "result": "Every fault found was fixed, released and checked again on the live site on December 19."
      }
    ],
    "document": {
      "label": "Technical overview · updated December 20 (PDF)",
      "file": "local-business-directory-technical-overview.pdf"
    }
  },
  "plumbing-website-previews": {
    "engagement": {
      "type": "Independent build",
      "detail": "My own build for MehZ Solution, my agency. The pages are previews, not the official websites of any business, and no business is named here."
    },
    "challenges": [
      {
        "problem": "The first version's template promised things no listing supports, such as a 90-day warranty and same-day service.",
        "fix": "Rewrote all copy to listing facts and neutral advice, with a banned-claims check on the copy, the built pages and the text a visitor sees.",
        "result": "A planted \"guarantee\" makes the tests fail, and every business was rechecked against its listing on December 4."
      },
      {
        "problem": "The full list of businesses could be read from any page's code.",
        "fix": "Each page now carries only its own business, and a test fails if shared code contains a business identifier.",
        "result": "Verified on the live site after the December 4 release."
      },
      {
        "problem": "Phones downloaded 528 KB, including stock images, outside fonts and an always-on map.",
        "fix": "Hosted the fonts on the site, removed the stock images, and load the map only when a visitor asks for it.",
        "result": "218 KB on a first visit, the largest content after 2.3 seconds instead of 3.8 in lab tests, and no third-party requests on load."
      }
    ],
    "document": {
      "label": "Technical overview · December 4 (PDF)",
      "file": "plumbing-website-previews-technical-overview.pdf"
    }
  }
});
