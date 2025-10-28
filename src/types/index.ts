// Tipos principales para el portafolio

export interface UserConfig {
  personal: PersonalInfo;
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  chatbot: ChatbotConfig;
}

export interface PersonalInfo {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  profileImage: string;
  socialLinks: SocialLinks;
}

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
  instagram?: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'soft' | 'database';
  level: number;
  icon: string;
}

export interface Experience {
  company: string;
  position: string;
  startDate: string;
  endDate: string | 'present';
  description: string;
  achievements: string[];
  logo?: string;
  location?: string;
  website?: string;
  technologies?: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  image: string;
  category: string;
  featured: boolean;
}

export interface ChatbotConfig {
  enabled: boolean;
  systemPrompt: string;
  apiKey: string;
}

// Tipos para contextos
export interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export interface LanguageContextType {
  language: 'es' | 'en';
  setLanguage: (lang: 'es' | 'en') => void;
  t: (key: string) => string;
}

export interface ChatContextType {
  messages: ChatMessage[];
  isLoading: boolean;
  sendMessage: (message: string) => Promise<void>;
  clearChat: () => void;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Tipos para traducciones
export interface Translations {
  es: TranslationKeys;
  en: TranslationKeys;
}

export interface TranslationKeys {
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
  };
  hero: {
    greeting: string;
    description: string;
    cta: string;
    downloadCV: string;
  };
  about: {
    title: string;
    subtitle: string;
  };
  skills: {
    title: string;
    subtitle: string;
    frontend: string;
    backend: string;
    tools: string;
    soft: string;
  };
  experience: {
    title: string;
    subtitle: string;
    present: string;
  };
  projects: {
    title: string;
    subtitle: string;
    all: string;
    viewDemo: string;
    viewCode: string;
    featured: string;
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjectPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      send: string;
    };
  };
  chat: {
    title: string;
    placeholder: string;
    send: string;
    clear: string;
    typing: string;
    error: string;
    suggestions: {
      experience: string;
      skills: string;
      projects: string;
      contact: string;
    };
  };
  theme: {
    light: string;
    dark: string;
  };
}