import { useNavigate } from "@tanstack/react-router";
import type { Topic } from "../backend";
import DifficultyBadge from "./DifficultyBadge";

interface TopicCardProps {
  topic: Topic & { summary?: string };
  subjectName: string;
  index: number;
  isRead?: boolean;
}

export default function TopicCard({
  topic,
  subjectName,
  index,
  isRead = false,
}: TopicCardProps) {
  const navigate = useNavigate();
  const summaryText = topic.summary ?? "";
  const excerpt =
    summaryText.slice(0, 80).trim() + (summaryText.length > 80 ? "..." : "");

  return (
    <button
      type="button"
      data-ocid={`topics.item.${index}`}
      className="topic-card w-full text-left p-4 flex flex-col gap-2 cursor-pointer relative"
      style={
        isRead
          ? {
              borderColor: "oklch(0.45 0.18 240)",
              boxShadow: "0 0 0 1px oklch(0.45 0.18 240)",
            }
          : undefined
      }
      onClick={() =>
        navigate({
          to: "/subject/$subjectName/topic/$topicId",
          params: { subjectName, topicId: topic.id },
        })
      }
      aria-label={`Leggi ${topic.title}${isRead ? " (già letto)" : ""}`}
    >
      <div className="flex items-start justify-between gap-2">
        <p
          className="font-semibold text-sm flex-1"
          style={{ color: "#EAF1FF", lineHeight: 1.4 }}
        >
          {topic.title}
        </p>
        <div className="flex items-center gap-1.5 shrink-0">
          {isRead && (
            <span
              className="inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold"
              style={{
                background: "oklch(0.3 0.14 240)",
                color: "oklch(0.75 0.2 240)",
                border: "1px solid oklch(0.5 0.2 240)",
              }}
              aria-label="Argomento già letto"
              title="Argomento già letto"
            >
              ✓
            </span>
          )}
          <DifficultyBadge difficulty={topic.difficulty} />
        </div>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: "#9AA8BD" }}>
        {excerpt}
      </p>
    </button>
  );
}
