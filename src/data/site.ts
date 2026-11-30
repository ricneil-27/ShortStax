export const site = {
  name: "Short Stax Media",
  tagline: "Everything's Fine, We're Shipping on Time",
  url: "https://shortstaxmedia.com",
  email: "info@shortstaxmedia.com",
  youtube: "https://www.youtube.com/@Shortstaxmedia",
  spotify: "https://open.spotify.com/show/6wfk7fbJaRvz6dYwcxveAA",
  amazon: "https://music.amazon.com/podcasts/aa7f1270-6097-4efa-885b-b97a95009608/everythings-fine-were-shipping-on-time",
  apple: "https://podcasts.apple.com/us/podcast/everythings-fine-were-shipping-on-time/id1879886764",
  // Discord/LinkedIn shown as text on the live site with no URLs; no links
  // are invented here. Add real URLs when Ric supplies them.
};

export interface Host {
  name: string;
  player: string;
  classLine: string;
  spec: string;
  bio: string;
  photo: "hostRic" | "hostGary" | "hostLexi";
  link: string;
}

// Host copy as on the live site. Photo mapping is inferred from PDF
// extraction order only and is UNVERIFIED — confirm with Ric before cutover.
export const hosts: Host[] = [
  {
    name: "Ric Neil",
    player: "PLAYER_01 — SELECTED",
    classLine: "FOUNDER",
    spec: "AAA_PRODUCTION",
    bio: "Industry luminary with 30+ years of AAA production excellence spanning Madden NFL, Amazon Games, and EA. Ric pioneered early AI implementations in sports gaming and now leads the charge in generative AI adoption for modern studios.",
    photo: "hostRic",
    link: "https://www.linkedin.com/in/ricneil",
  },
  {
    name: "Gary Gettys",
    player: "PLAYER_02 — SELECTED",
    classLine: "FOUNDER & EMMY WINNER",
    spec: "CREATIVE_OPS",
    bio: "From CS & Testing, Product Marketing & Branding, to Production and Operations, Gary leverages cross-functional expertise to ensure successful worldwide launches. Also an avid AI music, art and video content creator.",
    photo: "hostGary",
    link: "https://www.linkedin.com/in/gary-gettys-69365b4",
  },
  {
    name: "Lexi Aleksich",
    player: "PLAYER_03 — SELECTED",
    classLine: "FOUNDER",
    spec: "OPERATIONS_AI",
    bio: "Talent manager and operations expert who leverages AI-powered systems to keep complex productions on track. Lexi ensures Short Stax Media practices what we preach, using intelligent automation for scheduling, communication, and resource optimization.",
    photo: "hostLexi",
    link: "mailto:info@shortstaxmedia.com",
  },
];

export const hero = {
  headline: "The future of development isn't humans or AI... it's humans amplified by AI",
  sub: "Bridging 30 years of AAA industry expertise with AI velocity, Short Stax Media transforms how studios ship games by combining battle-tested production wisdom with cutting-edge artificial intelligence implementation.",
};

export interface Service {
  title: string;
  cardTitle: string;
  cardBody: string;
  metric: string;
  image: "ai" | "process" | "culture";
  detailHeading: string;
  paragraphs: string[];
  loadout: string[];
}

// Service copy as on the live site (verified against the Gamma PDF backup,
// Nov 27, 2026). "OPTMIZATION" is spelled as shown on the live site.
export const services: Service[] = [
  {
    title: "AI Readiness",
    cardTitle: "Amplify: AI Readiness",
    cardBody: "AI-powered workflows that accelerate time-to-market",
    metric: "VELOCITY_BOOST: 2.1X",
    image: "ai",
    detailHeading: "Eliminate Fear & Accelerate Everything",
    paragraphs: [
      "Game development has evolved. Integrate AI tools into your workflow to expand creativity, reduce variability and accelerate time-to-market.",
      "GenAI integration for Asset Creation, Animation, Rigging, Narrative and Audio. Automated suites for Testing, QA and Live Ops. Agent assisted Marketing and Monetization.",
      "Our interactive sessions teach teams how to integrate tools like Luma, Meshy, Maximo, Scenario, ElevenLabs, Modi.ai, a1qa, Meagle, Midjourney, Claude, ChatGPT, Gemini and more.",
    ],
    loadout: ["AI READINESS", "TOOLS & PIPELINES", "WORKSHOPS"],
  },
  {
    title: "Process",
    cardTitle: "Optimize: Processes",
    cardBody: "AI-assisted project tracking, production pipelines, testing and review. Early Discord integration",
    metric: "EFFICIENCY_METRIC: ↑45%",
    image: "process",
    detailHeading: "AAA Experience + Indie Agility",
    paragraphs: [
      "Our team has shipped hundreds of millions of dollars in game revenue, managed thousands of developers, and now pioneers the integration of AI across every dimension of game production.",
      "We utilize tools like the 'Wow-F@#! Scale' process to analyze and optimize FTUEs and core loops.",
      "Learn how early Discord integration is changing how teams interact with players, building better UX and community from day one.",
    ],
    loadout: ["AI ASSISTED SPRINTS", "FTUE & CORE LOOP OPTMIZATION", "DISCORD INTEGRATION"],
  },
  {
    title: "Culture",
    cardTitle: "Transform: Culture",
    cardBody: "GenAI tool training, team building and burnout prevention",
    metric: "HEALTH_INDEX: GREEN",
    image: "culture",
    detailHeading: "The Soul of Sustainable Development",
    paragraphs: [
      "Team health is a critical component of business strategy. Mitigate financial and schedule risk, increase employee retention and maximize execution velocity.",
      "We establish or reset team cultures, break down barriers to AI adoption, optimize staffing plans and put the FUN into highly FUNctional teams.",
      "Small to large, in-house or remote, hybrid, outsource…we develop tailor-made staffing strategies to fit your needs.",
    ],
    loadout: ["BURNOUT PREVENTION", "SKILLS TRAINING", "HYBRID ORG SOLUTIONS"],
  },
];

export const podcastIntro =
  "The podcast where 30 years of AAA wisdom meets AI innovation. Hear the unfiltered stories behind your favorite games from the creators who built them. And learn how they're implementing AI solutions into their current workflows.";

export const events = {
  gdc: "We're launched our Development Consulting Services and Everything's Fine We're Shipping on Time Podcast. Schedule time now to discuss how Short Stax Media can help accelerate your company, your projects and your teams.",
};

export const pastEngagements = [
  {
    title: "It's in the Game — Amazon Video Series",
    body: "Featured expert on AI in entertainment, discussing machine learning applications in interactive storytelling. Video: It's in the Game: Madden NFL - Season 1.",
    image: "madden" as const,
    link: "https://www.youtube.com/watch?v=B8aaMsIERRQ",
    linkLabel: "Watch the trailer",
  },
  {
    title: "BEAMABLE with Jon Radoff",
    body: "Building the Future: Ric Neil on Games, GenAI… Ric Neil's career spans some of the most iconic studios in the industry — Electronic Arts, Konami, and more.",
    image: "beamable" as const,
    link: "https://www.youtube.com/watch?v=_mMnJNpQ_v4",
    linkLabel: "Watch the interview",
  },
  {
    title: "Boss Rush 2024",
    body: "Boss Rush — Weekly Game Industry News.",
    image: "bossrush" as const,
    link: "https://bossrush.net/",
    linkLabel: "Visit Boss Rush",
  },
  {
    title: "Noctua Interactive",
    body: "Meet Noctua Interactive and their game-changer. See the origin story of Noctua Interactive, changing computer gaming production with all new players.",
    image: "noctua" as const,
    link: "https://www.noctuainteractive.com/",
    linkLabel: "Visit Noctua Interactive",
  },
];

// Engaging Topics as on the live site (bulleted list in the podcast section).
export const topics = [
  "AAA titles — The Sims, LOTR, Star Wars, EA SPORTS, Madden, CityVille, World of Tanks, Tiger Woods and more",
  "AI workflows",
  "Founder, Insider and Origin stories",
  "Career advice for up-and-coming creators",
  "Tales from the roots of the industry to today",
];
