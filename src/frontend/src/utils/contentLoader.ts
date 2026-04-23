/**
 * Content loader utility for StudioPlus.
 * Loads topic summaries and quiz questions from /content/*.json files.
 * Normalizes multiple JSON formats into a single internal QuizQuestion shape.
 * Uses an in-memory Map cache to avoid redundant network fetches.
 */

// ─── Types ─────────────────────────────────────────────────────────────────────

export interface QuizQuestion {
  id: string;
  questionText: string;
  quizType: "multipleChoice" | "trueFalse";
  options: string[];
  correctOptionIndex: number;
}

export interface TopicContent {
  id: string;
  title: string;
  difficulty: string;
  summary: string;
  questions: QuizQuestion[];
}

export interface SubjectContent {
  subjectName: string;
  topics: TopicContent[];
}

// ─── Raw JSON formats ──────────────────────────────────────────────────────────

// Format A: italiano, storia, matematica — uses "quiz" key with questionText/correctOptionIndex
interface FormatAQuestion {
  id: string;
  questionText: string;
  options: string[];
  correctOptionIndex: number;
}

interface FormatATopic {
  id: string;
  title: string;
  difficulty: string;
  summary: string;
  quiz: {
    multipleChoice: FormatAQuestion[];
    trueFalse: FormatAQuestion[];
  };
}

interface FormatAFile {
  subjectName: string;
  topics: FormatATopic[];
}

// Format B: educazione-fisica, meccanica, religione, diagnostica, elettrica-elettronica
// Uses flat "quizQuestions" array with "question"/"correctAnswer" fields
interface FormatBQuestion {
  id: string;
  type: string; // "multipleChoice" | "trueFalse"
  question: string;
  options: string[];
  correctAnswer: string;
}

interface FormatBTopic {
  id: string;
  title: string;
  difficulty: string;
  summary: string;
  quizQuestions: FormatBQuestion[];
}

interface FormatBFile {
  subjectName: string;
  topics: FormatBTopic[];
}

// Format C: inglese — mixed format with three topic variants:
//   C1: "questions": { "multipleChoice": [...], "trueFalse": [...] } with questionText/correctOptionIndex
//   C2: flat "multipleChoice": [...], "trueFalse": [...] at topic level with "question"/"correctAnswer"
interface FormatCLegacyQuestion {
  id: string;
  question?: string;
  questionText?: string;
  options: string[];
  correctAnswer?: string;
  correctOptionIndex?: number;
}

interface FormatCTopic {
  id: string;
  title: string;
  difficulty: string;
  summary: string;
  // C1 variant: nested under "questions" key
  questions?: {
    multipleChoice?: FormatCLegacyQuestion[];
    trueFalse?: FormatCLegacyQuestion[];
  };
  // C2 variant: flat at topic level
  multipleChoice?: FormatCLegacyQuestion[];
  trueFalse?: FormatCLegacyQuestion[];
}

interface FormatCFile {
  subjectName: string;
  topics: FormatCTopic[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type RawSubjectFile =
  | FormatAFile
  | FormatBFile
  | FormatCFile
  | Record<string, any>;

// ─── Subject → file slug mapping ──────────────────────────────────────────────

const SUBJECT_SLUG_MAP: Record<string, string> = {
  italiano: "italiano",
  storia: "storia",
  matematica: "matematica",
  inglese: "inglese",
  religione: "religione",
  "educazione fisica": "educazione-fisica",
  meccanica: "meccanica",
  "elettrica/elettronica": "elettrica-elettronica",
  "elettrica-elettronica": "elettrica-elettronica",
  "diagnostica e manutenzione": "diagnostica",
  diagnostica: "diagnostica",
  fisica: "fisica",
  scienze: "scienze",
  filosofia: "filosofia",
  "educazione civica": "educazione-civica",
  "educazione-civica": "educazione-civica",
  informatica: "informatica",
  arte: "arte",
  diritto: "diritto",
};

export function getSubjectFileSlug(subjectName: string): string {
  const key = subjectName.toLowerCase().trim();
  const slug = SUBJECT_SLUG_MAP[key];
  if (slug) return slug;
  return key.replace(/\s+/g, "-").replace(/\//g, "-");
}

// ─── Normalization helpers ─────────────────────────────────────────────────────

/** Convert a legacy question (either format) to a canonical QuizQuestion. */
function normalizeLegacyQuestion(
  q: FormatCLegacyQuestion,
  quizType: "multipleChoice" | "trueFalse",
): QuizQuestion {
  // Prefer questionText; fall back to question
  const questionText = q.questionText ?? q.question ?? "";
  // Prefer correctOptionIndex; fall back to deriving from correctAnswer
  let correctOptionIndex = q.correctOptionIndex ?? -1;
  if (correctOptionIndex < 0 && q.correctAnswer !== undefined) {
    correctOptionIndex = q.options.indexOf(q.correctAnswer);
    if (correctOptionIndex < 0) correctOptionIndex = 0;
  }
  if (correctOptionIndex < 0) correctOptionIndex = 0;
  return {
    id: q.id,
    questionText,
    quizType,
    options: q.options,
    correctOptionIndex,
  };
}

// ─── Format detection ──────────────────────────────────────────────────────────

function isFormatA(raw: RawSubjectFile): raw is FormatAFile {
  const topics = (raw as FormatAFile).topics;
  if (!topics || topics.length === 0) return false;
  const first = topics[0] as FormatATopic;
  // Only treat as Format A if quiz object is present AND has actual questions.
  // An empty quiz: {multipleChoice:[], trueFalse:[]} alongside a quizQuestions
  // array is a malformed file — fall through to Format B detection instead.
  if (!first.quiz || typeof first.quiz !== "object") return false;
  const mc = first.quiz.multipleChoice;
  const tf = first.quiz.trueFalse;
  return (
    (Array.isArray(mc) && mc.length > 0) || (Array.isArray(tf) && tf.length > 0)
  );
}

function isFormatB(raw: RawSubjectFile): raw is FormatBFile {
  const topics = (raw as FormatBFile).topics;
  if (!topics || topics.length === 0) return false;
  const first = topics[0] as FormatBTopic;
  return Array.isArray(first.quizQuestions);
}

function isFormatC(raw: RawSubjectFile): raw is FormatCFile {
  const topics = (raw as FormatCFile).topics;
  if (!topics || topics.length === 0) return false;
  const first = topics[0] as FormatCTopic;
  // Has "questions" key (not "quiz") OR has flat multipleChoice/trueFalse at topic level
  return (
    (!!first.questions && typeof first.questions === "object") ||
    Array.isArray(first.multipleChoice) ||
    Array.isArray(first.trueFalse)
  );
}

// ─── Format normalizers ────────────────────────────────────────────────────────

function normalizeFormatA(raw: FormatAFile): SubjectContent {
  return {
    subjectName: raw.subjectName,
    topics: raw.topics.map((t) => {
      const mc: QuizQuestion[] = (t.quiz?.multipleChoice ?? []).map((q) => ({
        id: q.id,
        questionText: q.questionText,
        quizType: "multipleChoice" as const,
        options: q.options,
        correctOptionIndex: q.correctOptionIndex,
      }));
      const tf: QuizQuestion[] = (t.quiz?.trueFalse ?? []).map((q) => ({
        id: q.id,
        questionText: q.questionText,
        quizType: "trueFalse" as const,
        options: q.options,
        correctOptionIndex: q.correctOptionIndex,
      }));
      return {
        id: t.id,
        title: t.title,
        difficulty: t.difficulty,
        summary: t.summary,
        questions: [...mc, ...tf],
      };
    }),
  };
}

function normalizeFormatB(raw: FormatBFile): SubjectContent {
  return {
    subjectName: raw.subjectName,
    topics: raw.topics.map((t) => {
      const questions: QuizQuestion[] = (t.quizQuestions ?? []).map((q) => {
        const qType: "multipleChoice" | "trueFalse" =
          q.type === "trueFalse" ? "trueFalse" : "multipleChoice";
        const idx = q.options.indexOf(q.correctAnswer);
        return {
          id: q.id,
          questionText: q.question,
          quizType: qType,
          options: q.options,
          correctOptionIndex: idx >= 0 ? idx : 0,
        };
      });
      return {
        id: t.id,
        title: t.title,
        difficulty: t.difficulty,
        summary: t.summary,
        questions,
      };
    }),
  };
}

function normalizeFormatC(raw: FormatCFile): SubjectContent {
  return {
    subjectName: raw.subjectName,
    topics: raw.topics.map((t) => {
      // C1: questions nested under "questions" key
      const nested = t.questions;
      // C2: flat multipleChoice/trueFalse at topic level
      const flatMC = t.multipleChoice;
      const flatTF = t.trueFalse;

      const mcSrc: FormatCLegacyQuestion[] = (nested?.multipleChoice ??
        flatMC ??
        []) as FormatCLegacyQuestion[];
      const tfSrc: FormatCLegacyQuestion[] = (nested?.trueFalse ??
        flatTF ??
        []) as FormatCLegacyQuestion[];

      const mc = mcSrc.map((q) => normalizeLegacyQuestion(q, "multipleChoice"));
      const tf = tfSrc.map((q) => normalizeLegacyQuestion(q, "trueFalse"));

      return {
        id: t.id,
        title: t.title,
        difficulty: t.difficulty,
        summary: t.summary,
        questions: [...mc, ...tf],
      };
    }),
  };
}

// Format D: topics have a "quiz" key with empty arrays (or missing) and no quizQuestions.
// This is a degraded state where quiz data is missing but summaries are present.
// We normalise it so topics and summaries are still accessible.
function isFormatD(raw: RawSubjectFile): raw is FormatAFile {
  const topics = (raw as FormatAFile).topics;
  if (!topics || topics.length === 0) return false;
  // Must have at least one topic that has a summary field
  return topics.some((t) => typeof (t as FormatATopic).summary === "string");
}

function normalizeFormatD(raw: FormatAFile): SubjectContent {
  return {
    subjectName: raw.subjectName,
    topics: raw.topics.map((t) => ({
      id: t.id,
      title: t.title,
      difficulty: t.difficulty,
      summary: t.summary,
      questions: [],
    })),
  };
}

function normalizeRawFile(raw: RawSubjectFile): SubjectContent {
  if (isFormatA(raw)) return normalizeFormatA(raw);
  if (isFormatB(raw)) return normalizeFormatB(raw);
  if (isFormatC(raw)) return normalizeFormatC(raw);
  // Format D: topics exist with summaries but no quiz data
  if (isFormatD(raw)) return normalizeFormatD(raw);
  // Final fallback: return empty subject
  return {
    subjectName: (raw as FormatAFile).subjectName ?? "Unknown",
    topics: [],
  };
}

// ─── In-memory cache ───────────────────────────────────────────────────────────

const subjectCache = new Map<string, SubjectContent>();
const inflight = new Map<string, Promise<SubjectContent>>();

export async function loadSubjectContent(
  subjectName: string,
): Promise<SubjectContent> {
  const key = subjectName.toLowerCase().trim();

  const cached = subjectCache.get(key);
  if (cached) return cached;

  const existing = inflight.get(key);
  if (existing) return existing;

  const slug = getSubjectFileSlug(subjectName);
  const url = `/content/${slug}.json`;

  const promise = (async () => {
    const response = await fetch(url);
    if (!response.ok) {
      inflight.delete(key);
      throw new Error(
        `Impossibile caricare i contenuti per "${subjectName}" (${url}): ${response.status}`,
      );
    }
    const raw = (await response.json()) as RawSubjectFile;
    const normalized = normalizeRawFile(raw);
    subjectCache.set(key, normalized);
    inflight.delete(key);
    return normalized;
  })().catch((err: unknown) => {
    inflight.delete(key);
    throw err;
  });

  inflight.set(key, promise);
  return promise;
}

// ─── Public helpers ────────────────────────────────────────────────────────────

export async function getTopicSummary(
  subjectName: string,
  topicId: string,
): Promise<string> {
  const content = await loadSubjectContent(subjectName);
  const topic = content.topics.find((t) => t.id === topicId);
  return topic?.summary ?? "";
}

/** Fisher-Yates shuffle — returns a new shuffled copy (does NOT mutate the original) */
function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export async function getQuizQuestions(
  subjectName: string,
  topicId: string,
  quizType: "multipleChoice" | "trueFalse",
): Promise<QuizQuestion[]> {
  const content = await loadSubjectContent(subjectName);
  const topic = content.topics.find((t) => t.id === topicId);
  if (!topic) return [];
  const filtered = topic.questions.filter((q) => q.quizType === quizType);
  return shuffleArray(filtered);
}
