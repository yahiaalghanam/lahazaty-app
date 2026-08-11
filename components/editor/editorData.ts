export interface Palette { name: string; bg: string; bg2: string; accent: string; accentDim: string }
export interface FontOption { name: string; family: string }
export interface TemplateOption { name: string; key: "modern" | "classic" | "minimal" }

export const palettes: Palette[] = [
  { name: "أرجواني وبرونزي", bg: "#5B2333", bg2: "#401726", accent: "#A9793C", accentDim: "#E4D3B8" },
  { name: "أخضر وذهبي", bg: "#3B4F40", bg2: "#26332A", accent: "#C9A857", accentDim: "#E8DDB8" },
  { name: "كحلي وعاجي", bg: "#1E2A3B", bg2: "#141C29", accent: "#C7B98F", accentDim: "#EFE9D8" },
  { name: "عنابي وبيج", bg: "#6B2A2A", bg2: "#471C1C", accent: "#D4A373", accentDim: "#F0DCC4" },
  { name: "أسود وفضي", bg: "#221F1D", bg2: "#141210", accent: "#B8AFA0", accentDim: "#E8E2D6" },
];

export const fonts: FontOption[] = [
  { name: "هندسي حديث", family: "var(--font-kufi), sans-serif" },
  { name: "كلاسيكي", family: "Amiri, serif" },
  { name: "بسيط وواضح", family: "var(--font-plex-ar), sans-serif" },
];

export const templates: TemplateOption[] = [
  { name: "عصري", key: "modern" },
  { name: "كلاسيكي", key: "classic" },
  { name: "بسيط", key: "minimal" },
];

export interface Stage { name: string; date: string }

export interface EditorState {
  templateIndex: number;
  paletteIndex: number;
  fontIndex: number;
  names: string;
  dateLabel: string;
  note: string;
  stages: Stage[];
  rsvpMode: "individual" | "family";
  hallsEnabled: boolean;
  maxGuests: number;
}

export const initialEditorState: EditorState = {
  templateIndex: 0,
  paletteIndex: 0,
  fontIndex: 0,
  names: "نور & سلطان",
  dateLabel: "٢٠ نوفمبر ٢٠٢٦",
  note: "يسعدنا حضوركم معنا في هذه الليلة",
  stages: [
    { name: "الملكة", date: "١٨ نوفمبر" },
    { name: "ليلة الحنّاء", date: "١٩ نوفمبر" },
    { name: "ليلة العرس", date: "٢٠ نوفمبر" },
  ],
  rsvpMode: "individual",
  hallsEnabled: false,
  maxGuests: 4,
};
