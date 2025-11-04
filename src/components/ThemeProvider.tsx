'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { AVAILABLE_THEMES } from '@/utils/themes';

type Theme = string;

interface ThemeContextProps {
   theme: Theme;
   setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

const DEFAULT_THEME = 'light';

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
   const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);

   useEffect(() => {
      const storedTheme = localStorage.getItem('theme') as Theme;
      if (storedTheme && AVAILABLE_THEMES.includes(storedTheme)) {
         setThemeState(storedTheme);
         document.documentElement.setAttribute('data-theme', storedTheme);
      } else {
         document.documentElement.setAttribute('data-theme', DEFAULT_THEME);
      }
   }, []);

   const setTheme = (newTheme: Theme) => {
      setThemeState(newTheme);
      localStorage.setItem('theme', newTheme);
      document.documentElement.setAttribute('data-theme', newTheme);
   };

   return (
      <ThemeContext.Provider value={{ theme, setTheme }}>
         {children}
      </ThemeContext.Provider>
   );
};

export const useTheme = () => {
   const context = useContext(ThemeContext);
   if (!context) {
      throw new Error('useTheme must be used within a ThemeProvider');
   }
   return context;
};
