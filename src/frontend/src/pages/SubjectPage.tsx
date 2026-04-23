import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Difficulty } from "../backend";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";
import DifficultyBadge from "../components/DifficultyBadge";
import TopicCard from "../components/TopicCard";
import { getSubjectConfig } from "../data/subjectConfig";
import {
  useGetAllSubjects,
  useGetReadTopicsForSubject,
  useGetTopicsBySubject,
} from "../hooks/useQueries";

type Filter = "tutti" | Difficulty;

const FILTERS: { label: string; value: Filter }[] = [
  { label: "Tutti", value: "tutti" },
  { label: "Facile", value: Difficulty.facile },
  { label: "Medio", value: Difficulty.media },
  { label: "Difficile", value: Difficulty.difficile },
];

const SKELETON_KEYS = ["t1", "t2", "t3", "t4", "t5", "t6"];

export default function SubjectPage() {
  const { subjectName } = useParams({ from: "/subject/$subjectName" });
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>("tutti");
  const [search, setSearch] = useState("");

  const config = getSubjectConfig(subjectName);

  const { data: topics, isLoading } = useGetTopicsBySubject(subjectName);
  const { data: subjects } = useGetAllSubjects();

  // Bulk-fetch read status for all topics in this subject (no per-card hooks)
  const allTopicIds = useMemo(() => (topics ?? []).map((t) => t.id), [topics]);
  const { readTopicIds } = useGetReadTopicsForSubject(subjectName, allTopicIds);

  const totalTopics = useMemo(() => {
    const subj = subjects?.find((s) => s.name === subjectName);
    return subj?.topics.length ?? 0;
  }, [subjects, subjectName]);

  const filteredTopics = useMemo(() => {
    // Return undefined (not []) when data hasn't arrived yet so the loading
    // skeleton is shown instead of an empty state.
    if (topics === undefined || topics === null) return undefined;
    let result = topics;
    if (filter !== "tutti") {
      result = result.filter((t) => t.difficulty === filter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((t) => {
        const ts = t as { summary?: string } & typeof t;
        return (
          t.title.toLowerCase().includes(q) ||
          (ts.summary?.toLowerCase() || "").includes(q)
        );
      });
    }
    return result;
  }, [topics, filter, search]);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      <AppHeader showSearch searchValue={search} onSearchChange={setSearch} />

      <main className="flex-1 mx-auto w-full max-w-[480px] px-4 pb-6 pt-4">
        {/* Back + Title */}
        <div className="flex items-center gap-3 mb-5">
          <button
            type="button"
            data-ocid="subject.back_button"
            onClick={() => navigate({ to: "/" })}
            className="flex items-center justify-center rounded-xl p-2 transition-colors"
            style={{
              background: "oklch(0.15 0.035 243)",
              border: "1px solid oklch(0.22 0.04 243)",
              color: "#EAF1FF",
            }}
            aria-label="Torna indietro"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div
              className="flex items-center justify-center rounded-xl text-xl flex-shrink-0"
              style={{
                width: 40,
                height: 40,
                background: `${config.color}22`,
                border: `1.5px solid ${config.color}44`,
              }}
              aria-hidden="true"
            >
              {config.emoji}
            </div>
            <div className="min-w-0">
              <h1
                className="font-bold text-base leading-tight truncate"
                style={{ color: "#EAF1FF" }}
              >
                {subjectName}
              </h1>
              <p className="text-xs" style={{ color: "#9AA8BD" }}>
                {totalTopics} argomenti
              </p>
            </div>
          </div>
        </div>

        {/* Difficulty Filters */}
        <div
          data-ocid="subject.filter.tab"
          className="flex gap-2 mb-5 overflow-x-auto pb-1"
          style={{ scrollbarWidth: "none" }}
        >
          {FILTERS.map((f) => (
            <button
              type="button"
              key={f.value}
              onClick={() => setFilter(f.value)}
              className="flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-semibold transition-all"
              style={{
                background:
                  filter === f.value
                    ? "oklch(0.57 0.22 264)"
                    : "oklch(0.15 0.035 243)",
                color: filter === f.value ? "#EAF1FF" : "#9AA8BD",
                border:
                  filter === f.value
                    ? "1px solid oklch(0.57 0.22 264)"
                    : "1px solid oklch(0.22 0.04 243)",
              }}
              aria-pressed={filter === f.value}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-xs mb-3" style={{ color: "#9AA8BD" }}>
          {filteredTopics !== undefined ? filteredTopics.length : "—"} argomenti
          {filter !== "tutti" && (
            <span className="ml-1">
              • <DifficultyBadge difficulty={filter as Difficulty} />
            </span>
          )}
        </p>

        {/* Topics list */}
        {isLoading || filteredTopics === undefined ? (
          <div data-ocid="topics.loading_state" className="flex flex-col gap-3">
            {SKELETON_KEYS.map((k) => (
              <Skeleton
                key={k}
                className="h-20 rounded-2xl"
                style={{ background: "oklch(0.14 0.03 243)" }}
              />
            ))}
          </div>
        ) : filteredTopics.length === 0 ? (
          <div
            data-ocid="topics.empty_state"
            className="text-center py-12"
            style={{ color: "#9AA8BD" }}
          >
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-sm">Nessun argomento trovato</p>
          </div>
        ) : (
          <div data-ocid="topics.list" className="flex flex-col gap-3">
            {filteredTopics.map((topic, i) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: i * 0.03 }}
              >
                <TopicCard
                  topic={topic}
                  subjectName={subjectName}
                  index={i + 1}
                  isRead={readTopicIds.has(topic.id)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <AppFooter />
    </div>
  );
}
