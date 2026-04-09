// Indian public holidays + major international ones
export interface Holiday {
  month: number; // 0-indexed
  day: number;
  name: string;
  emoji: string;
}

export const HOLIDAYS: Holiday[] = [
  { month: 0, day: 1,  name: "New Year's Day",       emoji: "🎉" },
  { month: 0, day: 26, name: "Republic Day",          emoji: "🇮🇳" },
  { month: 1, day: 14, name: "Valentine's Day",       emoji: "❤️" },
  { month: 2, day: 8,  name: "International Women's Day", emoji: "🌸" },
  { month: 2, day: 25, name: "Holi",                  emoji: "🎨" },
  { month: 3, day: 14, name: "Ambedkar Jayanti",      emoji: "📖" },
  { month: 3, day: 22, name: "Earth Day",             emoji: "🌍" },
  { month: 4, day: 1,  name: "Labour Day",            emoji: "⚒️" },
  { month: 7, day: 15, name: "Independence Day",      emoji: "🇮🇳" },
  { month: 7, day: 19, name: "Raksha Bandhan",        emoji: "🪢" },
  { month: 8, day: 2,  name: "Gandhi Jayanti",        emoji: "🕊️" },
  { month: 8, day: 5,  name: "Teachers' Day",         emoji: "🍎" },
  { month: 9, day: 2,  name: "Dussehra",              emoji: "🏹" },
  { month: 9, day: 31, name: "Halloween / Diwali Eve",emoji: "🪔" },
  { month: 10, day: 1, name: "Diwali",                emoji: "🪔" },
  { month: 10, day: 14, name: "Children's Day",       emoji: "🧒" },
  { month: 11, day: 25, name: "Christmas",            emoji: "🎄" },
  { month: 11, day: 31, name: "New Year's Eve",       emoji: "🥂" },
];

export function getHolidaysForMonth(month: number): Map<number, Holiday> {
  const map = new Map<number, Holiday>();
  HOLIDAYS.filter(h => h.month === month).forEach(h => map.set(h.day, h));
  return map;
}
