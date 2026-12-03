'use client';
import { useCallback, useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type ThemeMode = 'light' | 'dark';
const STORAGE_KEY = 'noreva-theme';

function applyTheme(mode: ThemeMode) {
  document.documentElement.classList.toggle('dark', mode === 'dark');
  document.documentElement.style.colorScheme = mode;
}

export function ThemeToggle({ locale = 'fa' }: { locale?: 'fa' | 'en' }) {
  const [isDark, setIsDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const initial: ThemeMode = stored === 'dark' || stored === 'light'
      ? stored
      : (media.matches ? 'dark' : 'light');
    applyTheme(initial);
    setIsDark(initial === 'dark');
    setReady(true);

    const onSystemChange = (event: MediaQueryListEvent) => {
      const preference = window.localStorage.getItem(STORAGE_KEY);
      if (preference === 'dark' || preference === 'light') return;
      const next = event.matches ? 'dark' : 'light';
      applyTheme(next);
      setIsDark(next === 'dark');
    };
    media.addEventListener('change', onSystemChange);
    return () => media.removeEventListener('change', onSystemChange);
  }, []);

  const toggle = useCallback(() => {
    const next: ThemeMode = isDark ? 'light' : 'dark';
    window.localStorage.setItem(STORAGE_KEY, next);
    applyTheme(next);
    setIsDark(next === 'dark');
  }, [isDark]);

  const label = locale === 'fa'
    ? (isDark ? 'تغییر به پوسته روشن' : 'تغییر به پوسته تیره')
    : (isDark ? 'Switch to light theme' : 'Switch to dark theme');

  return (
    <button className="icon-button theme-toggle" type="button" onClick={toggle} aria-label={label} title={label} disabled={!ready}>
      {isDark ? <Sun size={17} strokeWidth={1.7}/> : <Moon size={17} strokeWidth={1.7}/>}
    </button>
  );
}
