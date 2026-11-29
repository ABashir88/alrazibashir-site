export const siteConfig = {
  name: "Alrazi Bashir",
  title: "Alrazi Bashir | CX & Voice AI Research and Advisory",
  description:
    "Practical research and frameworks for enterprise leaders evaluating Voice AI, contact center platforms, and AI agents. Founder of Searvis; former enterprise AE at Twilio, Cyara, and Telnyx.",
  email: "alrazi@alrazibashir.com",
  baseUrl: "https://alrazibashir.com",
  resumeUrl: "/Alrazi Bashir Resume.docx",
  // Homepage nav only. /hiring keeps its own standalone nav.
  // Planned addition once its section exists: Resources.
  nav: [
    { label: "Research", href: "#research" },
    { label: "About", href: "#experience" },
    { label: "Advisory", href: "#advisory" },
    { label: "Contact", href: "#contact" },
  ],
  // Pill button at the end of the homepage nav (replaces the Resume button).
  navCta: { label: "Hiring", href: "/hiring" },
  // "CX Intelligence Library": homepage cards and the /research index.
  // Assets without an href show a "Coming soon" badge.
  research: {
    heading: "CX Intelligence Library",
    subheading:
      "Original analysis, vendor comparisons, technical explainers, and production-readiness guides.",
    assets: [
      {
        title: "Enterprise Voice AI Production-Readiness Checklist",
        category: "Voice AI",
        format: "Checklist",
        date: "November 2026",
        description:
          "What a Voice AI pilot should prove before it reaches customers, from turn-taking and tool actions to handoff, monitoring, and cost per resolution.",
        href: "/research/voice-ai-production-readiness",
        linkLabel: "Read",
      },
      {
        title: "Enterprise CX Technology Stack Explained",
        category: "CCaaS · CPaaS · MCP",
        format: "Explainer",
        date: "November 2026",
        description:
          "How contact center platforms, communications APIs, AI agents, and MCP fit together, and where the layers are starting to blur.",
        href: "/research/cx-technology-stack",
        linkLabel: "Read",
      },
      {
        title: "The Conversation-to-Resolution Framework",
        category: "CX Assurance",
        format: "Framework",
        date: "November 2026",
        description:
          "Why operational resolution, not conversational fluency, is becoming the criterion that matters when enterprises buy AI for customer service.",
        href: "/research/conversation-to-resolution",
        linkLabel: "Read",
      },
    ] as {
      title: string; category: string; format: string; date: string;
      description: string; href?: string; linkLabel?: string;
    }[],
  },
  social: {
    github: "https://github.com/ABashir88",
    dealCommandCenter: "/deal-command-center.xlsx",
    searvis: "https://searvis.io",
  },
  hero: {
    eyebrow: "Voice AI · CCaaS · Conversational AI",
    headline:
      "Making sense of enterprise CX, Voice AI, and intelligent automation.",
    // Phrase within the headline rendered in the accent color + italic.
    headlineAccent: "Making sense",
    subheadline:
      "Practical research and frameworks for enterprise leaders evaluating Voice AI, contact center platforms, and AI agents, built around one question: how does a customer conversation become a completed, accountable outcome?",
    primaryCta: {
      label: "Explore research",
      href: "#research",
    },
    secondaryCta: {
      label: "About my experience",
      href: "#experience",
    },
    tertiaryCta: {
      label: "Connect on LinkedIn",
      href: "https://www.linkedin.com/in/alrazibashir",
    },
  },
};

export type SiteConfig = typeof siteConfig;