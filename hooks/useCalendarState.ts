import { useState, useEffect, useCallback } from 'react';
import { addMonths, subMonths, isBefore, isSameDay } from 'date-fns';
import { MONTH_IMAGES } from '../constants/mockImages';

export function useCalendarState() {
  const [viewDate, setViewDate] = useState<Date>(new Date());
  const [rangeStart, setRangeStart] = useState<Date | null>(null);
  const [rangeEnd, setRangeEnd] = useState<Date | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  const applyTheme = useCallback((date: Date) => {
    const palette = MONTH_IMAGES[date.getMonth()].palette;
    const root = document.documentElement;
    root.style.setProperty('--color-accent', palette.accent);
    root.style.setProperty('--color-accent-rgb', palette.accentRgb);
    root.style.setProperty('--color-accent-light', palette.accentLight);
    root.style.setProperty('--color-accent-dark', palette.accentDark);
  }, []);

  useEffect(() => {
    try {
      const storedNotes = localStorage.getItem('cal_notes_v1');
      if (storedNotes) setNotes(JSON.parse(storedNotes));
    } catch { /* ignore */ }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('cal_notes_v1', JSON.stringify(notes));
      } catch { /* ignore */ }
    }
  }, [notes, isLoaded]);

  useEffect(() => {
    applyTheme(viewDate);
  }, [viewDate, applyTheme]);

  const saveNote = useCallback((id: string, text: string) => {
    setNotes(prev => {
      if (!text.trim()) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: text };
    });
  }, []);

  const handleNextMonth = useCallback(() => setViewDate(prev => addMonths(prev, 1)), []);
  const handlePrevMonth = useCallback(() => setViewDate(prev => subMonths(prev, 1)), []);

  const handleDateSelect = useCallback((selectedDate: Date) => {
    // Third click (both exist): reset
    if (rangeStart && rangeEnd) {
      setRangeStart(selectedDate);
      setRangeEnd(null);
      return;
    }
    // No start yet
    if (!rangeStart) {
      setRangeStart(selectedDate);
      return;
    }
    // Click same day: cancel
    if (isSameDay(selectedDate, rangeStart)) {
      setRangeStart(null);
      return;
    }
    // Set end — cross-month allowed; swap if backwards
    if (isBefore(selectedDate, rangeStart)) {
      setRangeEnd(rangeStart);
      setRangeStart(selectedDate);
    } else {
      setRangeEnd(selectedDate);
    }
  }, [rangeStart, rangeEnd]);

  const clearSelection = useCallback(() => {
    setRangeStart(null);
    setRangeEnd(null);
  }, []);

  return {
    viewDate, rangeStart, rangeEnd, notes, isLoaded,
    handleNextMonth, handlePrevMonth, handleDateSelect, saveNote, clearSelection,
    setViewDate,
  };
}
