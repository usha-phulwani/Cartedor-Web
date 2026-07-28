import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';
const KEY = 'cdor-theme';

function getInitial(): Theme {
  if (typeof window === 'undefined') return 'light';
  const s = localStorage.getItem(KEY);
  if (s === 'light' || s === 'dark') return s;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitial);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(KEY, theme);
  }, [theme]);

  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  return { theme, toggle };
}
