import { useEffect } from 'react';
import { useAppStore } from '@/stores/appStore';

export function useTheme() {
  const { theme, setTheme } = useAppStore();

  useEffect(() => {
    const root = document.documentElement;
    
    if (theme.mode === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const updateTheme = (e: MediaQueryListEvent) => {
        root.classList.toggle('dark', e.matches);
      };
      
      // Set initial theme
      root.classList.toggle('dark', mediaQuery.matches);
      
      // Listen for changes
      mediaQuery.addEventListener('change', updateTheme);
      return () => mediaQuery.removeEventListener('change', updateTheme);
    } else {
      root.classList.toggle('dark', theme.mode === 'dark');
    }
  }, [theme.mode]);

  const toggleTheme = () => {
    const nextMode = theme.mode === 'light' ? 'dark' : 'light';
    setTheme(nextMode);
  };

  return {
    theme: theme.mode,
    setTheme,
    toggleTheme,
    isDark: theme.mode === 'dark' || (theme.mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches),
  };
}