// Subject icon colors and metadata
export interface SubjectConfig {
  name: string;
  color: string; // CSS color for icon tile
  emoji: string;
}

export const SUBJECT_CONFIGS: SubjectConfig[] = [
  { name: "Italiano", color: "#2D7DFF", emoji: "📖" },
  { name: "Storia", color: "#F59E0B", emoji: "📜" },
  { name: "Matematica", color: "#10B981", emoji: "📐" },
  { name: "Inglese", color: "#6366F1", emoji: "🌍" },
  { name: "Religione", color: "#F97316", emoji: "✝️" },
  { name: "Educazione Fisica", color: "#EF4444", emoji: "⚽" },
  { name: "Diagnostica", color: "#0EA5E9", emoji: "🔧" },
  { name: "Elettrica/Elettronica", color: "#FACC15", emoji: "⚡" },
  { name: "Meccanica", color: "#64748B", emoji: "⚙️" },
  { name: "Fisica", color: "#1D4ED8", emoji: "⚛️" },
  { name: "Scienze", color: "#0369A1", emoji: "🔬" },
  { name: "Filosofia", color: "#4338CA", emoji: "🦉" },
  { name: "Educazione Civica", color: "#0F766E", emoji: "🏛️" },
  { name: "Informatica", color: "#0891B2", emoji: "💻" },
  { name: "Arte", color: "#7C3AED", emoji: "🎨" },
  { name: "Diritto", color: "#1E40AF", emoji: "⚖️" },
];

export function getSubjectConfig(name: string): SubjectConfig {
  return (
    SUBJECT_CONFIGS.find(
      (c) => c.name.toLowerCase() === name.toLowerCase(),
    ) || { name, color: "#2D7DFF", emoji: "📚" }
  );
}
