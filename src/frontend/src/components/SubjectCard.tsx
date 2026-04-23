import { useNavigate } from "@tanstack/react-router";
import type { Subject } from "../backend";
import { getSubjectConfig } from "../data/subjectConfig";
import ProgressBar from "./ProgressBar";

interface SubjectCardProps {
  subject: Subject;
  readCount: number;
  index: number;
}

export default function SubjectCard({
  subject,
  readCount,
  index,
}: SubjectCardProps) {
  const navigate = useNavigate();
  const config = getSubjectConfig(subject.name);
  const total = subject.topics.length;
  const pct = total > 0 ? Math.round((readCount / total) * 100) : 0;

  return (
    <button
      type="button"
      data-ocid={`subjects.item.${index}`}
      className="subject-card w-full text-left p-4 flex flex-col gap-3 cursor-pointer"
      onClick={() =>
        navigate({
          to: "/subject/$subjectName",
          params: { subjectName: subject.name },
        })
      }
      aria-label={`Apri ${subject.name}`}
    >
      {/* Icon tile */}
      <div className="flex items-start justify-between">
        <div
          className="flex items-center justify-center rounded-xl text-2xl"
          style={{
            width: 44,
            height: 44,
            background: `${config.color}22`,
            border: `1.5px solid ${config.color}44`,
          }}
          aria-hidden="true"
        >
          {config.emoji}
        </div>
        <span className="text-xs font-semibold" style={{ color: "#2D7DFF" }}>
          {pct}%
        </span>
      </div>

      {/* Name */}
      <div>
        <p
          className="font-semibold text-sm leading-snug"
          style={{ color: "#EAF1FF", lineHeight: 1.35 }}
        >
          {subject.name}
        </p>
        <p className="text-xs mt-0.5" style={{ color: "#9AA8BD" }}>
          {readCount}/{total} argomenti
        </p>
      </div>

      {/* Progress bar */}
      <ProgressBar value={pct} />

      {/* Open label */}
      <div
        className="text-center text-xs font-semibold py-1.5 rounded-full"
        style={{
          background: "oklch(0.18 0.05 264)",
          color: "#EAF1FF",
          border: "1px solid oklch(0.25 0.07 264)",
        }}
      >
        Apri
      </div>
    </button>
  );
}
