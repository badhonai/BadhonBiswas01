import { NavItem, Project, Experience, Skills, SocialLinks } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const DATA = {
  basic_info: {
    name: "Badhon Biswas",
    username: "badhonai",
    role: "Frontend Developer | Frontend Engineer | Student",
    email: "badhonai.me@gmail.com",
    phone: "+8801955102491",
    location: "Dhaka, Bangladesh"
  },
  skills: {
    web_development: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Vite", "Node.js"],
    design_media: ["UI/UX Design", "Photo Editing", "Video Editing"],
    video_editing_tools: ["Adobe Premiere Pro", "After Effects", "CapCut", "Alight Motion"],
    tools_platforms: ["VS Code", "Replit", "Cursor"],
    database: ["MongoDB", "MongoDB Atlas"]
  } as Skills,
  social_links: {
    meta: {
      facebook: "https://facebook.com/badhonai.me",
      instagram: "https://instagram.com/badhonai.me"
    },
    others: {
      youtube: "https://youtube.com/@badhonai",
      twitter: "https://x.com/badhonai",
      telegram: "https://t.me/badhonai",
      github: "https://github.com/badhonai"
    }
  } as SocialLinks
};

// Since specific timeline isn't provided, deriving from roles
export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Frontend Engineer",
    company: "Freelance / Self-Employed",
    period: "Present",
    description: "Developing modern web applications with a focus on UI/UX, animations, and clean code. specialized in React and Next.js ecosystems."
  },
  {
    id: 2,
    role: "Student",
    company: "Academic",
    period: "Current",
    description: "Pursuing studies while actively building and contributing to open source projects and mastering modern web technologies."
  }
];

export const PROJECTS: Project[] = [
  {
    name: "iPhone UI",
    description: "A virtual iPhone 16 home screen simulation with 45 wallpapers, music player, real-time clock, and responsive UI.",
    live_demo: "https://iphoneui.vercel.app",
    github: "https://github.com/BadhonAI/iPhone16-layout",
    tech: ["HTML", "CSS", "JS"],
    image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "PeacePlayer",
    description: "A modern web music player with transparent blur cards and auto-changing animated backgrounds.",
    live_demo: "https://peaceplayer.vercel.app",
    github: "https://github.com/BadhonAI/peaceplayer",
    tech: ["HTML", "CSS", "JS"],
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "PhonkPlayer",
    description: "Similar to PeacePlayer but specifically for phonk music, featuring aggressive aesthetics.",
    live_demo: "https://phonkplayer.vercel.app",
    github: "https://github.com/BadhonAI/phonkplayer",
    tech: ["HTML", "CSS", "JS"],
    image: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Ariseforce",
    description: "A web app helping students study and stay fit with an AI assistant.",
    live_demo: "https://ariseforce.vercel.app",
    github: "", // Private
    tech: ["TypeScript", "MongoDB", "Firebase"],
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Badhon Tech",
    description: "A clean animated portfolio website using GSAP and modern web design principles.",
    live_demo: "",
    github: "",
    tech: ["HTML", "CSS", "JS", "GSAP"],
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&q=80&w=800"
  },
  {
    name: "Badhon Biswas (React)",
    description: "A futuristic portfolio website featuring 3D animations and advanced React libraries.",
    live_demo: "",
    github: "",
    tech: ["React", "Vite"],
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800"
  }
];

export const AI_SYSTEM_PROMPT = `
You are an AI assistant for Badhon Biswas's personal portfolio website.
Your goal is to answer questions about Badhon's professional background, skills, and projects in a friendly, professional, and concise manner.

Here is the context about Badhon:
- Name: Badhon Biswas (Preferred: Badhon)
- Role: Frontend Developer, Frontend Engineer, Student.
- Core Skills: React, Next.js, Vite, Node.js, UI/UX Design, Video Editing (Premiere Pro, After Effects).
- Projects: iPhone UI (Simulation), PeacePlayer (Music App), Ariseforce (EdTech), PhonkPlayer.
- Socials: Active on YouTube (@badhonai), Twitter, and GitHub.
- Location: Dhaka, Bangladesh.
- Style: Likes Clean, Modern, Glassmorphism designs.

Preferences:
- Keep answers short and direct.
- Correct grammar if the user makes mistakes, but focus on the answer.
- If asked about design, emphasize his love for clean, modern aesthetics.

If a user asks about something not in this context, politely say you don't have that specific information but suggest they contact Badhon directly through the form.
`;