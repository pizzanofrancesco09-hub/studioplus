import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import { CheckCircle, ChevronLeft, Circle } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import AIPanel from "../components/AIPanel";
import AppFooter from "../components/AppFooter";
import DifficultyBadge from "../components/DifficultyBadge";
import { getSubjectConfig } from "../data/subjectConfig";
import {
  useGetTopic,
  useHasReadTopic,
  useMarkTopic,
  useUnmarkTopic,
} from "../hooks/useQueries";

const SKELETON_LINE_KEYS = ["l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8"];

export default function TopicPage() {
  const { subjectName, topicId } = useParams({
    from: "/subject/$subjectName/topic/$topicId",
  });
  const navigate = useNavigate();
  const config = getSubjectConfig(subjectName);

  const { data: topic, isLoading: loadingTopic } = useGetTopic(
    subjectName,
    topicId,
  );
  const { data: hasRead, isLoading: loadingRead } = useHasReadTopic(
    subjectName,
    topicId,
  );

  const markMutation = useMarkTopic();
  const unmarkMutation = useUnmarkTopic();

  const isPending = markMutation.isPending || unmarkMutation.isPending;

  function handleToggleRead() {
    if (isPending) return;
    if (hasRead) {
      unmarkMutation.mutate(
        { subjectName, topicId },
        {
          onSuccess: () => toast.success("Argomento rimosso dai letti"),
          onError: () => toast.error("Errore, riprova"),
        },
      );
    } else {
      markMutation.mutate(
        { subjectName, topicId },
        {
          onSuccess: () => toast.success("Argomento segnato come letto! ✓"),
          onError: () => toast.error("Errore, riprova"),
        },
      );
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-30 w-full"
        style={{
          background: "oklch(0.10 0.025 243)",
          borderBottom: "1px solid oklch(0.22 0.04 243)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="mx-auto max-w-[480px] px-4 py-3 flex items-center gap-3">
          <button
            type="button"
            data-ocid="topic.back_button"
            onClick={() =>
              navigate({
                to: "/subject/$subjectName",
                params: { subjectName },
              })
            }
            className="flex items-center justify-center rounded-xl p-2 transition-colors flex-shrink-0"
            style={{
              background: "oklch(0.15 0.035 243)",
              border: "1px solid oklch(0.22 0.04 243)",
              color: "#EAF1FF",
            }}
            aria-label="Torna indietro"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div
              className="flex items-center justify-center rounded-lg text-lg flex-shrink-0"
              style={{
                width: 32,
                height: 32,
                background: `${config.color}22`,
                border: `1.5px solid ${config.color}44`,
              }}
              aria-hidden="true"
            >
              {config.emoji}
            </div>
            <span
              className="text-sm font-semibold truncate"
              style={{ color: "#9AA8BD" }}
            >
              {subjectName}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-[480px] px-4 pb-6 pt-5">
        {loadingTopic ? (
          <div data-ocid="topic.loading_state" className="flex flex-col gap-4">
            <Skeleton
              className="h-8 w-3/4 rounded-lg"
              style={{ background: "oklch(0.14 0.03 243)" }}
            />
            <Skeleton
              className="h-5 w-24 rounded-full"
              style={{ background: "oklch(0.14 0.03 243)" }}
            />
            <div className="flex flex-col gap-3">
              {SKELETON_LINE_KEYS.map((k) => (
                <Skeleton
                  key={k}
                  className="h-4 rounded"
                  style={{ background: "oklch(0.14 0.03 243)" }}
                />
              ))}
            </div>
          </div>
        ) : !topic ? (
          <div
            data-ocid="topic.error_state"
            className="text-center py-16"
            style={{ color: "#9AA8BD" }}
          >
            <p className="text-4xl mb-3">❌</p>
            <p className="text-sm">Argomento non trovato</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Title + Badge */}
            <div className="mb-4">
              <h1
                className="text-xl font-bold mb-2 leading-snug"
                style={{ color: "#EAF1FF" }}
              >
                {topic.title}
              </h1>
              <DifficultyBadge difficulty={topic.difficulty} size="md" />
            </div>

            {/* Summary */}
            <div
              className="rounded-2xl p-5 mb-6"
              style={{
                background: "oklch(0.12 0.03 243)",
                border: "1px solid oklch(0.22 0.04 243)",
              }}
            >
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#CBD5E8", lineHeight: 1.8 }}
              >
                {topic.summary ?? ""}
              </p>
            </div>

            {/* Mark as read button */}
            {loadingRead ? (
              <Skeleton
                className="h-12 w-full rounded-full"
                style={{ background: "oklch(0.14 0.03 243)" }}
              />
            ) : (
              <Button
                type="button"
                data-ocid="topic.submit_button"
                onClick={handleToggleRead}
                disabled={isPending}
                className="w-full h-12 rounded-full font-semibold text-sm transition-all"
                style={
                  hasRead
                    ? {
                        background: "rgba(16, 185, 129, 0.15)",
                        border: "1.5px solid rgba(16, 185, 129, 0.4)",
                        color: "#34D399",
                      }
                    : {
                        background: "oklch(0.57 0.22 264)",
                        border: "1.5px solid oklch(0.57 0.22 264)",
                        color: "#EAF1FF",
                      }
                }
              >
                {hasRead ? (
                  <>
                    <CheckCircle size={16} className="mr-2" />
                    Già letto ✓
                  </>
                ) : (
                  <>
                    <Circle size={16} className="mr-2" />
                    Segna come letto
                  </>
                )}
              </Button>
            )}
            {/* AI Panel */}
            <AIPanel
              subjectName={subjectName}
              topicId={topicId}
              topicSummary={topic.summary ?? ""}
            />
          </motion.div>
        )}
      </main>

      <AppFooter />
    </div>
  );
}
