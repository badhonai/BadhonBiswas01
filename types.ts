export interface Project {
  name: string;
  description: string;
  tech: string[];
  live_demo?: string;
  github?: string;
  image?: string; // Optional since JSON didn't have it, but useful for UI
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface SocialLinks {
  meta: {
    facebook: string;
    instagram: string;
  };
  others: {
    youtube: string;
    twitter: string;
    telegram: string;
    github: string;
  };
}

export interface Skills {
  web_development: string[];
  design_media: string[];
  video_editing_tools: string[];
  tools_platforms: string[];
  database: string[];
}