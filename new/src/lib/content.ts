/**
 * Single source of truth for site copy.
 * Everything here is either supplied by Iyas or verified from iyasdigic.com.
 * Items marked `placeholder: true` must be replaced with real material before launch.
 */

export const profile = {
  name: "Iyas Ali KC",
  role: "Freelance Digital Marketer",
  location: "Palakkad, Kerala, India",
  email: "iyaskanichirakkal.y@gmail.com",
  phoneDisplay: "+91 77366 70950",
  phoneHref: "tel:+917736670950",
};

export const hero = {
  headline: ["Make ideas.", "Move brands."],
  support:
    "I'm Iyas Ali KC, a freelance digital marketer combining creative thinking, strategic marketing and digital experiences to help businesses grow.",
  primaryCta: "Explore selected work",
  secondaryCta: "Let's connect",
};

export const about = {
  headline: "The thinking behind the creation.",
  intro:
    "I sit where business sense meets creative production. A commerce degree taught me how companies make decisions; training in content and digital marketing taught me how audiences make theirs.",
  body: [
    "My work connects the two: strategy that starts from the business goal, creative that earns attention, and execution across search, social, paid media, video and the web.",
    "I plan campaigns, edit the video, write the content and build the pages myself, so the idea stays intact from first brief to final placement.",
  ],
  pillars: [
    { k: "Business understanding", v: "Commerce and computer applications background" },
    { k: "Creative thinking", v: "Video, design and content production" },
    { k: "Marketing knowledge", v: "Search, social and paid media" },
    { k: "Digital execution", v: "Campaigns, websites and reporting" },
  ],
};

export type Service = {
  n: string;
  title: string;
  purpose: string;
  value: string;
  tags: string[];
};

export const services: Service[] = [
  {
    n: "01",
    title: "Social Media Marketing",
    purpose: "Build a brand people recognise and return to.",
    value:
      "Content calendars, platform-native creative and community management planned around what the business needs the audience to do next.",
    tags: ["Instagram", "Facebook", "LinkedIn", "Content calendars"],
  },
  {
    n: "02",
    title: "Search Engine Optimization",
    purpose: "Be found at the moment of intent.",
    value:
      "Keyword research, on-page structure and content that answers real searches, so organic visibility compounds over time.",
    tags: ["Keyword research", "On-page", "Local SEO", "Search Console"],
  },
  {
    n: "03",
    title: "Search Engine Marketing",
    purpose: "Turn search demand into enquiries.",
    value:
      "Paid and organic search planned together, so budget goes to the queries organic results cannot yet win.",
    tags: ["Paid search", "Landing pages", "Query strategy"],
  },
  {
    n: "04",
    title: "Google Ads",
    purpose: "Spend that is accountable to a goal.",
    value:
      "Search, display and video campaigns structured around clear conversion tracking and tuned from the data, not from guesswork.",
    tags: ["Search", "Display", "YouTube", "Conversion tracking"],
  },
  {
    n: "05",
    title: "Meta Ads",
    purpose: "Reach the right people with the right creative.",
    value:
      "Audience planning, creative testing and retargeting across Facebook and Instagram, managed in Meta Ads Manager.",
    tags: ["Audiences", "Creative testing", "Retargeting"],
  },
  {
    n: "06",
    title: "Content Marketing",
    purpose: "Earn attention instead of renting it.",
    value:
      "Articles, captions and campaign copy written for the customer first, shaped to support search and social goals.",
    tags: ["Copywriting", "Blogs", "Campaign copy"],
  },
  {
    n: "07",
    title: "Video Editing",
    purpose: "Stories that hold attention past the first second.",
    value:
      "Reels, ads and brand films cut in Premiere Pro with motion in After Effects, paced for the platform they run on.",
    tags: ["Reels", "Ad edits", "Motion graphics"],
  },
  {
    n: "08",
    title: "Website Designing",
    purpose: "A digital home that converts visits into action.",
    value:
      "Clear structure, considered design and fast, search-friendly pages that give every campaign somewhere to land.",
    tags: ["Web design", "Landing pages", "WordPress"],
  },
];

export const workCategories = [
  "All",
  "Social Media Campaigns",
  "Advertising Creatives",
  "Video Editing",
  "Website Designing",
  "Content Marketing",
  "Creative Campaigns",
] as const;

export type Project = {
  slug: string;
  client: string;
  title: string;
  categories: (typeof workCategories)[number][];
  year: string;
  scope: string;
  /** Real image paths under /public. Empty = show a labelled placeholder plate. */
  images: string[];
  placeholder: boolean;
  caseStudy: { brief: string; approach: string; deliverables: string[]; outcome: string };
};

const TO_ADD = "To be added by Iyas.";

export const projects: Project[] = [
  {
    slug: "rr-concierge",
    client: "RR Concierge",
    title: "Creative & advertising work",
    categories: ["Advertising Creatives", "Social Media Campaigns", "Creative Campaigns"],
    year: "—",
    scope: "Advertising creatives and social media creative",
    images: [],
    placeholder: true,
    caseStudy: { brief: TO_ADD, approach: TO_ADD, deliverables: [], outcome: TO_ADD },
  },
  {
    slug: "nifty-waters",
    client: "Nifty Waters",
    title: "Website & product creative",
    categories: ["Website Designing", "Advertising Creatives", "Content Marketing"],
    year: "—",
    scope: "Website design and product creatives",
    images: [],
    placeholder: true,
    caseStudy: { brief: TO_ADD, approach: TO_ADD, deliverables: [], outcome: TO_ADD },
  },
  {
    slug: "video-showcase",
    client: "Open slot",
    title: "Video editing showcase",
    categories: ["Video Editing", "Social Media Campaigns"],
    year: "—",
    scope: "Reserved for a video editing project",
    images: [],
    placeholder: true,
    caseStudy: { brief: TO_ADD, approach: TO_ADD, deliverables: [], outcome: TO_ADD },
  },
];

export const tools = [
  { name: "Adobe Premiere Pro", short: "Pr", use: "Video editing" },
  { name: "Adobe After Effects", short: "Ae", use: "Motion graphics" },
  { name: "Adobe Photoshop", short: "Ps", use: "Image & ad design" },
  { name: "Canva", short: "Canva", use: "Social creative" },
  { name: "Google Ads", short: "Google Ads", use: "Search & display campaigns" },
  { name: "Meta Ads Manager", short: "Meta", use: "Facebook & Instagram ads" },
] as const;

export const timeline = [
  {
    year: "2022",
    title: "Higher Secondary Education",
    org: "Assabah Arts and Science College",
    note: "Built communication, analytical and creative foundations.",
  },
  {
    year: "2022 — 2025",
    title: "B.Com in Computer Applications",
    org: "University of Calicut",
    note: "Business, finance and computing: the commercial lens behind every campaign.",
  },
  {
    year: "2025",
    title: "Content Marketing",
    org: "Desgro Media, Calicut",
    note: "Content strategy, writing for audiences and platform-led storytelling.",
  },
  {
    year: "2026",
    title: "Digital Marketing",
    org: "Root Media Internationals",
    note: "Digital marketing, video editing, content creation and media production.",
  },
];

export const process = [
  { n: "01", t: "Discover", d: "Understand the business, the audience and the competition before touching a single channel." },
  { n: "02", t: "Strategize", d: "Choose the channels, messages and measures of success that fit the goal and the budget." },
  { n: "03", t: "Create", d: "Produce the content, video, ads and pages, keeping one idea consistent everywhere." },
  { n: "04", t: "Optimize", d: "Read the data, keep what works, change what doesn't, and report it plainly." },
];

/** Verbatim from iyasdigic.com testimonials. */
export const testimonials = [
  {
    quote:
      "Working with Iyas was an absolute pleasure. His dedication, attention to detail, and commitment to excellence truly set him apart.",
    name: "Rifa K",
    role: "Digital Marketing Mentor",
    photo: "/images/testimonials/rifa.webp",
  },
  {
    quote:
      "Iyas is reliable, hardworking, and positive, consistently delivering great results while supporting others.",
    name: "Sanandh",
    role: "Digital Marketer",
    photo: "/images/testimonials/rdx.webp",
  },
];

export const projectTypes = [
  "Social media marketing",
  "SEO / SEM",
  "Google or Meta ads",
  "Content marketing",
  "Video editing",
  "Website design",
  "Something else",
];
