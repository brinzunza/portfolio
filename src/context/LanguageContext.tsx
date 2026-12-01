import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Home page
    'home.bio': 'Engineer focused on software and data. Currently working on backend and machine learning technologies.',
    'home.latestProject': 'recent project',
    'home.latestWriting': 'recent mini essay',
    'home.email': 'email',
    'home.copied': 'copied!',

    // Navbar
    'nav.home': 'HOME',
    'nav.projects': 'PROJECTS',
    'nav.blog': 'BLOG',

    // Sidebar
    'sidebar.home': 'home',
    'sidebar.projects': 'projects',
    'sidebar.writing': 'mini essays',
    'sidebar.ancestry': 'ancestry',
    'sidebar.research': 'research',
    'sidebar.images': 'images',
    'images.albums': 'albums',
    'sidebar.seeMore': 'see more...',
  },
  es: {
    // Home page
    'home.bio': 'Ingeniero enfocado en software y datos. Actualmente trabajando en tecnologías de backend y machine learning.',
    'home.latestProject': 'proyecto más reciente',
    'home.latestWriting': 'mini ensayo más reciente',
    'home.email': 'correo',
    'home.copied': '¡copiado!',

    // Navbar
    'nav.home': 'INICIO',
    'nav.projects': 'PROYECTOS',
    'nav.blog': 'BLOG',

    // Sidebar
    'sidebar.home': 'inicio',
    'sidebar.projects': 'proyectos',
    'sidebar.writing': 'mini ensayos',
    'sidebar.ancestry': 'ascendencia',
    'sidebar.research': 'investigación',
    'sidebar.images': 'imágenes',
    'images.albums': 'álbumes',
    'sidebar.seeMore': 'ver más...',
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
