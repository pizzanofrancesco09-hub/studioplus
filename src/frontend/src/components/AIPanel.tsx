import { ChevronDown, ChevronUp, X } from "lucide-react";
import { useState } from "react";
import { getTopicAssistantResponses } from "../data/assistantResponses";

interface AIPanelProps {
  subjectName: string;
  topicId: string;
  topicSummary: string;
}

type QuestionType = "explain" | "deepen" | "studyTips";

const QUESTION_LABELS: Record<QuestionType, string> = {
  explain: "Non ho capito",
  deepen: "Approfondisci",
  studyTips: "Consigli di studio",
};

export default function AIPanel({
  subjectName,
  topicId,
  topicSummary: _topicSummary,
}: AIPanelProps) {
  const [expanded, setExpanded] = useState(true);
  const [activeButton, setActiveButton] = useState<QuestionType | null>(null);

  const responses = getTopicAssistantResponses(subjectName, topicId);

  function handleQuestionButton(type: QuestionType) {
    setActiveButton((prev) => (prev === type ? null : type));
  }

  function handleDismiss() {
    setActiveButton(null);
  }

  return (
    <div
      data-ocid="ai-panel"
      style={{
        background: "oklch(0.12 0.03 243)",
        border: "1px solid oklch(0.22 0.04 243)",
        borderRadius: "20px",
        marginTop: "24px",
      }}
    >
      {/* Header — always visible */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        data-ocid="ai-panel.toggle"
        className="w-full flex items-center justify-between px-4 py-3"
        style={{ color: "#EAF1FF" }}
        aria-expanded={expanded}
        aria-controls="ai-panel-content"
      >
        <div className="flex items-center gap-2">
          <span
            className="flex items-center justify-center rounded-lg text-base"
            style={{
              width: 28,
              height: 28,
              background: "oklch(0.57 0.22 264 / 0.18)",
              border: "1.5px solid oklch(0.57 0.22 264 / 0.4)",
            }}
            aria-hidden="true"
          >
            💡
          </span>
          <span className="font-semibold text-sm">Assistente allo studio</span>
        </div>
        {expanded ? (
          <ChevronUp size={18} style={{ color: "#9AA8BD" }} />
        ) : (
          <ChevronDown size={18} style={{ color: "#9AA8BD" }} />
        )}
      </button>

      {/* Panel content */}
      {expanded && (
        <div id="ai-panel-content" className="px-4 pb-4">
          {/* Divider */}
          <div
            style={{
              height: 1,
              background: "oklch(0.22 0.04 243)",
              marginBottom: 14,
            }}
          />

          {/* Action buttons */}
          <div className="flex gap-2 mb-3">
            {(Object.keys(QUESTION_LABELS) as QuestionType[]).map((type) => {
              const isActive = activeButton === type;
              return (
                <button
                  key={type}
                  type="button"
                  data-ocid={`ai-panel.btn-${type}`}
                  onClick={() => handleQuestionButton(type)}
                  className="flex-1 rounded-xl py-2 px-1 text-xs font-semibold transition-all"
                  style={{
                    background: isActive
                      ? "oklch(0.57 0.22 264 / 0.25)"
                      : "oklch(0.15 0.035 243)",
                    border: `1.5px solid ${
                      isActive
                        ? "oklch(0.57 0.22 264)"
                        : "oklch(0.25 0.045 243)"
                    }`,
                    color: isActive ? "#EAF1FF" : "#9AA8BD",
                    cursor: "pointer",
                    minHeight: 44,
                  }}
                  aria-label={QUESTION_LABELS[type]}
                  aria-pressed={isActive}
                >
                  {QUESTION_LABELS[type]}
                </button>
              );
            })}
          </div>

          {/* Static response */}
          {activeButton !== null && (
            <div
              data-ocid="ai-panel.response"
              className="rounded-xl p-3"
              style={{
                background: "oklch(0.15 0.035 243)",
                border: "1px solid oklch(0.22 0.04 243)",
              }}
            >
              <div className="flex items-center justify-between mb-2 gap-2">
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    background: "oklch(0.57 0.22 264 / 0.15)",
                    color: "oklch(0.75 0.15 264)",
                  }}
                >
                  {QUESTION_LABELS[activeButton]}
                </span>
                <button
                  type="button"
                  onClick={handleDismiss}
                  data-ocid="ai-panel.dismiss"
                  aria-label="Chiudi risposta"
                  className="flex items-center justify-center rounded-full transition-colors"
                  style={{
                    width: 22,
                    height: 22,
                    color: "#9AA8BD",
                    background: "oklch(0.12 0.03 243)",
                    border: "1px solid oklch(0.22 0.04 243)",
                    flexShrink: 0,
                  }}
                >
                  <X size={12} />
                </button>
              </div>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "#CBD5E8", lineHeight: 1.7 }}
              >
                {responses[activeButton]}
              </p>
            </div>
          )}

          {/* Hint when nothing is selected */}
          {activeButton === null && (
            <p
              className="text-xs text-center py-1"
              style={{ color: "oklch(0.58 0.06 243)" }}
            >
              Premi un pulsante per ricevere un consiglio
            </p>
          )}
        </div>
      )}
    </div>
  );
}
