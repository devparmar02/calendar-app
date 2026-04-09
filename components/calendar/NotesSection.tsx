'use client';

import React, { useState, useEffect, useRef } from 'react';
import { format, isBefore } from 'date-fns';

interface NotesSectionProps {
  viewDate: Date;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  notes: Record<string, string>;
  onSaveNote: (id: string, text: string) => void;
}

export default function NotesSection({
  viewDate, rangeStart, rangeEnd, notes, onSaveNote,
}: NotesSectionProps) {
  const [localText, setLocalText] = useState('');
  const [saved, setSaved] = useState(false);
  const MAX_CHARS = 500;

  let activeNoteId = format(viewDate, 'yyyy-MM');
  let noteTitle = format(viewDate, 'MMMM yyyy');
  let noteType = 'Monthly Note';

  if (rangeStart && rangeEnd) {
    const start = isBefore(rangeStart, rangeEnd) ? rangeStart : rangeEnd;
    const end = isBefore(rangeStart, rangeEnd) ? rangeEnd : rangeStart;
    activeNoteId = `${format(start, 'yyyy-MM-dd')}_${format(end, 'yyyy-MM-dd')}`;
    noteTitle = `${format(start, 'MMM d')} – ${format(end, 'MMM d, yyyy')}`;
    noteType = 'Range Note';
  } else if (rangeStart) {
    activeNoteId = format(rangeStart, 'yyyy-MM-dd');
    noteTitle = format(rangeStart, 'MMMM d, yyyy');
    noteType = 'Day Note';
  }

  const activeNoteIdRef = useRef(activeNoteId);
  const localTextRef = useRef(localText);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    activeNoteIdRef.current = activeNoteId;
    localTextRef.current = localText;
  }, [activeNoteId, localText]);

  useEffect(() => {
    setLocalText(notes[activeNoteId] || '');
    setSaved(false);
  }, [activeNoteId, notes]);

  useEffect(() => {
    return () => {
      if (localTextRef.current !== (notes[activeNoteIdRef.current] || '')) {
        onSaveNote(activeNoteIdRef.current, localTextRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeNoteId]);

  const triggerSave = (text: string) => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      onSaveNote(activeNoteId, text);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    }, 600);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length <= MAX_CHARS) {
      setLocalText(e.target.value);
      setSaved(false);
      triggerSave(e.target.value);
    }
  };

  const handleBlur = () => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    onSaveNote(activeNoteId, localText);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const pct = Math.round((localText.length / MAX_CHARS) * 100);
  const LINE_HEIGHT = 22;
  const lines = Array.from({ length: 14 });

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', height: '100%',
      background: 'var(--color-notes-bg)', fontFamily: 'var(--font-body)',
    }}>
      {/* Header */}
      <div style={{
        padding: '12px 12px 10px',
        background: 'var(--color-accent)',
        transition: 'background 0.6s ease',
      }}>
        <div style={{
          fontSize: '0.58rem', letterSpacing: '0.16em',
          textTransform: 'uppercase', marginBottom: '3px',
          color: 'rgba(255,255,255,0.75)',
        }}>
          {noteType}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.95rem', fontWeight: 700,
          color: '#ffffff', lineHeight: 1.2,
        }}>
          {noteTitle}
        </div>
      </div>

      {/* Lined paper area */}
      <div style={{ flex: 1, position: 'relative', background: 'var(--color-notes-paper)', overflow: 'hidden' }}>
        <svg
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}
          preserveAspectRatio="none"
          viewBox={`0 0 100 ${lines.length * LINE_HEIGHT + 12}`}
        >
          {lines.map((_, i) => (
            <line key={i} x1="0" y1={12 + i * LINE_HEIGHT} x2="100" y2={12 + i * LINE_HEIGHT}
              stroke="var(--color-notes-line)" strokeWidth="0.8" />
          ))}
          <line x1="14" y1="0" x2="14" y2="100%" stroke="var(--color-notes-margin)" strokeWidth="1.2" />
        </svg>
        <textarea
          value={localText}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Write your note here..."
          aria-label={`Note for ${noteTitle}`}
          style={{
            position: 'relative', zIndex: 2,
            width: '100%', height: '100%',
            padding: `10px 10px 10px 22px`,
            fontFamily: 'var(--font-body)',
            fontSize: '0.85rem',
            lineHeight: `${LINE_HEIGHT}px`,
            border: 'none', background: 'transparent',
            color: 'var(--color-ink)', resize: 'none', outline: 'none',
            letterSpacing: '0.01em',
          }}
        />
      </div>

      {/* Footer */}
      <div style={{
        background: 'var(--color-notes-footer)', padding: '8px 12px',
        borderTop: '1px solid var(--color-notes-footer-border)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: '0.68rem', color: 'var(--color-muted)',
        gap: '8px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: 1 }}>
          <div style={{ flex: 1, height: '3px', background: 'var(--color-border)', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{
              width: `${pct}%`, height: '100%',
              background: pct > 90 ? '#ef4444' : 'var(--color-accent)',
              transition: 'width 0.2s ease, background 0.3s ease',
            }} />
          </div>
          <span>{localText.length}/{MAX_CHARS}</span>
        </div>
        <span style={{
          color: saved ? 'var(--color-accent)' : 'transparent',
          transition: 'color 0.3s ease', fontWeight: 500, fontSize: '0.65rem',
        }}>
          ✓ Saved
        </span>
      </div>
    </div>
  );
}
