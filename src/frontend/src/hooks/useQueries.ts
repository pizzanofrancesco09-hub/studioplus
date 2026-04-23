import { useActor } from "@caffeineai/core-infrastructure";
import {
  useMutation,
  useQueries,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { Subject, Topic } from "../backend";
import { Difficulty, createActor } from "../backend";

/** Topic enriched with summary loaded from object storage */
export interface TopicWithSummary extends Topic {
  summary?: string;
}
import {
  getTopicSummary,
  getQuizQuestions as loadQuizQuestions,
} from "../utils/contentLoader";
import type { QuizQuestion } from "../utils/contentLoader";

export type { QuizQuestion };

const USER_ID = "user-default";

export function useGetAllSubjects() {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const query = useQuery<Subject[]>({
    queryKey: ["subjects"],
    queryFn: async () => {
      // Belt-and-suspenders guard: if somehow called before actor is ready,
      // throw so React Query retries instead of caching an empty array.
      if (!actor) throw new Error("Actor not ready");
      return actor.getAllSubjects();
    },
    // Only run when the actor is fully initialised — prevents the [] race condition
    enabled: actorReady,
    // Cache results for 5 minutes so navigation doesn't cause blank flickers
    staleTime: 5 * 60 * 1000,
    // Retry up to 3 times with 2 s delay in case of transient errors
    retry: 3,
    retryDelay: 2000,
  });
  // Expose isLoading=true whenever the actor isn't ready yet so every consumer
  // shows its skeleton instead of an empty state.
  return {
    ...query,
    isLoading: query.isLoading || !actorReady,
  };
}

export function useGetSubject(subjectName: string) {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const query = useQuery<Subject>({
    queryKey: ["subject", subjectName],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getSubject(subjectName);
    },
    enabled: actorReady && !!subjectName,
    staleTime: 5 * 60 * 1000,
    retry: 3,
    retryDelay: 2000,
  });
  return {
    ...query,
    isLoading: query.isLoading || !actorReady,
  };
}

export function useGetTopicsBySubject(subjectName: string) {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const query = useQuery<Topic[]>({
    queryKey: ["topics", subjectName],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getTopicsBySubject(subjectName);
    },
    enabled: actorReady && !!subjectName,
    staleTime: 5 * 60 * 1000,
    retry: 3,
    retryDelay: 2000,
  });
  // Expose isLoading=true while actor isn't ready so consumers show skeleton
  // instead of an empty state before data arrives.
  return {
    ...query,
    isLoading: query.isLoading || !actorReady,
  };
}

/** Returns topic metadata from backend + summary loaded from local JSON. */
export function useGetTopic(subjectName: string, topicId: string) {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const query = useQuery<TopicWithSummary>({
    queryKey: ["topic", subjectName, topicId],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      const [meta, summary] = await Promise.all([
        actor.getTopic(subjectName, topicId),
        getTopicSummary(subjectName, topicId).catch(() => ""),
      ]);
      return { ...meta, summary: summary || "" };
    },
    enabled: actorReady && !!subjectName && !!topicId,
    staleTime: 5 * 60 * 1000,
    retry: 3,
    retryDelay: 2000,
  });
  return {
    ...query,
    isLoading: query.isLoading || !actorReady,
  };
}

export function useGetUserProgress() {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const query = useQuery<Array<[string, bigint]>>({
    queryKey: ["progress", USER_ID],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getUserProgress(USER_ID);
    },
    enabled: actorReady,
    staleTime: 5 * 60 * 1000,
    retry: 3,
    retryDelay: 2000,
  });
  return {
    ...query,
    isLoading: query.isLoading || !actorReady,
  };
}

export function useHasReadTopic(subjectName: string, topicId: string) {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const query = useQuery<boolean>({
    queryKey: ["hasRead", USER_ID, subjectName, topicId],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.hasReadTopic(USER_ID, subjectName, topicId);
    },
    enabled: actorReady && !!subjectName && !!topicId,
    staleTime: 5 * 60 * 1000,
    retry: 3,
    retryDelay: 2000,
  });
  return {
    ...query,
    isLoading: query.isLoading || !actorReady,
  };
}

/**
 * Bulk-fetches read status for all topics in a subject using useQueries.
 * Returns a Set<string> of topic IDs the user has read.
 */
export function useGetReadTopicsForSubject(
  subjectName: string,
  topicIds: string[],
) {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;

  const results = useQueries({
    queries: topicIds.map((topicId) => ({
      queryKey: ["hasRead", USER_ID, subjectName, topicId],
      queryFn: async (): Promise<boolean> => {
        if (!actor) throw new Error("Actor not ready");
        return actor.hasReadTopic(USER_ID, subjectName, topicId);
      },
      enabled: actorReady && !!subjectName && !!topicId,
      staleTime: 5 * 60 * 1000,
      retry: 3,
      retryDelay: 2000,
    })),
  });

  const readTopicIds = new Set<string>();
  topicIds.forEach((topicId, idx) => {
    if (results[idx]?.data === true) {
      readTopicIds.add(topicId);
    }
  });

  return {
    readTopicIds,
    isLoading: !actorReady || results.some((r) => r.isLoading),
  };
}

export function useMarkTopic() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      subjectName,
      topicId,
    }: { subjectName: string; topicId: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.markTopic(USER_ID, subjectName, topicId);
    },
    onSuccess: (_data, { subjectName, topicId }) => {
      queryClient.invalidateQueries({
        queryKey: ["hasRead", USER_ID, subjectName, topicId],
      });
      queryClient.invalidateQueries({ queryKey: ["progress", USER_ID] });
    },
  });
}

export function useUnmarkTopic() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      subjectName,
      topicId,
    }: { subjectName: string; topicId: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.unmarkTopic(USER_ID, subjectName, topicId);
    },
    onSuccess: (_data, { subjectName, topicId }) => {
      queryClient.invalidateQueries({
        queryKey: ["hasRead", USER_ID, subjectName, topicId],
      });
      queryClient.invalidateQueries({ queryKey: ["progress", USER_ID] });
    },
  });
}

export function useFilterTopicsByDifficulty(
  subjectName: string,
  difficulty: Difficulty | null,
) {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const query = useQuery<Topic[]>({
    queryKey: ["filteredTopics", subjectName, difficulty],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      if (!difficulty) throw new Error("No difficulty");
      return actor.filterTopicsByDifficulty(subjectName, difficulty);
    },
    enabled: actorReady && !!subjectName && !!difficulty,
  });
  return { ...query, isLoading: query.isLoading || !actorReady };
}

/** Fetches quiz questions from local JSON content (not backend). */
export function useGetQuizQuestions() {
  return useMutation({
    mutationFn: async ({
      subjectName,
      topicId,
      quizType,
    }: {
      subjectName: string;
      topicId: string;
      quizType: "multipleChoice" | "trueFalse";
    }) => {
      return loadQuizQuestions(subjectName, topicId, quizType);
    },
  });
}

export interface BestScore {
  score: bigint;
  total: bigint;
  percentage: bigint;
  bestTime: bigint;
}

export function useGetBestScore(subjectName: string, topicId: string) {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const query = useQuery<BestScore | null>({
    queryKey: ["bestScore", subjectName, topicId],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      const raw = await actor.getBestScore(subjectName, topicId);
      if (!raw) return null;
      const rawAny = raw as typeof raw & { bestTime?: bigint };
      return {
        score: raw.score,
        total: raw.total,
        percentage: raw.percentage,
        bestTime: rawAny.bestTime ?? BigInt(0),
      };
    },
    enabled: actorReady && !!subjectName && !!topicId,
    staleTime: 5 * 60 * 1000,
    retry: 3,
    retryDelay: 2000,
  });
  return {
    ...query,
    isLoading: query.isLoading || !actorReady,
  };
}

export function useGetAllBestScores(subjectName: string, topicIds: string[]) {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const results = useQueries({
    queries: topicIds.map((topicId) => ({
      queryKey: ["bestScore", subjectName, topicId],
      queryFn: async (): Promise<BestScore | null> => {
        if (!actor) throw new Error("Actor not ready");
        const raw = await actor.getBestScore(subjectName, topicId);
        if (!raw) return null;
        const rawAny = raw as typeof raw & { bestTime?: bigint };
        return {
          score: raw.score,
          total: raw.total,
          percentage: raw.percentage,
          bestTime: rawAny.bestTime ?? BigInt(0),
        };
      },
      enabled: actorReady && !!subjectName && !!topicId,
      staleTime: 5 * 60 * 1000,
      retry: 3,
      retryDelay: 2000,
    })),
  });

  const scoresMap = new Map<string, BestScore>();
  topicIds.forEach((topicId, idx) => {
    const data = results[idx]?.data;
    if (data) scoresMap.set(topicId, data);
  });

  return {
    scoresMap,
    isLoading: !actorReady || results.some((r) => r.isLoading),
  };
}

export function useSaveBestScore() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      subjectName,
      topicId,
      score,
      total,
      elapsedSeconds,
    }: {
      subjectName: string;
      topicId: string;
      score: number;
      total: number;
      elapsedSeconds: number;
    }) => {
      if (!actor) throw new Error("No actor");
      // Cast to extended type to support the new elapsedSeconds parameter
      // (bindings will be regenerated after backend deploy)
      const actorExt = actor as typeof actor & {
        saveBestScore(
          s: string,
          t: string,
          sc: bigint,
          tot: bigint,
          el: bigint,
        ): Promise<void>;
      };
      return actorExt.saveBestScore(
        subjectName,
        topicId,
        BigInt(score),
        BigInt(total),
        BigInt(elapsedSeconds),
      );
    },
    onSuccess: (_data, { subjectName, topicId }) => {
      queryClient.invalidateQueries({
        queryKey: ["bestScore", subjectName, topicId],
      });
    },
  });
}

// ─── User Profile hooks ───────────────────────────────────────────────────────

export interface UserProfile {
  name: string;
  surname: string;
  nickname: string;
  photoId: string;
}

export interface UserStats {
  topicsRead: bigint;
  quizzesDone: bigint;
}

export function useGetUserProfile() {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const query = useQuery<UserProfile>({
    queryKey: ["userProfile", USER_ID],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getUserProfile(USER_ID);
    },
    enabled: actorReady,
    staleTime: 5 * 60 * 1000,
    retry: 3,
    retryDelay: 2000,
  });
  return {
    ...query,
    isLoading: query.isLoading || !actorReady,
  };
}

export function useUpdateUserProfile() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      surname,
      nickname,
      photoId,
    }: {
      name: string;
      surname: string;
      nickname: string;
      photoId: string;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.updateUserProfile(USER_ID, name, surname, nickname, photoId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userProfile", USER_ID] });
    },
  });
}

export function useGetUserStats() {
  const { actor, isFetching } = useActor(createActor);
  const actorReady = !!actor && !isFetching;
  const query = useQuery<UserStats>({
    queryKey: ["userStats", USER_ID],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getUserStats(USER_ID);
    },
    enabled: actorReady,
    staleTime: 2 * 60 * 1000,
    retry: 3,
    retryDelay: 2000,
  });
  return {
    ...query,
    isLoading: query.isLoading || !actorReady,
  };
}

export { Difficulty, USER_ID };
