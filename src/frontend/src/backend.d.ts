import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SavedResult {
    id: bigint;
    content: string;
    user: Principal;
    timestamp: Time;
    toolName: string;
}
export type Time = bigint;
export interface backendInterface {
    deleteSavedResult(id: bigint): Promise<void>;
    generateBios(brandName: string, niche: string, tone: string): Promise<Array<string>>;
    generateCTAs(niche: string, contentType: string): Promise<Array<string>>;
    generateCaptions(postType: string, mood: string, niche: string): Promise<Array<string>>;
    generateContentIdeas(niche: string, contentType: string): Promise<Array<string>>;
    generateDMReplies(dmType: string): Promise<Array<string>>;
    generateEngagementComments(niche: string): Promise<Array<string>>;
    generateHashtags(niche: string, postType: string, location: string): Promise<{
        viral: Array<string>;
        trending: Array<string>;
        lowCompetition: Array<string>;
    }>;
    generateReelHooks(reelType: string, tone: string): Promise<Array<string>>;
    generateStoryIdeas(niche: string): Promise<Array<string>>;
    generateUsernames(brandName: string, niche: string): Promise<Array<string>>;
    generateViralReelIdeas(niche: string): Promise<Array<string>>;
    getPostTimings(country: string): Promise<Array<[string, string]>>;
    getSavedResults(): Promise<Array<SavedResult>>;
    saveResult(toolName: string, content: string): Promise<bigint>;
}
