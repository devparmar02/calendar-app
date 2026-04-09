export interface MonthImage {
  month: number;
  name: string;
  url: string;
  alt: string;
  palette: {
    accent: string;
    accentRgb: string;
    accentLight: string;
    accentDark: string;
  };
}

export const MONTH_IMAGES: MonthImage[] = [
  {
    month: 0, name: "January",
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1000",
    alt: "Snow-capped Himalayan mountains, Spiti Valley",
    palette: { accent: "#4a7fa8", accentRgb: "74,127,168", accentLight: "#daeaf5", accentDark: "#2d5e82" }
  },
  {
    month: 1, name: "February",
    url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=1000",
    alt: "Taj Mahal at sunrise, Agra",
    palette: { accent: "#7a6fa6", accentRgb: "122,111,166", accentLight: "#eae8f5", accentDark: "#574e82" }
  },
  {
    month: 2, name: "March",
    url: "https://images.unsplash.com/photo-1669763272371-3646fc291a5a?auto=format&fit=crop&q=80&w=1000",
    alt: "tiger seating in grassland",
    palette: { accent: "#5a8c6a", accentRgb: "90,140,106", accentLight: "#deeee3", accentDark: "#3a6648" }
  },
  {
    month: 3, name: "April",
    url: "https://images.unsplash.com/photo-1648351152045-9e3e12fdc74e?auto=format&fit=crop&q=80&w=1000",
    alt: "hidimba devi temple , manali",
    palette: { accent: "#4e8a5a", accentRgb: "78,138,90", accentLight: "#ddeee2", accentDark: "#326640" }
  },
  {
    month: 4, name: "May",
    url: "https://images.unsplash.com/photo-1491497895121-1334fc14d8c9?auto=format&fit=crop&q=80&w=1000",
    alt: "Green countryside landscape, India",
    palette: { accent: "#4e8c5a", accentRgb: "78,140,90", accentLight: "#ddeee2", accentDark: "#326640" }
  },
  {
    month: 5, name: "June",
    url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=1000",
    alt: "Goa beach with palm trees and blue water",
    palette: { accent: "#2196b0", accentRgb: "33,150,176", accentLight: "#d5eef5", accentDark: "#146e88" }
  },
  {
    month: 6, name: "July",
    url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=1000",
    alt: "Houseboat on Kerala backwaters",
    palette: { accent: "#3a9e78", accentRgb: "58,158,120", accentLight: "#d8f0e8", accentDark: "#22755a" }
  },
  {
    month: 7, name: "August",
    url: "https://images.unsplash.com/photo-1692700827093-f526f0b32923?auto=format&fit=crop&q=80&w=1000",
    alt: "lots of boats at seashore",
    palette: { accent: "#4a7ea8", accentRgb: "74,126,168", accentLight: "#daeaf5", accentDark: "#2d5e82" }
  },
  {
    month: 8, name: "September",
    url: "https://images.unsplash.com/photo-1652396510783-7eb7c30635cb?auto=format&fit=crop&q=80&w=1000",
    alt: "royal fort with golden light, Rajasthan",
    palette: { accent: "#c8781a", accentRgb: "200,120,26", accentLight: "#faecd5", accentDark: "#9e5810" }
  },
  {
    month: 9, name: "October",
    url: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=1000",
    alt: "snowy mountain peaks with blue sky",
    palette: { accent: "#3a7eb5", accentRgb: "58,126,181", accentLight: "#d8eaf5", accentDark: "#235e8c" }
  },
  {
    month: 10, name: "November",
    url: "https://images.unsplash.com/photo-1675336479943-fe15e8910aac?auto=format&fit=crop&q=80&w=1000",
    alt: "mountains ranged with golden light",
    palette: { accent: "#c8941a", accentRgb: "200,148,26", accentLight: "#faf0d5", accentDark: "#9e7010" }
  },
  {
    month: 11, name: "December",
    url: "https://images.unsplash.com/photo-1741835928720-00fa1e3511f4?auto=format&fit=crop&q=80&w=1000",
    alt: "beautiful sunset over mountains",
    palette: { accent: "#c47830", accentRgb: "196,120,48", accentLight: "#f8ead8", accentDark: "#965a18" }
  },
];