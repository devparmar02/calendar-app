'use client';

import React, { useMemo, useState, useEffect } from 'react';
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, format, isSameMonth, isSameDay,
  isWithinInterval, isToday, isBefore,
} from 'date-fns';
import { getHolidaysForMonth } from '../../constants/holidays';

interface CalendarGridProps {
  viewDate: Date;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  onDateSelect: (date: Date) => void;
  notes: Record<string, string>;
  onClearSelection: () => void;
}

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export default function CalendarGrid({
  viewDate, rangeStart, rangeEnd, onDateSelect, notes, onClearSelection,
}: CalendarGridProps) {
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);
  const [activeHoliday, setActiveHoliday] = useState<{ name: string; emoji: string; dayId: string } | null>(null);

  const allDays = useMemo(() => {
    const monthStart = startOfMonth(viewDate);
    const monthEnd = endOfMonth(monthStart);
    return eachDayOfInterval({
      start: startOfWeek(monthStart, { weekStartsOn: 0 }),
      end: endOfWeek(monthEnd, { weekStartsOn: 0 }),
    });
  }, [viewDate]);

  const holidayMap = useMemo(() => getHolidaysForMonth(viewDate.getMonth()), [viewDate]);
  const monthStart = startOfMonth(viewDate);

  useEffect(() => { setActiveHoliday(null); }, [viewDate]);

  // For cross-month ranges, show a banner at top/bottom of grid
  const isCrossMonth = Boolean(
    rangeStart && rangeEnd &&
    (rangeStart.getMonth() !== rangeEnd.getMonth() || rangeStart.getFullYear() !== rangeEnd.getFullYear())
  );

  // Show which part of the range is visible in this month's view
  const crossMonthBanner = (() => {
    if (!isCrossMonth || !rangeStart || !rangeEnd) return null;
    const start = isBefore(rangeStart, rangeEnd) ? rangeStart : rangeEnd;
    const end = isBefore(rangeStart, rangeEnd) ? rangeEnd : rangeStart;
    const viewMonth = viewDate.getMonth();
    const viewYear = viewDate.getFullYear();
    if (start.getFullYear() === viewYear && start.getMonth() === viewMonth) {
      return `Range starts here → continues to ${format(end, 'MMM d, yyyy')}`;
    }
    if (end.getFullYear() === viewYear && end.getMonth() === viewMonth) {
      return `← Range from ${format(start, 'MMM d, yyyy')} ends here`;
    }
    return `Full month in range (${format(start, 'MMM d')} – ${format(end, 'MMM d, yyyy')})`;
  })();

  const rangeCount = rangeStart && rangeEnd
    ? Math.abs(Math.round((rangeEnd.getTime() - rangeStart.getTime()) / 86400000)) + 1
    : null;

  return (
    <div style={{ width: '100%', fontFamily: 'var(--font-body)' }}>
      {/* Cross-month range banner */}
      {isCrossMonth && crossMonthBanner && (
        <div style={{
          marginBottom: '8px',
          padding: '5px 10px',
          background: 'var(--color-accent-light)',
          border: '1px solid var(--color-accent)',
          borderRadius: '6px',
          fontSize: '0.65rem',
          color: 'var(--color-accent-dark)',
          fontWeight: 500,
          animation: 'fadeSlideIn 0.18s ease',
        }}>
          {crossMonthBanner}
        </div>
      )}

      {/* Weekday headers */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)',
        marginBottom: '6px', paddingBottom: '6px',
        borderBottom: '1px solid var(--color-border)',
      }}>
        {WEEKDAYS.map((day) => (
          <div key={day} style={{
            textAlign: 'center', fontSize: '0.58rem', fontWeight: 600,
            letterSpacing: '0.08em', color: 'var(--color-muted)',
          }}>
            {day}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', rowGap: '3px' }}
        role="grid" aria-label={format(viewDate, 'MMMM yyyy')}
      >
        {allDays.map((day) => {
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isDayToday = isToday(day);
          const isStart = rangeStart ? isSameDay(day, rangeStart) : false;
          const isEnd = rangeEnd ? isSameDay(day, rangeEnd) : false;
          const isWeekend = day.getDay() === 0 || day.getDay() === 6;
          const dayId = format(day, 'yyyy-MM-dd');
          const hasNote = !!notes[dayId];
          const holiday = holidayMap.get(day.getDate());
          const isHovered = hoveredDay === dayId;

          const effectiveStart = rangeStart && rangeEnd
            ? (isBefore(rangeStart, rangeEnd) ? rangeStart : rangeEnd)
            : rangeStart;
          const effectiveEnd = rangeStart && rangeEnd
            ? (isBefore(rangeStart, rangeEnd) ? rangeEnd : rangeStart)
            : null;

          const isInRange = Boolean(
            effectiveStart && effectiveEnd &&
            isWithinInterval(day, { start: effectiveStart, end: effectiveEnd })
          );

          // Hover preview range (only when start selected, no end yet)
          const isHoverRange = Boolean(
            rangeStart && !rangeEnd && hoveredDay &&
            isWithinInterval(day, {
              start: isBefore(rangeStart, new Date(hoveredDay)) ? rangeStart : new Date(hoveredDay),
              end: isBefore(rangeStart, new Date(hoveredDay)) ? new Date(hoveredDay) : rangeStart,
            })
          );

          let cellBg = 'transparent';
          let cellColor = isCurrentMonth
            ? (isWeekend ? 'var(--color-accent)' : 'var(--color-ink)')
            : 'var(--color-border)';
          let fontWeight: number | string = 400;

          if (isStart || isEnd) {
            cellBg = 'var(--color-accent)';
            cellColor = '#ffffff';
            fontWeight = 700;
          } else if (isInRange) {
            cellBg = 'var(--color-accent-light)';
            cellColor = 'var(--color-accent-dark)';
          } else if (isHoverRange && isCurrentMonth) {
            cellBg = `rgba(var(--color-accent-rgb, 92,107,192), 0.12)`;
            cellColor = 'var(--color-accent)';
          } else if (isHovered && isCurrentMonth) {
            cellBg = 'var(--color-border)';
          }

          if (isDayToday && !isStart && !isEnd) fontWeight = 700;

          return (
            <button
              key={day.toString()}
              onClick={() => {
                if (!isCurrentMonth) return;
                if (holiday) {
                  setActiveHoliday(prev =>
                    prev?.dayId === dayId ? null : { name: holiday.name, emoji: holiday.emoji, dayId }
                  );
                }
                onDateSelect(day);
              }}
              role="gridcell"
              aria-label={`${format(day, 'MMMM d, yyyy')}${isStart ? ', range start' : ''}${isEnd ? ', range end' : ''}${holiday ? `, ${holiday.name}` : ''}`}
              aria-selected={Boolean(isStart || isEnd || isInRange)}
              aria-current={isDayToday ? 'date' : undefined}
              tabIndex={isCurrentMonth ? 0 : -1}
              onMouseEnter={() => setHoveredDay(dayId)}
              onMouseLeave={() => setHoveredDay(null)}
              title={holiday?.name}
              style={{
                position: 'relative',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                aspectRatio: '1 / 1',
                fontSize: '0.82rem',
                fontWeight,
                color: cellColor,
                background: cellBg,
                border: isDayToday && !isStart && !isEnd
                  ? '1.5px solid var(--color-accent)'
                  : '1px solid transparent',
                borderRadius: '8px',
                cursor: isCurrentMonth ? 'pointer' : 'default',
                transition: 'all 0.12s ease',
                outline: 'none',
                fontFamily: 'var(--font-body)',
                minHeight: '36px',
                opacity: isCurrentMonth ? 1 : 0.3,
                gap: '1px',
              }}
            >
              {format(day, 'd')}
              {holiday && isCurrentMonth && (
                <span style={{ fontSize: '0.55rem', lineHeight: 1, opacity: isStart || isEnd ? 0.9 : 0.85 }}>
                  {holiday.emoji}
                </span>
              )}
              {hasNote && !holiday && (
                <span style={{
                  width: '4px', height: '4px', borderRadius: '50%',
                  background: isStart || isEnd ? 'rgba(255,255,255,0.9)' : 'var(--color-accent)',
                  flexShrink: 0,
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* Holiday popup */}
      {activeHoliday && (
        <div style={{
          marginTop: '8px', padding: '8px 12px',
          background: 'var(--color-accent)', borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px',
          animation: 'fadeSlideIn 0.18s ease',
        }}>
          <span style={{ fontSize: '1rem' }}>{activeHoliday.emoji}</span>
          <span style={{ flex: 1, fontSize: '0.78rem', fontWeight: 600, color: '#ffffff', fontFamily: 'var(--font-body)' }}>
            {activeHoliday.name}
          </span>
          <button
            onClick={() => setActiveHoliday(null)}
            aria-label="Dismiss"
            style={{
              background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%',
              width: '18px', height: '18px', cursor: 'pointer', color: '#fff',
              fontSize: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >✕</button>
        </div>
      )}

      {/* Range info + clear */}
      <div style={{
        marginTop: '10px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        minHeight: '24px',
      }}>
        {rangeCount ? (
          <span style={{ fontSize: '0.68rem', color: 'var(--color-accent)', fontWeight: 500 }}>
            {rangeCount} {rangeCount === 1 ? 'day' : 'days'} selected
          </span>
        ) : rangeStart ? (
          <span style={{ fontSize: '0.68rem', color: 'var(--color-muted)' }}>
            Pick end date — navigate months freely
          </span>
        ) : (
          <span style={{ fontSize: '0.68rem', color: 'var(--color-muted)' }}>
            Tap a date to start
          </span>
        )}
        {(rangeStart || rangeEnd) && (
          <button
            onClick={onClearSelection}
            aria-label="Clear date selection"
            style={{
              fontSize: '0.65rem', color: 'var(--color-muted)',
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '2px 6px', borderRadius: '4px',
              transition: 'color 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-ink)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-muted)')}
          >
            Clear ×
          </button>
        )}
      </div>
    </div>
  );
}
