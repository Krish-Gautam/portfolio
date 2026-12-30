// Every fact on the site. Missing facts are left out here, so they stay hidden:
// internship dates and location, CGPA, iCell teammates, a Vector number, chess link, "why does a civil engineer write software".

export const name = "Krish Gautam";

export const email = "krishprvt@gmail.com";

export const links = {
  linkedin: "https://www.linkedin.com/in/krish-gautam-4662b7334/",
  github: "https://github.com/Krish-Gautam",
  // Résumé: the PDF shows a phone number and roll number, so it waits for a clean version from Krish.
};

export const intro = {
  line: "Full-stack developer and civil engineering student at NIT Kurukshetra.",
  goal: "Looking for a software internship.",
  search: "Search my work, or ask a question",
};

export const about = {
  heading: "Engineer by degree, developer by choice",
  body: "I’m a third-year student at NIT Kurukshetra and co-head of the tech team at our Innovation Cell. I build web apps, backends and AI features.",
  rows: [
    { what: "B.Tech in Civil Engineering", where: "NIT Kurukshetra", when: "2024 to 2028" },
    { what: "Co-head of the tech team", where: "Innovation Cell, NIT Kurukshetra" },
  ],
};

export type Project = {
  id: "vector" | "biscript" | "icell";
  name: string;
  color: string;
  href: string;
  cta: string;
  body: string[];
  /** For the tech stack section and search. The projects section never lists it. */
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "vector",
    name: "Vector",
    color: "#5B73FF",
    href: "https://vectorai.me",
    cta: "Open Vector",
    body: [
      "Turns one goal into a plan you can follow, with phases, daily tasks and a small group to do it with.",
      "Plans are stored as fractions, so one saved plan can stretch to fit any deadline without asking the AI again.",
    ],
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Motion", "Node.js", "Express", "Supabase", "pgvector", "OpenAI", "Groq"],
  },
  {
    id: "biscript",
    name: "BiScript",
    color: "#3DDC97",
    href: "https://biscript.vercel.app",
    cta: "Open BiScript",
    body: [
      "A coding platform where you solve challenges and run C++, Java and Python in the browser.",
      "More than 70 people have used it.",
    ],
    tech: ["React", "Next.js", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Piston"],
  },
  {
    id: "icell",
    name: "Innovation Cell",
    color: "#F5B400",
    href: "https://icell-nitkkr-three.vercel.app/",
    cta: "Open the iCell site",
    body: [
      "The official website of our Innovation Cell at NIT Kurukshetra, with events, a gallery, newsletters and accounts.",
      "A team project. I led the team, wrote most of the backend, and designed the home page and theme.",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Motion", "Node.js", "Express", "MongoDB"],
  },
];

/** How Vector stores a plan: each phase is a share of the total time. */
export const planPhases = [0.37, 0.21, 0.21, 0.21];

export const stack = {
  heading: "What I build with",
  groups: [
    { name: "Languages", items: ["C++", "TypeScript", "JavaScript", "Python", "C"] },
    { name: "Web", items: ["React", "Next.js", "Tailwind CSS", "Motion", "Node.js", "Express", "Piston"] },
    { name: "Data", items: ["PostgreSQL", "Supabase", "pgvector", "MongoDB"] },
    { name: "AI", items: ["LLM apps", "RAG", "Vector search", "OpenAI", "Groq"] },
  ],
};

/** Skills that a project's tech list names by product instead. */
const listedAs: Record<string, string> = {
  PostgreSQL: "pgvector",
  "LLM apps": "OpenAI",
  "Vector search": "pgvector",
};

export const projectsUsing = (skill: string) =>
  projects.filter(({ tech }) => tech.includes(listedAs[skill] ?? skill));

export const hobbies = {
  heading: "After hours",
  chess: { name: "Chess", line: "The quiet one." },
  shooters: { name: "PUBG and Valorant", line: "Competitive, headset on. PUBG rank: Conqueror, season 18." },
  favourites: [
    { name: "Anime", line: "One more episode. My favourite series:", favourite: "One Piece" },
    { name: "Story and hard PC games", line: "Good plots, difficult bosses. My favourite game:", favourite: "Red Dead Redemption 2" },
  ],
};

export const questions = [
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
];

export const contact = { heading: "Let’s build something." };
