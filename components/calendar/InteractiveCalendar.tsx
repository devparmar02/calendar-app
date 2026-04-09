'use client';

import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useCalendarState } from '../../hooks/useCalendarState';
import HeroPanel from './HeroPanel';
import CalendarGrid from './CalendarGrid';
import NotesSection from './NotesSection';
import MobileHolidayBar from './MobileHolidayBar';
import { MONTH_IMAGES } from '../../constants/mockImages';

export default function InteractiveCalendar() {
  const {
    viewDate, rangeStart, rangeEnd, notes, isLoaded,
    handleNextMonth, handlePrevMonth, handleDateSelect, saveNote, clearSelection,
  } = useCalendarState();

  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [showMobileNotes, setShowMobileNotes] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Initialise dark mode from saved pref or system pref
  useEffect(() => {
    const saved = localStorage.getItem('cal_dark_mode');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const dark = saved !== null ? saved === 'true' : systemDark;
    setIsDark(dark);
    const html = document.documentElement;
    html.classList.remove('dark', 'light');
    html.classList.add(dark ? 'dark' : 'light');
  }, []);

  const toggleDark = () => {
    setIsDark(prev => {
      const next = !prev;
      const html = document.documentElement;
      html.classList.remove('dark', 'light');
      html.classList.add(next ? 'dark' : 'light');
      localStorage.setItem('cal_dark_mode', String(next));
      return next;
    });
  };

  // Escape key to clear selection
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') clearSelection();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [clearSelection]);

  const handleNextClick = () => {
    if (isFlipping) return;
    setFlipDirection('next');
    setIsFlipping(true);
    setTimeout(() => { handleNextMonth(); setIsFlipping(false); setFlipDirection(null); }, 420);
  };

  const handlePrevClick = () => {
    if (isFlipping) return;
    setFlipDirection('prev');
    setIsFlipping(true);
    setTimeout(() => { handlePrevMonth(); setIsFlipping(false); setFlipDirection(null); }, 420);
  };

  const notesCount = Object.keys(notes).length;
  const currentPalette = MONTH_IMAGES[viewDate.getMonth()].palette;

  const bindingDots = (count: number) =>
    Array.from({ length: count }).map((_, i) => (
      <div key={i} style={{
        width: '11px', height: '11px', borderRadius: '50%',
        background: 'var(--color-binding-dot)',
        boxShadow: '0 1px 4px rgba(0,0,0,0.4)',
      }} />
    ));

  if (!isLoaded) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        justifyContent: 'center', background: 'var(--color-bg)',
        fontFamily: 'var(--font-body)', color: 'var(--color-muted)', fontSize: '0.95rem',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '28px', height: '28px',
            border: '2px solid var(--color-accent)',
            borderTopColor: 'transparent', borderRadius: '50%',
            margin: '0 auto 12px',
            animation: 'spin 0.8s linear infinite',
          }} />
          Loading…
        </div>
      </div>
    );
  }

  const sharedGridProps = {
    viewDate, rangeStart, rangeEnd,
    onDateSelect: handleDateSelect,
    notes, onClearSelection: clearSelection,
  };

  const sharedNotesProps = {
    viewDate, rangeStart, rangeEnd, notes, onSaveNote: saveNote,
  };

  const calendarCard = (
    <div style={{
      width: '100%', background: 'var(--color-card)',
      borderRadius: '16px',
      boxShadow: '0 28px 64px rgba(0,0,0,0.13), 0 10px 28px rgba(0,0,0,0.08)',
      overflow: 'hidden', position: 'relative',
    }}>
      {/* Page-flip overlay */}
      {isFlipping && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 12,
          background: 'var(--color-panel)',
          transformOrigin: flipDirection === 'next' ? 'right center' : 'left center',
          animation: `${flipDirection === 'next' ? 'pageFlipNext' : 'pageFlipPrev'} 0.42s ease-out forwards`,
          pointerEvents: 'none',
        }} />
      )}

      {/* Binding strip */}
      <div style={{
        height: '28px', background: 'var(--color-binding)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px',
      }}>
        {bindingDots(24)}
      </div>

      {/* Three panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 2.4fr 1.8fr', minHeight: '540px' }}>
        <div style={{ position: 'relative', borderRight: '1px solid rgba(128,128,128,0.12)' }}>
          <HeroPanel viewDate={viewDate} onNextMonth={handleNextClick} onPrevMonth={handlePrevClick} />
        </div>
        <div style={{ padding: '20px 16px 16px', borderRight: '1px solid var(--color-border)', background: 'var(--color-panel)' }}>
          <div style={{ marginBottom: '14px' }}>
            <p style={{ fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-muted)', margin: '0 0 2px' }}>
              {format(viewDate, 'yyyy')}
            </p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-ink)', margin: 0 }}>
              {format(viewDate, 'MMMM')}
            </h3>
          </div>
          <CalendarGrid {...sharedGridProps} />
        </div>
        <div style={{ background: 'var(--color-notes-bg)' }}>
          <NotesSection {...sharedNotesProps} />
        </div>
      </div>

      {/* Status bar */}
      <div style={{
        borderTop: '1px solid var(--color-border)',
        padding: '7px 18px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'var(--color-status-bar)', fontSize: '0.63rem', color: 'var(--color-muted)',
      }}>
        <span>← → navigate months &nbsp;·&nbsp; Esc clear selection</span>
        <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>
          {MONTH_IMAGES[viewDate.getMonth()].name} {format(viewDate, 'yyyy')}
        </span>
      </div>
    </div>
  );

  const tabletCard = (
    <div style={{
      width: '100%', maxWidth: '680px', background: 'var(--color-card)',
      borderRadius: '16px',
      boxShadow: '0 20px 50px rgba(0,0,0,0.12), 0 6px 18px rgba(0,0,0,0.07)',
      overflow: 'hidden',
    }}>
      <div style={{ height: '22px', background: 'var(--color-binding)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '11px' }}>
        {bindingDots(18)}
      </div>
      <div style={{ height: '200px', position: 'relative' }}>
        <HeroPanel viewDate={viewDate} onNextMonth={handleNextClick} onPrevMonth={handlePrevClick} />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        <div style={{ padding: '16px', borderRight: '1px solid var(--color-border)', background: 'var(--color-panel)' }}>
          <CalendarGrid {...sharedGridProps} />
        </div>
        <div style={{ background: 'var(--color-notes-bg)' }}>
          <NotesSection {...sharedNotesProps} />
        </div>
      </div>
    </div>
  );

  const mobileLayout = (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(160deg, ${currentPalette.accentLight} 0%, var(--color-bg) 50%)`,
      fontFamily: 'var(--font-body)',
      transition: 'background 0.6s ease',
      paddingBottom: '24px',
    }}>
      <div style={{ height: '200px', position: 'relative' }}>
        <HeroPanel viewDate={viewDate} onNextMonth={handleNextClick} onPrevMonth={handlePrevClick} />
      </div>
      <div style={{
        height: '18px', background: 'var(--color-binding)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '9px',
      }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-binding-dot)' }} />
        ))}
      </div>
      {/* Tab switcher */}
      <div style={{ display: 'flex', background: 'var(--color-mobile-tab-bg)', borderBottom: '1px solid var(--color-border)' }}>
        {[
          { label: 'Calendar', active: !showMobileNotes },
          { label: `Notes${notesCount ? ` (${notesCount})` : ''}`, active: showMobileNotes },
        ].map((tab, i) => (
          <button
            key={i}
            onClick={() => setShowMobileNotes(i === 1)}
            style={{
              flex: 1, padding: '11px 8px', fontSize: '0.8rem', fontWeight: 600,
              background: 'none', border: 'none', cursor: 'pointer',
              color: tab.active ? 'var(--color-accent)' : 'var(--color-muted)',
              borderBottom: tab.active ? '2px solid var(--color-accent)' : '2px solid transparent',
              transition: 'all 0.2s ease', fontFamily: 'var(--font-body)',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div style={{ background: 'var(--color-mobile-card)', padding: '14px', margin: '12px', borderRadius: '12px', boxShadow: 'var(--shadow-card)' }}>
        {!showMobileNotes ? (
          <CalendarGrid {...sharedGridProps} />
        ) : (
          <div style={{ minHeight: '300px' }}>
            <NotesSection {...sharedNotesProps} />
          </div>
        )}
      </div>
      <MobileHolidayBar viewDate={viewDate} />
    </div>
  );

  return (
    <>
      {/* Dark mode toggle — always visible */}
      <button
        className="dark-mode-btn"
        onClick={toggleDark}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Light mode' : 'Dark mode'}
      >
        {isDark ? (
          /* Sun icon */
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <line x1="12" y1="2"  x2="12" y2="5" />
            <line x1="12" y1="19" x2="12" y2="22" />
            <line x1="4.22" y1="4.22"  x2="6.34" y2="6.34" />
            <line x1="17.66" y1="17.66" x2="19.78" y2="19.78" />
            <line x1="2"  y1="12" x2="5"  y2="12" />
            <line x1="19" y1="12" x2="22" y2="12" />
            <line x1="4.22" y1="19.78" x2="6.34" y2="17.66" />
            <line x1="17.66" y1="6.34"  x2="19.78" y2="4.22" />
          </svg>
        ) : (
          /* Moon icon */
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>

      {/* MOBILE — shown via CSS class */}
      <div className="cal-layout-mobile">
        {mobileLayout}
      </div>

      {/* TABLET — shown via CSS class */}
      <div className="cal-layout-tablet" style={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, ${currentPalette.accentLight} 0%, var(--color-bg) 60%)`,
        alignItems: 'center', justifyContent: 'center',
        padding: '24px 16px', fontFamily: 'var(--font-body)',
        transition: 'background 0.6s ease',
      }}>
        {tabletCard}
      </div>

      {/* DESKTOP — shown via CSS class */}
      <div className="cal-layout-desktop" style={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, ${currentPalette.accentLight} 0%, var(--color-bg) 35%)`,
        alignItems: 'center', justifyContent: 'center',
        padding: '32px 24px', fontFamily: 'var(--font-body)', perspective: '1200px',
        transition: 'background 0.6s ease',
      }}>
        <div style={{ width: '100%', maxWidth: '940px' }}>
          {calendarCard}
        </div>
      </div>
    </>
  );
}