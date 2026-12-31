/*
 * Who this site is about: name, contact, links and reviews.
 * Project texts are in studio.config.ts and project-evidence.config.ts; this file holds only the links
 * of each project. Changing a value here changes it on every page.
 */
export const portfolioConfig = {
  personal: {
    name: "Zahidul Islam",
    title: "Founder of MehZ Solution",
    bio: "Zahidul Islam is the founder of MehZ Solution, a software studio. The work: own products such as VoiceBridge and ReplyLatch, and custom software, websites and online stores for businesses and agencies.",
    location: "Dhaka, Bangladesh",
    email: "hello@zahidul-islam.com",
    phone: "+8801794739339",
    whatsapp: "+8801794739339",
  },

  // Kept equal to the number of project pages by scripts/project_sync.py and a test.
  stats: [
    { label: "Selected Projects", value: 40 },
  ],

  // The page shows LinkedIn, Upwork and GitHub. The others only tell search engines that they belong together.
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
    email: "mailto:hello@zahidul-islam.com",
  },

  // MehZ Solution, the studio I founded (April 2026): it sells the software and takes the projects.
  agency: {
    name: "MehZ Solution",
    website: "https://mehzsolution.com/",
    softwareUrl: "https://mehzsolution.com/software/",
    agenciesUrl: "https://mehzsolution.com/agencies/",
    contactUrl: "https://mehzsolution.com/contact/",
    linkedin: "https://www.linkedin.com/company/mehzsolution/",
    youtube: "https://www.youtube.com/@MehZSolution",
    facebook: "https://www.facebook.com/mehzsolution",
    instagram: "https://www.instagram.com/mehzsolution/",
    twitter: "https://x.com/MehZSolution",
    tiktok: "https://www.tiktok.com/@mehzsolution",
    upwork: "https://www.upwork.com/agencies/2116552981506079476",
  },

  // Links only. The PDF named here is the one in public/docs that project-evidence.config.ts links to.
  projects: [
    {
      "id": "replylatch",
      "title": "ReplyLatch",
      "productUrl": "https://mehzsolution.com/software/replylatch/",
      "shopUrl": "https://zahidul2.gumroad.com/l/replylatch",
      "liveUrl": "https://replylatch.mehzsolution.com/",
      "pdfUrl": "/docs/replylatch-technical-overview.pdf"
    },
    {
      "id": "voicebridge",
      "title": "VoiceBridge",
      "productUrl": "https://mehzsolution.com/software/voicebridge/",
      "shopUrl": "https://zahidul2.gumroad.com/l/voicebridge",
      "liveUrl": "https://voicebridge.zahidul-islam.com/",
      "pdfUrl": "/docs/voicebridge-technical-overview.pdf"
    },
    {
      "id": "ftm-law-firm-booking",
      "title": "Paid booking for a law firm",
      "pdfUrl": "/docs/ftm-law-firm-booking-technical-overview.pdf"
    },
    {
      "id": "local-business-directory",
      "title": "Local business directory",
      "pdfUrl": "/docs/local-business-directory-technical-overview.pdf"
    },
    {
      "id": "jwalker-knowledge-assistant",
      "title": "Creator's video assistant",
      "pdfUrl": "/docs/jwalker-knowledge-assistant-technical-overview.pdf"
    },
    {
      "id": "wordpress-incident-response",
      "title": "Hacked hosting, cleaned",
      "pdfUrl": "/docs/cybersecurity-incident-response-case-study.pdf"
    },
    {
      "id": "riz-dore",
      "title": "Riz Doré",
      "liveUrl": "https://riz-dore.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/riz-dore"
        }
      ],
      "pdfUrl": "/docs/riz-dore-technical-overview.pdf"
    },
    {
      "id": "solvane",
      "title": "Solvane",
      "liveUrl": "https://solvane.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/solvane"
        }
      ],
      "pdfUrl": "/docs/solvane-technical-overview.pdf"
    },
    {
      "id": "business-connector",
      "title": "Business Connector",
      "liveUrl": "https://connect.mehzsolution.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/business-connector"
        }
      ],
      "pdfUrl": "/docs/business-connector-technical-overview.pdf"
    },
    {
      "id": "yuktha-wellness",
      "title": "Yuktha Wellness health assistant",
      "liveUrl": "https://yuktha.com/",
      "pdfUrl": "/docs/yuktha-wellness-technical-overview.pdf"
    },
    {
      "id": "ftm-sms-followup",
      "title": "Text follow-up for nine websites",
      "pdfUrl": "/docs/ftm-sms-followup-technical-overview.pdf"
    },
    {
      "id": "ftm-social-media",
      "title": "Campaign approval platform",
      "pdfUrl": "/docs/ftm-social-media-technical-overview.pdf"
    },
    {
      "id": "ftm-seo-automation",
      "title": "Search titles for WordPress sites",
      "pdfUrl": "/docs/ftm-seo-automation-technical-overview.pdf"
    },
    {
      "id": "groza-accessibility",
      "title": "Learning center made accessible"
    },
    {
      "id": "mediconnect-v3",
      "title": "MediConnect",
      "liveUrl": "https://mediconnect.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Website and apps",
          "url": "https://github.com/Zahidulislam2222/mediconnect-hub"
        },
        {
          "label": "Services",
          "url": "https://github.com/Zahidulislam2222/mediconnect-infrastructure-production"
        },
        {
          "label": "Content system",
          "url": "https://github.com/Zahidulislam2222/mediconnect-cms"
        },
        {
          "label": "Knowledge service",
          "url": "https://github.com/Zahidulislam2222/mediconnect-rag"
        }
      ],
      "pdfUrl": "/docs/mediconnect-technical-overview.pdf"
    },
    {
      "id": "chronos",
      "title": "Chronos",
      "liveUrl": "https://chronos.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/Chronos"
        }
      ],
      "pdfUrl": "/docs/chronos-technical-overview.pdf"
    },
    {
      "id": "regenai-shopify",
      "title": "RegenAI",
      "liveUrl": "https://regenai.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/regenai"
        }
      ],
      "pdfUrl": "/docs/regenai-build-snapshot.pdf"
    },
    {
      "id": "equipcert",
      "title": "EquipCert",
      "liveUrl": "https://equipcert.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/equip-cert"
        }
      ],
      "pdfUrl": "/docs/equipcert-technical-overview.pdf"
    },
    {
      "id": "vericommerce-ai",
      "title": "VeriCommerce",
      "liveUrl": "https://vericommerce.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/VeriCommerce-AI"
        }
      ],
      "pdfUrl": "/docs/vericommerce-ai-technical-overview.pdf"
    },
    {
      "id": "healthcode-analysis",
      "title": "HealthCode Analysis",
      "liveUrl": "https://healthcodeanalysis.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/healthcodeanalysis"
        }
      ],
      "pdfUrl": "/docs/healthcode-analysis-technical-overview.pdf"
    },
    {
      "id": "adrevora-ai",
      "title": "AdRevora",
      "liveUrl": "https://adrevora.zahidul-islam.com/",
      "pdfUrl": "/docs/adrevora-ai-technical-overview.pdf"
    },
    {
      "id": "praxisforge-ai",
      "title": "PraxisForge",
      "liveUrl": "https://praxisforge.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/PraxisForge-AI"
        }
      ],
      "pdfUrl": "/docs/praxisforge-ai-technical-overview.pdf"
    },
    {
      "id": "synqharbor-ai",
      "title": "SynqHarbor",
      "liveUrl": "https://synqharbor.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/synqharbor-ai"
        }
      ],
      "pdfUrl": "/docs/synqharbor-ai-technical-overview.pdf"
    },
    {
      "id": "fleetwright",
      "title": "Fleetwright",
      "liveUrl": "https://fleetwright.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/fleetwright"
        }
      ],
      "pdfUrl": "/docs/fleetwright-technical-overview.pdf"
    },
    {
      "id": "vitalprobe",
      "title": "VitalProbe",
      "liveUrl": "https://vitalprobe.zahidul-islam.com/",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/vitalprobe"
        }
      ],
      "pdfUrl": "/docs/vitalprobe-technical-overview.pdf"
    },
    {
      "id": "agentic-environment",
      "title": "Claude Code & Codex Workflows",
      "pdfUrl": "/docs/agentic-development-environment.pdf"
    },
    {
      "id": "secure-hybrid-ai-hub",
      "title": "Secure Hybrid AI Hub",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/secure-hybrid-hub"
        }
      ],
      "pdfUrl": "/docs/secure-hybrid-ai-hub-technical-overview.pdf"
    },
    {
      "id": "rag-production-stack",
      "title": "RAG Production Stack",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/rag-production-stack"
        }
      ],
      "pdfUrl": "/docs/rag-production-stack-technical-overview.pdf"
    },
    {
      "id": "project-video-studio",
      "title": "Project Video Studio",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/project-video-studio"
        }
      ],
      "pdfUrl": "/docs/project-video-studio-technical-overview.pdf"
    },
    {
      "id": "self-hosted-email-infrastructure",
      "title": "Business email on your own server",
      "pdfUrl": "/docs/self-hosted-email-infrastructure-case-study.pdf"
    },
    {
      "id": "two-rooms",
      "title": "Two Rooms",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/two-room-ai"
        }
      ]
    },
    {
      "id": "playwright-cline-integration",
      "title": "Playwright MCP + Cline"
    },
    {
      "id": "personal-ai-agent",
      "title": "Personal AI Agent",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/personal-ai-agent-ops"
        }
      ]
    },
    {
      "id": "kindred-grove",
      "title": "Kindred Grove",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/kindred-grove"
        }
      ],
      "pdfUrl": "/docs/kindred-grove-project-status.pdf"
    },
    {
      "id": "mehz-solution",
      "title": "MehZ Solution website",
      "liveUrl": "https://mehzsolution.com/"
    },
    {
      "id": "zahidul-portfolio",
      "title": "This website",
      "liveUrl": "https://zahidul-islam.com/"
    },
    {
      "id": "email-finder",
      "title": "EmailFinder",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/email-finder"
        }
      ],
      "pdfUrl": "/docs/emailfinder-technical-overview.pdf"
    },
    {
      "id": "plumbing-website-previews",
      "title": "Fast one-page websites",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/plumbing-website-previews"
        }
      ],
      "pdfUrl": "/docs/plumbing-website-previews-technical-overview.pdf"
    },
    {
      "id": "client-call-recorder",
      "title": "Meeting recorder for Windows",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/client-call-recorder"
        }
      ],
      "pdfUrl": "/docs/client-call-recorder-technical-overview.pdf"
    },
    {
      "id": "everyday-dental-surgery",
      "title": "Dental clinic platform",
      "githubLinks": [
        {
          "label": "Source code",
          "url": "https://github.com/Zahidulislam2222/dental-clinic"
        }
      ],
      "pdfUrl": "/docs/everyday-dental-surgery-technical-overview.pdf"
    }
  ],

  // Shown under "What you can expect".
  ethicalCommitment: {
    items: [
      {
        key: "It belongs to you",
        value: "You get the full source code, all logins, and notes another developer can follow."
      },
      {
        key: "One person, one price",
        value: "You talk to the person who builds it, and you know the fixed price before the work starts."
      },
      {
        key: "Ethical boundaries",
        value: "I do not work on projects involving interest-based finance (Riba), conventional insurance, gambling, adult content, or any haram activities."
      }
    ]
  },

  upworkProfileUrl: "https://www.upwork.com/freelancers/~015799bfae8562d0eb",

  // Reviews are quoted exactly as written, strongest first. `excerpt` is a passage of `content`, word for word;
  // `role` says in a few words what the job was. heroProof marks the one shown on the first screen.
  testimonials: [
    {
      // Joined from the client's own messages of November 4 to 24, 2026;
      // owner rule: no client or business name.
      role: "Canadian immigration law firm",
      excerpt: "Thank you for fixing the booking form on our site. Now when you press a selection, it brings you straight to the next step.",
      content: "Thank you for fixing the booking form on our site. Now when you press a selection, it brings you straight to the next step. The full video walkthrough was very helpful. As we import everything from Clio Grow and fully transition to GHL, thank you for your patience and understanding. Much better, thank you.",
      date: "Nov 2026",
      tags: ["Online booking", "Client records", "Site speed"],
      upwork: false,
      heroProof: false,
    },
    {
      role: "An AI chatbot, measured and improved",
      excerpt: "He successfully improved the accuracy, performance, and overall functionality of our RAG bot while maintaining high development standards. All deliverables were completed on time, and communication throughout the project was outstanding.",
      content: "We had an excellent experience working with this freelancer on enhancing our RAG (Retrieval-Augmented Generation) chatbot. From the beginning, he demonstrated strong technical expertise, a clear understanding of our requirements, and exceptional professionalism. The quality of work delivered exceeded our expectations. He successfully improved the accuracy, performance, and overall functionality of our RAG bot while maintaining high development standards. All deliverables were completed on time, and communication throughout the project was outstanding. What impressed us the most was his quick response time, attention to detail, and ability to provide effective solutions whenever challenges arose. He was proactive, reliable, and consistently focused on delivering the best possible outcome. Additionally, his services were very affordable compared to the value and quality of work provided, making him an excellent choice for any AI, chatbot, or RAG-related project. We are extremely happy with the results and would highly recommend him to anyone looking for a skilled, dependable, and cost-effective freelancer. We look forward to working with him again in the future.",
      date: "Jul 2026",
      tags: ["AI answers", "On-time delivery", "Proactive"],
      upwork: true,
      heroProof: false,
    },
    {
      role: "Integrations, automation and deployment",
      excerpt: "Zahidul handled the integrations, automation setup, and technical deployment smoothly and professionally, making the entire process stress-free for our team.",
      content: "We needed a true Claude Code expert, and Zahidul exceeded every expectation. From the start, he fully understood the project requirements, communicated clearly, and got to work immediately. His knowledge of AI development, Claude-based projects, and automation workflows is outstanding, and the final results were beyond impressive. He also worked extensively with the n8n platform and our server environment to successfully implement everything we needed. Zahidul handled the integrations, automation setup, and technical deployment smoothly and professionally, making the entire process stress-free for our team. What really stood out was his speed, problem-solving ability, and attention to detail throughout the entire project. If you need someone reliable, skilled, and highly experienced in AI, Claude projects, n8n automations, or server-side implementations, Zahidul is absolutely the person to hire. Highly recommended, and I look forward to working with him again.",
      date: "May 2026",
      tags: ["Reliable", "Clear communicator", "Detail oriented"],
      upwork: true,
      heroProof: true,
    },
    {
      role: "WordPress content cleanup",
      excerpt: "Very professional and quick delivery. Will rehire for future projects.",
      content: "Excellent freelancer. Very professional and quick delivery. Will rehire for future projects.",
      date: "Apr–May 2026",
      tags: ["Committed to quality", "Clear communicator"],
      upwork: true,
      heroProof: false,
    },
  ],
};

export interface Project {
  id: string;
  title: string;
  /** The product page and the shop, for software that is on sale. */
  productUrl?: string;
  shopUrl?: string;
  /** The running website, a preview of a product, or the client's website. */
  liveUrl?: string;
  githubLinks?: { label: string; url: string }[];
  pdfUrl?: string;
}

export type Testimonial = typeof portfolioConfig.testimonials[0];
