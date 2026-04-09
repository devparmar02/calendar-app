'use client';

import React, { useMemo } from 'react';
import { getHolidaysForMonth, Holiday } from '../../constants/holidays';

export default function MobileHolidayBar({ viewDate }: { viewDate: Date }) {
  const holidays = useMemo<Holiday[]>(() => {
    const map = getHolidaysForMonth(viewDate.getMonth());
    return Array.from(map.values()).sort((a, b) => a.day - b.day);
  }, [viewDate]);

  if (holidays.length === 0) return null;

  return (
    <div style={{ padding: '0 12px 20px' }}>
      <div style={{
        background: 'var(--color-card)', borderRadius: '10px', padding: '12px',
        boxShadow: 'var(--shadow-card)',
      }}>
        <p style={{
          fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase',
          color: 'var(--color-muted)', marginBottom: '8px', fontWeight: 600,
        }}>
          Holidays this month
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {holidays.map(h => (
            <div key={h.day} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
              <span style={{ fontSize: '0.9rem' }}>{h.emoji}</span>
              <span style={{ color: 'var(--color-muted)', minWidth: '24px', fontSize: '0.72rem', fontWeight: 600 }}>
                {String(h.day).padStart(2, '0')}
              </span>
              <span style={{ color: 'var(--color-ink)' }}>{h.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
