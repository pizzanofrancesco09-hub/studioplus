import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Topic {
    id: string;
    title: string;
    difficulty: Difficulty;
}
export interface Subject {
    name: string;
    topics: Array<Topic>;
}
export interface UserProfile {
    nickname: string;
    name: string;
    surname: string;
    photoId: string;
}
export enum Difficulty {
    media = "media",
    facile = "facile",
    difficile = "difficile"
}
export interface backendInterface {
    filterTopicsByDifficulty(subjectName: string, difficulty: Difficulty): Promise<Array<Topic>>;
    /**
     * / Returns all registered content URLs as (subjectName, url) pairs.
     */
    getAllContentUrls(): Promise<Array<[string, string]>>;
    getAllSubjects(): Promise<Array<Subject>>;
    getBestScore(subjectName: string, topicId: string): Promise<{
        total: bigint;
        bestTime: bigint;
        score: bigint;
        percentage: bigint;
    } | null>;
    getSubject(subjectName: string): Promise<Subject>;
    /**
     * / Returns the object storage URL for the full content JSON of a subject.
     * / The frontend calls this and then fetches the JSON directly from the URL.
     */
    getSubjectContentUrl(subjectName: string): Promise<string | null>;
    getSubjectNames(): Promise<Array<string>>;
    getTopic(subjectName: string, topicId: string): Promise<Topic>;
    getTopics(subjectName: string): Promise<Array<Topic>>;
    getTopicsBySubject(subjectName: string): Promise<Array<Topic>>;
    getUserProfile(userId: string): Promise<UserProfile>;
    getUserProgress(userId: string): Promise<Array<[string, bigint]>>;
    getUserStats(userId: string): Promise<{
        quizzesDone: bigint;
        topicsRead: bigint;
    }>;
    hasReadTopic(userId: string, subjectName: string, topicId: string): Promise<boolean>;
    markTopic(userId: string, subjectName: string, topicId: string): Promise<void>;
    saveBestScore(subjectName: string, topicId: string, score: bigint, total: bigint, elapsedSeconds: bigint): Promise<void>;
    /**
     * / Register the object storage URL for a subject's content JSON file.
     */
    setSubjectContentUrl(subjectName: string, url: string): Promise<void>;
    unmarkTopic(userId: string, subjectName: string, topicId: string): Promise<void>;
    updateUserProfile(userId: string, name: string, surname: string, nickname: string, photoId: string): Promise<void>;
}
