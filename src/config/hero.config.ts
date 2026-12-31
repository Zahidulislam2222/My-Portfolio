import { z } from "zod";

export const heroShowcase = {
  identity: "Zahidul Islam",
  // The page's one stable H1; the rotating visual headlines stay decorative.
  heading: "Zahidul Islam, founder of MehZ Solution: I design, build and sell software",
  workspace: "THREE SIDES OF MY WORK",
  tabLabel: "Three sides of my work",
  visualLabel: "THE PROJECT",
  architectureLabel: "HOW IT WORKS",
  detailLabel: "THE DECISION",
  open: "Open this project",
  hint: "It turns slowly by itself. Pick a tab to stop at one.",
  animation: {
    label: "How an answer is made",
    spinSeconds: 32,
    orbitSeconds: 24,
    floatSeconds: 6,
    core: "WITH SOURCES",
    signal: "QUESTION → ANSWER",
    particles: 12,
    faceLabel: "AI",
    orbitDelays: [0, -8, -15],
    nodeDelays: [0, -2, -4],
    particleStaggerSeconds: 0.6,
    faces: ["front", "back", "right", "left", "top", "bottom"],
  },
  fallback: "The picture could not be loaded. The text below says it all.",
  motion: { revolutionSeconds: 15 },
  modes: z
    .array(
      z.object({
        id: z.string(),
        label: z.string(),
        projectId: z.string(),
        headline: z.array(z.string()).length(3),
        description: z.string().min(30),
        title: z.string(),
        caption: z.string(),
        nodes: z.array(z.string()).length(3),
        decision: z.string(),
        accent: z.string(),
        image: z.string().optional(),
      }),
    )
    .parse([
      {
        id: "products",
        label: "My products",
        projectId: "voicebridge",
        headline: ["I design,", "build and sell", "software."],
        description:
          "My own products VoiceBridge and ReplyLatch, and custom systems for businesses and agencies. Here is how each one was built.",
        title: "The database has the last word.",
        caption: "VoiceBridge, an AI phone receptionist: one call with its words, summary and booking",
        nodes: ["Answer", "Check", "Book"],
        accent: "95, 214, 180",
        image: "/studio/voicebridge-cover.webp",
        decision:
          "An AI voice can promise anything. In VoiceBridge the database decides which times are really free.",
      },
      {
        id: "clients",
        label: "Client work",
        projectId: "ftm-law-firm-booking",
        headline: ["I take work", "off people's", "hands."],
        description:
          "Clients who pay and book by themselves. A directory the client's own staff can run. Answers from a creator's own videos.",
        title: "Paid first, booked second.",
        caption: "Paid booking for a law firm: the form, the speed scores and the way to the case file",
        nodes: ["Pay", "Book", "File"],
        accent: "143, 200, 255",
        image: "/studio/ftm-law-firm-booking-cover.webp",
        decision:
          "The appointment exists only after the payment. The case file then opens by itself in about five minutes.",
      },
      {
        id: "ai",
        label: "AI",
        projectId: "jwalker-knowledge-assistant",
        headline: ["I use AI", "where it helps,", "with limits."],
        description:
          "Assistants that answer from your own material, show where the answer comes from, and say so when they don't know.",
        title: "No source, no answer.",
        caption: "Creator's video assistant",
        nodes: ["Search", "Check", "Cite"],
        accent: "181, 246, 201",
        decision:
          "The assistant looks in the creator's own videos first. If nothing fits, the AI is not asked at all.",
      },
    ]),
};

export type HeroMode = (typeof heroShowcase.modes)[number];
