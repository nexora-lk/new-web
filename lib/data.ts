import type {
  Article,
  CaseStudy,
  EngagementModel,
  NavLink,
  ProcessStep,
  Service,
  TeamMember,
  Testimonial,
  Value,
} from "@/lib/types";

export const SITE = {
  name: "Nextora",
  email: "hello@nextora.io",
  tagline: "Software · Cloud · AI",
  description:
    "Nextora designs, builds, and runs the systems ambitious companies depend on — with senior teams, plain language, and a working demo every Friday.",
} as const;

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const heroTicks = [
  "Senior engineers only",
  "Transparent weekly delivery",
  "Security first",
];

export const techChips = [
  "AWS",
  "Microsoft Azure",
  "Google Cloud",
  "Kubernetes",
  "Terraform",
  "React",
  "Node.js",
  "Python",
  "PostgreSQL",
  "TensorFlow",
];

export const services: Service[] = [
  {
    num: "01",
    title: "Custom Software Development",
    short: "Product engineering from first commit to launch day.",
    blurb:
      "End-to-end product engineering: web platforms, APIs, and the systems behind them — scoped honestly and shipped in weekly increments.",
    chips: [
      "Discovery & scoping",
      "System architecture",
      "Full-stack builds",
      "QA & launch",
    ],
  },
  {
    num: "02",
    title: "Web & Mobile Apps",
    short: "Fast, accessible apps your customers enjoy using.",
    blurb:
      "Fast, accessible apps your customers actually enjoy using — one codebase where it helps, native where it matters.",
    chips: [
      "React & React Native",
      "Progressive web apps",
      "App Store delivery",
      "Accessibility audits",
    ],
  },
  {
    num: "03",
    title: "Cloud & DevOps",
    short: "Infrastructure that scales quietly in the background.",
    blurb:
      "Infrastructure that scales quietly: automated, observable, and cost-aware from day one.",
    chips: [
      "Cloud migration",
      "Infrastructure as code",
      "CI/CD pipelines",
      "SRE & observability",
    ],
  },
  {
    num: "04",
    title: "AI & Data Solutions",
    short: "Practical AI grounded in your own data — not hype.",
    blurb:
      "Practical AI grounded in your own data — retrieval, automation, and analytics that earn their keep.",
    chips: ["LLM integration", "Data pipelines", "MLOps", "Decision dashboards"],
  },
  {
    num: "05",
    title: "IT Consulting & Strategy",
    short: "A senior sounding board for the calls that shape budgets.",
    blurb:
      "A senior sounding board for roadmaps, audits, and the build-vs-buy calls that shape budgets.",
    chips: [
      "Technology audits",
      "Roadmapping",
      "Vendor selection",
      "Due diligence",
    ],
  },
  {
    num: "06",
    title: "UI/UX Design",
    short: "Research-led design that makes complex tools feel simple.",
    blurb:
      "Research-led design that makes complex tools feel simple — tested with real users before we build.",
    chips: [
      "User research",
      "Design systems",
      "Prototyping",
      "Usability testing",
    ],
  },
  {
    num: "07",
    title: "Managed IT & Support",
    short: "Monitoring, patching, and support with real SLAs.",
    blurb:
      "We keep the lights on: monitoring, patching, and support with response times we put in writing.",
    chips: [
      "24/7 monitoring",
      "Helpdesk",
      "Security patching",
      "SLA reporting",
    ],
  },
];

export const footerServices = [
  "Custom software",
  "Cloud & DevOps",
  "AI & data",
  "Managed IT",
];

export const processSteps: ProcessStep[] = [
  {
    num: "01",
    title: "Listen",
    copy: "Every engagement starts with your goals, constraints, and the systems you already have — not a pitch.",
  },
  {
    num: "02",
    title: "Shape",
    copy: "We prototype the risky parts first and agree a plan you can hold us to: scope, milestones, price.",
  },
  {
    num: "03",
    title: "Build",
    copy: "Senior engineers ship in weekly increments, with a working demo every Friday. No black boxes.",
  },
  {
    num: "04",
    title: "Run",
    copy: "We operate what we build — or hand it over cleanly with docs, training, and no lock-in.",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "They talk like humans and ship like clockwork. Every Friday we saw working software, not a status report.",
    name: "Elena Marsh",
    role: "COO · Logistics platform",
  },
  {
    quote:
      "The first agency that told us what not to build. That honesty saved us two quarters and a lot of budget.",
    name: "David Okafor",
    role: "CTO · Fintech scale-up",
  },
  {
    quote:
      "Our clinicians actually use the tools now. Nextora tested with real staff before writing a line of code.",
    name: "Dr. Hannah Weiss",
    role: "Director · Clinic network",
  },
];

export const engagementModels: EngagementModel[] = [
  {
    title: "Project build",
    copy: "A fixed goal with a clear finish line. We scope, price, and ship it — then hand over cleanly.",
    best: "Launching something new with a defined shape",
  },
  {
    title: "Embedded team",
    copy: "A senior squad that joins your world, works to your rhythm, and grows or shrinks with the roadmap.",
    best: "Ongoing product work that needs real ownership",
  },
  {
    title: "Advisory & audit",
    copy: "A short, sharp engagement to pressure-test a plan, a system, or a technology decision.",
    best: "Getting an experienced second opinion, fast",
  },
];

export const values: Value[] = [
  {
    title: "Plain language",
    copy: "No jargon, no theatre. If we can't explain it simply, we don't understand it yet.",
  },
  {
    title: "Senior by default",
    copy: "Small teams of experienced people beat large teams of hand-offs.",
  },
  {
    title: "Own the outcome",
    copy: "We commit to results, not hours — and we say so in the contract.",
  },
  {
    title: "Built to hand over",
    copy: "Documentation, training, and no lock-in. Your systems stay yours.",
  },
];

export const team: TeamMember[] = [
  {
    name: "Daniel Mercer",
    role: "Co-founder & CEO",
    src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Priya Raghavan",
    role: "Co-founder & CTO",
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Sofia Lindqvist",
    role: "Head of Design",
    src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Marcus Yeo",
    role: "Head of Delivery",
    src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
  },
];

export const articles: Article[] = [
  {
    slug: "choosing-your-first-ai-use-case",
    cat: "AI",
    time: "6 min read",
    title: "Choosing your first AI use case (and what to skip)",
    excerpt:
      "A short field guide to separating durable value from demo-ware.",
    src: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1600&q=80",
    paragraphs: [
      "Every leadership team we meet this year has AI on the roadmap. Far fewer have a first use case that survived contact with production. The difference is rarely the model — it's the choice of problem.",
      "The best first use cases share three traits: the data already exists and is reasonably clean, the decision happens often enough to measure, and a human stays in the loop while trust is being earned. Internal workflows — intake, triage, summarisation, routing — beat customer-facing chat almost every time.",
      "What to skip: anything where an error is expensive and invisible. If nobody can quickly tell whether the output was right, you can't improve it — and you won't know when it drifts.",
      "Start small, instrument everything, and agree upfront what 'working' means in numbers. A use case that saves one team four hours a week and provably keeps working is worth more than a demo that impresses a boardroom once.",
    ],
  },
  {
    slug: "the-quiet-costs-of-cloud-sprawl",
    cat: "Cloud",
    time: "4 min read",
    title: "The quiet costs of cloud sprawl",
    excerpt:
      "Where budgets leak in year two — and the three reports that catch it early.",
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80",
    paragraphs: [
      "Year one of a cloud migration usually looks great: the big line items are planned, tagged, and reviewed. Year two is where budgets leak — not in one dramatic bill, but in a hundred small ones nobody owns.",
      "Three reports catch most of it early. First, untagged spend: anything that can't be attributed to a team or product is a cost nobody will ever cut. Second, idle environments: staging and demo stacks that run nights and weekends for no one. Third, data egress: the fees that appear when systems talk across regions more than they need to.",
      "None of these require new tooling — every major cloud provider can produce them today. What they require is a monthly habit and a named owner.",
      "Our rule of thumb: if your cloud bill grew faster than your traffic two quarters in a row, you don't have a growth story — you have a housekeeping problem. The fix is boring, and it usually pays for itself inside a quarter.",
    ],
  },
  {
    slug: "design-systems-for-lean-teams",
    cat: "Design",
    time: "5 min read",
    title: "Design systems for lean teams",
    excerpt:
      "How small products stay consistent without a full-time design-ops team.",
    src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1600&q=80",
    paragraphs: [
      "A design system isn't a Figma file — it's an agreement. Small teams get in trouble when they copy the artefacts of big companies (token pipelines, governance boards) without the headcount that makes them work.",
      "For a lean team, three layers are enough: a small set of tokens for color, type, and spacing; a dozen components that cover 90% of screens; and a written note on when to break the rules. That last one matters most — systems die when they can't say yes to exceptions.",
      "Keep the system where the work happens. If engineers live in code, the source of truth is code; the Figma library mirrors it, not the other way round.",
      "And measure the only metric that matters: how long it takes to build a decent new screen. If the system is working, that number keeps falling. If it's rising, you're maintaining a museum.",
    ],
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: "regional-bank-core-modernisation",
    tag: "Fintech",
    title: "Modernising core infrastructure for a regional bank",
    result: "40+ services migrated, zero downtime",
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    client: "Regional retail bank",
    timeline: "14 months",
    scope: "Cloud & DevOps · Custom software",
    challenge:
      "The bank's core services ran on hardware approaching end-of-life, with quarterly release cycles and a change process measured in weeks. Regulators wanted a modernisation plan; the business wanted zero disruption.",
    approach:
      "We moved incrementally — carving services out of the monolith one domain at a time, each behind a compatibility layer so downstream systems never noticed. Infrastructure was rebuilt as code, with automated compliance checks in the deployment pipeline.",
    outcome:
      "Fourteen months later, 40+ services run in the cloud with weekly releases. No customer-facing downtime was recorded during the migration, and the audit trail is now generated automatically.",
    highlights: [
      "40+ services migrated, zero downtime",
      "Release cycle: quarterly → weekly",
      "Infrastructure cost down 28%",
      "Compliance checks automated in CI",
    ],
  },
  {
    slug: "dispatch-platform-for-drivers",
    tag: "Logistics",
    title: "A dispatch platform drivers learned in a day",
    result: "Rolled out to 1,200 drivers in six weeks",
    src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80",
    client: "National logistics operator",
    timeline: "6 months",
    scope: "Mobile · UI/UX · Cloud",
    challenge:
      "Dispatchers juggled three tools and a phone; drivers worked from printed manifests. Every schedule change meant calls, and every call meant delay.",
    approach:
      "We shadowed dispatchers and drivers for two weeks before designing anything. The result was one dispatch board and a driver app simple enough to learn on the first shift — tested in depots, not meeting rooms.",
    outcome:
      "Rollout to 1,200 drivers took six weeks. Training now takes under a day, and failed first-attempt deliveries dropped 18% in the first quarter.",
    highlights: [
      "1,200 drivers onboarded in six weeks",
      "Training time: under one day",
      "Failed first-attempt deliveries down 18%",
      "Paper manifests eliminated",
    ],
  },
  {
    slug: "ai-intake-assistant-for-clinics",
    tag: "Healthcare",
    title: "An AI intake assistant for a clinic network",
    result: "Admin time down 30% in three months",
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80",
    client: "Multi-site clinic network",
    timeline: "9 months",
    scope: "AI & data · Custom software",
    challenge:
      "Front-desk staff at a growing clinic network spent hours a day transcribing intake forms and chasing missing details — time that didn't scale with new locations.",
    approach:
      "We built an AI intake assistant grounded in the network's own protocols: it drafts structured intake records from patient input, flags gaps, and always routes to a human for review. Privacy was designed in from the first sketch.",
    outcome:
      "Within three months, administrative time per patient dropped 30%. Clinicians review rather than transcribe, and patients report a smoother check-in.",
    highlights: [
      "Admin time down 30% in 3 months",
      "92% patient satisfaction with intake",
      "Human review on every record",
      "Zero data incidents — externally audited",
    ],
  },
];

export const contactTopics = [
  "General enquiry",
  "Custom software development",
  "Web & mobile apps",
  "Cloud & DevOps",
  "AI & data solutions",
  "IT consulting & strategy",
  "UI/UX design",
  "Managed IT & support",
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
