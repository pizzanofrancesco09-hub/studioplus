import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";
import SubjectCard from "../components/SubjectCard";
import { useGetAllSubjects, useGetUserProgress } from "../hooks/useQueries";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [showTimeout, setShowTimeout] = useState(false);
  const navigate = useNavigate();
  const {
    data: subjects,
    isLoading: loadingSubjects,
    isError,
    refetch,
  } = useGetAllSubjects();
  const { data: progressData } = useGetUserProgress();

  // Show a "Ricarica" button if still loading after 20 seconds
  useEffect(() => {
    if (!loadingSubjects) {
      setShowTimeout(false);
      return;
    }
    const timer = setTimeout(() => setShowTimeout(true), 20_000);
    return () => clearTimeout(timer);
  }, [loadingSubjects]);

  const progressMap = useMemo(() => {
    const map: Record<string, number> = {};
    if (progressData) {
      for (const [name, count] of progressData) {
        map[name] = Number(count);
      }
    }
    return map;
  }, [progressData]);

  const filteredSubjects = useMemo(() => {
    if (!subjects) return [];
    if (!search.trim()) return subjects;
    const q = search.toLowerCase();
    return subjects.filter((s) => s.name.toLowerCase().includes(q));
  }, [subjects, search]);

  const skeletonKeys = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"];

  // Determine which body to render
  const showSkeleton = loadingSubjects || subjects === undefined;
  const showError = !loadingSubjects && isError;
  const showEmpty =
    !loadingSubjects &&
    !isError &&
    subjects !== undefined &&
    filteredSubjects.length === 0;
  const showList = !showSkeleton && !showError && filteredSubjects.length > 0;

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "linear-gradient(160deg, #070A10 0%, #0B1220 100%)",
      }}
    >
      <AppHeader showSearch searchValue={search} onSearchChange={setSearch} />

      <main className="flex-1 mx-auto w-full max-w-[480px] px-4 pb-6 pt-5">
        <div className="mb-5">
          <h1 className="text-xl font-bold mb-1" style={{ color: "#EAF1FF" }}>
            Le tue materie
          </h1>
          <p className="text-sm" style={{ color: "#9AA8BD" }}>
            {subjects
              ? `${subjects.length} materie disponibili`
              : "Caricamento..."}
          </p>
        </div>

        {showSkeleton ? (
          <div
            data-ocid="subjects.loading_state"
            className="grid grid-cols-2 gap-3"
          >
            {skeletonKeys.map((k) => (
              <Skeleton
                key={k}
                className="h-44 rounded-2xl"
                style={{ background: "oklch(0.14 0.03 243)" }}
              />
            ))}
            {showTimeout && (
              <div className="col-span-2 flex flex-col items-center gap-3 pt-4">
                <p className="text-sm text-center" style={{ color: "#9AA8BD" }}>
                  Il caricamento sta richiedendo più tempo del solito...
                </p>
                <Button
                  data-ocid="subjects.reload_button"
                  onClick={() => {
                    setShowTimeout(false);
                    refetch();
                  }}
                  style={{
                    background: "oklch(0.57 0.22 264)",
                    color: "#EAF1FF",
                    border: "none",
                  }}
                >
                  Ricarica
                </Button>
              </div>
            )}
          </div>
        ) : showError ? (
          <div
            data-ocid="subjects.error_state"
            className="flex flex-col items-center gap-4 py-16"
            style={{ color: "#9AA8BD" }}
          >
            <p className="text-4xl">😕</p>
            <p className="text-sm text-center">
              Impossibile caricare le materie. Controlla la connessione e
              riprova.
            </p>
            <Button
              data-ocid="subjects.retry_button"
              onClick={() => refetch()}
              style={{
                background: "oklch(0.57 0.22 264)",
                color: "#EAF1FF",
                border: "none",
              }}
            >
              Riprova
            </Button>
          </div>
        ) : showEmpty ? (
          <div
            data-ocid="subjects.empty_state"
            className="text-center py-16"
            style={{ color: "#9AA8BD" }}
          >
            <p className="text-4xl mb-3">📚</p>
            <p className="text-sm">
              {search
                ? "Nessuna materia trovata"
                : "Nessuna materia disponibile"}
            </p>
          </div>
        ) : showList ? (
          <div data-ocid="subjects.list" className="grid grid-cols-2 gap-3">
            {filteredSubjects.map((subject, i) => (
              <motion.div
                key={subject.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: i * 0.04 }}
              >
                <SubjectCard
                  subject={subject}
                  readCount={progressMap[subject.name] ?? 0}
                  index={i + 1}
                />
              </motion.div>
            ))}
          </div>
        ) : null}

        {/* Quiz section */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.1 }}
          className="mt-5"
        >
          <h2 className="text-xl font-bold mb-3" style={{ color: "#EAF1FF" }}>
            Allenamento
          </h2>
          <button
            type="button"
            data-ocid="home.quiz_entry"
            onClick={() => navigate({ to: "/quiz" })}
            className="w-full rounded-2xl p-4 flex items-center gap-4 text-left active:scale-[0.97] transition-transform"
            style={{
              background: "oklch(0.14 0.04 264)",
              border: "1px solid oklch(0.28 0.08 264)",
              boxShadow:
                "0 4px 24px oklch(0 0 0 / 0.35), 0 1px 4px oklch(0 0 0 / 0.2)",
            }}
          >
            <span className="text-4xl select-none" aria-hidden="true">
              🧠
            </span>
            <div className="flex-1 min-w-0">
              <p
                className="text-base font-semibold"
                style={{ color: "#EAF1FF" }}
              >
                Quiz
              </p>
              <p className="text-xs mt-0.5" style={{ color: "#9AA8BD" }}>
                Metti alla prova le tue conoscenze
              </p>
            </div>
            <span style={{ color: "oklch(0.57 0.22 264)" }} className="text-lg">
              ›
            </span>
          </button>
        </motion.div>

        {/* Profile section */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.15 }}
          className="mt-3"
        >
          <button
            type="button"
            data-ocid="home.profile_entry"
            onClick={() => navigate({ to: "/profile" })}
            className="w-full rounded-2xl p-4 flex items-center gap-4 text-left active:scale-[0.97] transition-transform"
            style={{
              background: "oklch(0.14 0.04 264)",
              border: "1px solid oklch(0.28 0.08 264)",
              boxShadow:
                "0 4px 24px oklch(0 0 0 / 0.35), 0 1px 4px oklch(0 0 0 / 0.2)",
            }}
          >
            <span className="text-4xl select-none" aria-hidden="true">
              👤
            </span>
            <div className="flex-1 min-w-0">
              <p
                className="text-base font-semibold"
                style={{ color: "#EAF1FF" }}
              >
                Profilo
              </p>
              <p className="text-xs mt-0.5" style={{ color: "#9AA8BD" }}>
                Gestisci il tuo profilo e le tue statistiche
              </p>
            </div>
            <span style={{ color: "oklch(0.57 0.22 264)" }} className="text-lg">
              ›
            </span>
          </button>
        </motion.div>
      </main>

      <AppFooter />
    </div>
  );
}
