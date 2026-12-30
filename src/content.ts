// Every fact comes from portfolio-reference/CONTENT.md. Its TODO items are left out here, so they stay hidden:
// internship dates and location, CGPA, iCell teammates, a Vector number, chess link, "why does a civil engineer write software".
import type { TimeOfDay } from "./scene/palette";

export type SectionId =
  | "hi" | "who" | "do" | "icell" | "vector" | "biscript" | "stack" | "hobbies" | "questions" | "contact";

/** `hour` is on a 24-hour clock and passes 24 for the next morning. */
export type Moment = { id: SectionId; time: TimeOfDay; hour: number };

export const day: Moment[] = [
  { id: "hi", time: "morning", hour: 6.5 },
  { id: "who", time: "morning", hour: 9 },
  { id: "do", time: "noon", hour: 12 },
  { id: "icell", time: "noon", hour: 14 },
  { id: "vector", time: "gold", hour: 16 },
  { id: "biscript", time: "gold", hour: 17.2 },
  { id: "stack", time: "dusk", hour: 18.8 },
  { id: "hobbies", time: "night", hour: 21.5 },
  { id: "questions", time: "night", hour: 23.6 },
  { id: "contact", time: "dawn", hour: 29.6 },
];

export const name = "Krish Gautam";

export const nav: { label: string; to: SectionId }[] = [
  { label: "Projects", to: "icell" },
  { label: "Stack", to: "stack" },
  { label: "Contact", to: "contact" },
];

export const links = {
  email: "mailto:krishprvt@gmail.com",
  linkedin: "https://www.linkedin.com/in/krish-gautam-4662b7334/",
  github: "https://github.com/Krish-Gautam",
  // Résumé: the PDF shows a phone number and roll number, so it waits for Krish's OK.
};

export type Copy = { heading: string; body: string[] };

export const intro: Copy = {
  heading: "Hi, I’m Krish.",
  body: ["I study civil engineering and build web apps. Scroll down and walk through a day with me."],
};

export const who: Copy = {
  heading: "Engineer by degree, developer by choice",
  body: [
    "I’m a third-year student at NIT Kurukshetra and co-head of the tech team at our Innovation Cell.",
    "I’m looking for a software internship.",
  ],
};

export const what: Copy = {
  heading: "I build things that have to hold up",
  body: [
    "In class, that means bridges. The rest of the time it means web apps, backends and AI features.",
    "The bridge below is real maths. As I cross, blue parts are being pulled and red parts are being squeezed.",
  ],
};

export type Project = Copy & { id: SectionId; href: string; cta: string; tech?: string[] };

export const projects: Project[] = [
  {
    id: "icell",
    heading: "Innovation Cell",
    href: "https://icell-nitkkr-three.vercel.app/",
    cta: "Visit the iCell site",
    body: [
      "The official website of our Innovation Cell at NIT Kurukshetra, with events, a gallery, newsletters and accounts.",
      "A team project. I led the team, wrote most of the backend, and designed the home page and theme.",
    ],
    tech: ["React", "TypeScript", "Tailwind", "Motion", "Node.js", "Express", "MongoDB"],
  },
  {
    id: "vector",
    heading: "Vector",
    href: "https://vectorai.me",
    cta: "Visit Vector",
    body: [
      "Turns one goal into a plan you can follow, with phases, daily tasks and a small group to do it with.",
      "Plans are stored as fractions, so one saved plan can stretch to fit any deadline without asking the AI again.",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind", "Motion", "Node.js", "Express", "Supabase", "pgvector", "OpenAI", "Groq"],
  },
  {
    id: "biscript",
    heading: "BiScript",
    href: "https://biscript.vercel.app",
    cta: "Visit BiScript",
    body: [
      "A coding platform where you solve challenges and run C++, Java and Python in the browser.",
      "Built with Next.js, Express and MongoDB. More than 70 people have used it.",
    ],
  },
];

export const stack: { heading: string; groups: { name: string; items: string[] }[] } = {
  heading: "What I build with",
  groups: [
    { name: "Languages", items: ["C++", "TypeScript", "JavaScript", "Python", "C"] },
    { name: "Web", items: ["React", "Next.js", "Node.js", "Express"] },
    { name: "Data", items: ["PostgreSQL", "Supabase", "MongoDB"] },
    { name: "AI", items: ["LLM apps", "RAG", "Vector search"] },
  ],
};

export type Hobby = { name: string; line: string; detail?: string };

export const hobbies: { heading: string; hint: string; items: Hobby[] } = {
  heading: "After hours",
  hint: "Tap a window to turn the light on.",
  items: [
    { name: "Anime", line: "One more episode.", detail: "Favourite series: One Piece" },
    { name: "Story and hard PC games", line: "Good plots, difficult bosses.", detail: "Favourite game: Red Dead Redemption 2" },
    { name: "PUBG and Valorant", line: "Competitive, headset on.", detail: "Rank: Conqueror, season 18" },
    { name: "Chess", line: "The quiet one." },
  ],
};

export const questions: { heading: string; items: { q: string; a: string }[] } = {
  heading: "Questions and answers",
  items: [
    { q: "What are you looking for?", a: "A software internship where I can work on real products." },
    {
      q: "Which project should I open first?",
      a: "Vector. It is live, and it has the most interesting engineering behind it.",
    },
    {
      q: "What did you do on the iCell website?",
      a: "I led the team, wrote most of the backend, and designed the home page and theme.",
    },
    {
      q: "How does Vector save on AI calls?",
      a: "It stores each plan as fractions of the total time. The same plan can then be reused for a different deadline.",
    },
  ],
};

export const contact = { heading: ["Say hello.", "It’s a new day."] };
