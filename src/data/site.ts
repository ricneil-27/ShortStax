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
  role: string;
  spec: string;
  bio: string;
  photo: "hostRic" | "hostGary" | "hostLexi";
}

// Host bios as on the live site. Photo mapping is inferred from PDF
// extraction order only and is UNVERIFIED — confirm with Ric before cutover.
export const hosts: Host[] = [
  {
    name: "Ric Neil",
    role: "Founder",
    spec: "AAA Production",
    bio: "Industry luminary with 30+ years of AAA production excellence spanning Madden NFL, Amazon Games, and EA. Ric pioneered early AI implementations in sports gaming and now leads the charge in generative AI adoption for modern studios.",
    photo: "hostRic",
  },
  {
    name: "Gary Gettys",
    role: "Founder & Emmy Winner",
    spec: "Creative Ops",
    bio: "From CS & Testing, Product Marketing & Branding, to Production and Operations, Gary leverages cross-functional expertise to ensure successful worldwide launches. Also an avid AI music, art and video content creator.",
    photo: "hostGary",
  },
  {
    name: "Lexi Aleksich",
    role: "Founder",
    spec: "Operations & AI",
    bio: "Talent manager and operations expert who leverages AI-powered systems to keep complex productions on track. Lexi ensures Short Stax Media practices what we preach, using intelligent automation for scheduling, communication, and resource optimization.",
    photo: "hostLexi",
  },
];

export const hero = {
  headline: "The future of development isn't humans or AI... it's humans amplified by AI",
  sub: "Next-Gen Development Consulting — Bridging 30 years of AAA industry expertise with AI velocity, Short Stax Media transforms how studios work.",
  stats: [
    { label: "Amplify: AI Readiness", value: "2.1x velocity boost" },
    { label: "Optimize: Processes", value: "Efficiency up 45%" },
    { label: "Transform: Culture", value: "Health index: green" },
  ],
};

export const services = [
  {
    title: "AI Readiness",
    headline: "Eliminate Fear & Accelerate Everything",
    body: "GenAI for asset creation, animation, rigging, narrative and audio — with tools like Luma, Meshy, Maximo, Scenario and ElevenLabs.",
  },
  {
    title: "Process",
    headline: "AAA Experience + Indie Agility",
    body: "Our 'Wow-F@#! Scale' process analyzes and optimizes FTUEs and core loops, with early Discord integration to keep players in the loop.",
  },
  {
    title: "Culture",
    headline: "The Soul of Sustainable Development",
    body: "Burnout prevention, skills training and hybrid org solutions — because teams that ship on time are teams that last.",
  },
];

export const events = {
  gdc: "GDC 2026 — We launched our Development Consulting Services and the Everything's Fine, We're Shipping on Time podcast. Schedule time now to discuss how Short Stax Media can help accelerate your company and your product.",
};

export const pastEngagements = [
  {
    title: "It's in the Game — Amazon Video Series",
    body: "Featured expert on AI in entertainment, discussing machine learning applications in interactive storytelling. Video: It's in the Game: Madden NFL - Season 1.",
    image: "madden" as const,
  },
  {
    title: "Boss Rush 2024",
    body: "",
    image: "bossrush" as const,
  },
  {
    title: "BEAMABLE with Jon Radoff",
    body: "",
    image: null,
  },
  {
    title: "Noctua Interactive",
    body: "",
    image: null,
  },
];

export const topics = [
  "The Sims", "LOTR", "Star Wars", "EA SPORTS", "Madden", "CityVille",
  "World of Tanks", "Tiger Woods", "AI workflows", "Founder, Insider and Origin stories",
  "Career advice", "Tales from the roots of the industry to today",
];
