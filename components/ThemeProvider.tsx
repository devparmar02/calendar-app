'use client';

import { useEffect } from 'react';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Apply saved theme on mount to prevent flash
    const saved = localStorage.getItem('cal_dark_mode');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved !== null ? saved === 'true' : systemDark;
    const html = document.documentElement;

    html.classList.remove('dark', 'light');
    html.classList.add(isDark ? 'dark' : 'light');
  }, []);

  return children;
}
