import { Difficulty } from "../backend";

interface DifficultyBadgeProps {
  difficulty: Difficulty;
  size?: "sm" | "md";
}

const DIFFICULTY_CONFIG = {
  [Difficulty.facile]: {
    label: "Facile",
    bg: "rgba(16, 185, 129, 0.18)",
    text: "#34D399",
    border: "rgba(16, 185, 129, 0.35)",
  },
  [Difficulty.media]: {
    label: "Medio",
    bg: "rgba(245, 158, 11, 0.18)",
    text: "#FBBF24",
    border: "rgba(245, 158, 11, 0.35)",
  },
  [Difficulty.difficile]: {
    label: "Difficile",
    bg: "rgba(239, 68, 68, 0.18)",
    text: "#F87171",
    border: "rgba(239, 68, 68, 0.35)",
  },
};

export default function DifficultyBadge({
  difficulty,
  size = "sm",
}: DifficultyBadgeProps) {
  const config =
    DIFFICULTY_CONFIG[difficulty] || DIFFICULTY_CONFIG[Difficulty.facile];
  const padding = size === "sm" ? "2px 8px" : "4px 12px";
  const fontSize = size === "sm" ? 11 : 13;

  return (
    <span
      style={{
        display: "inline-block",
        padding,
        borderRadius: 9999,
        background: config.bg,
        color: config.text,
        border: `1px solid ${config.border}`,
        fontSize,
        fontWeight: 600,
        lineHeight: "1.5",
        letterSpacing: "0.02em",
      }}
    >
      {config.label}
    </span>
  );
}
