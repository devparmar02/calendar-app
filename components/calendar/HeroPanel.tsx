'use client';

import React, { useEffect, useCallback, useState } from 'react';
import Image from 'next/image';
import { format, getMonth } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MONTH_IMAGES } from '../../constants/mockImages';

interface HeroPanelProps {
  viewDate: Date;
  onNextMonth: () => void;
  onPrevMonth: () => void;
}

export default function HeroPanel({ viewDate, onNextMonth, onPrevMonth }: HeroPanelProps) {
  const currentMonthIndex = getMonth(viewDate);
  const currentImage = MONTH_IMAGES[currentMonthIndex];
  const [imageLoaded, setImageLoaded] = useState(false);
  const [prevImage, setPrevImage] = useState(currentImage);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    if (currentImage.url !== prevImage.url) {
      setTransitioning(true);
      setImageLoaded(false);
      const t = setTimeout(() => {
        setPrevImage(currentImage);
        setTransitioning(false);
      }, 500);
      return () => clearTimeout(t);
    }
  }, [currentImage, prevImage]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (document.activeElement?.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft') onPrevMonth();
    if (e.key === 'ArrowRight') onNextMonth();
  }, [onNextMonth, onPrevMonth]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const btnStyle: React.CSSProperties = {
    width: '34px', height: '34px', borderRadius: '50%',
    border: 'none', background: 'rgba(255,255,255,0.92)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    transition: 'transform 0.15s ease, background 0.15s ease',
    flexShrink: 0,
  };

  return (
    <div style={{
      position: 'relative', width: '100%', height: '100%',
      overflow: 'hidden', background: '#1a1a2e',
    }}>
      {/* Previous image fades out */}
      <Image
        src={prevImage.url}
        alt={prevImage.alt}
        fill
        sizes="(max-width: 768px) 100vw, 40vw"
        style={{
          objectFit: 'cover',
          opacity: transitioning ? 0 : 1,
          transition: 'opacity 0.5s ease',
        }}
        priority
      />

      {/* Current image fades in */}
      {transitioning && (
        <Image
          key={currentImage.url}
          src={currentImage.url}
          alt={currentImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          style={{
            objectFit: 'cover',
            opacity: imageLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
          onLoad={() => setImageLoaded(true)}
          priority
        />
      )}

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.08) 60%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* Month name + nav */}
      <div style={{
        position: 'absolute', bottom: '14px', left: '14px', right: '14px',
        display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between',
        gap: '10px', minWidth: 0,
      }}>
        <div aria-live="polite" style={{ flex: '1 1 auto', minWidth: 0 }}>
          <p style={{
            margin: '0 0 4px',
            fontSize: '0.65rem',
            color: 'rgba(255,255,255,0.75)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            fontFamily: 'var(--font-body)',
          }}>
            {format(viewDate, 'yyyy')}
          </p>
          <h2 style={{
            margin: 0,
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 4vw, 2rem)',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '0.02em',
            lineHeight: 1.05,
            overflowWrap: 'break-word',
            whiteSpace: 'normal',
            wordBreak: 'break-word',
          }}>
            {format(viewDate, 'MMMM')}
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexShrink: 0, alignItems: 'center' }}>
          <button
            onClick={onPrevMonth}
            aria-label="Previous month"
            style={btnStyle}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <ChevronLeft size={15} color="#1a1a1a" />
          </button>
          <button
            onClick={onNextMonth}
            aria-label="Next month"
            style={btnStyle}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <ChevronRight size={15} color="#1a1a1a" />
          </button>
        </div>
      </div>
    </div>
  );
}
