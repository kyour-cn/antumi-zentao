import type { LoginNotice, LoginPrompt, SourceIssue } from '../../protocol/src/source.js';
import type { SourceCommentOptions, SourceCommentPage } from '../../protocol/src/source-comments.js';
import type { PluginCredential, PluginResult } from '../../protocol/src/plugin.js';
import type { SourceCommentResult, SourceStatusResult, SourceTransitions, SourceTransitionValues, SourceUser } from '../../protocol/src/source-writeback.js';
export type SourceSettings = Readonly<Record<string, string>>;
export type SourceCredential = PluginCredential;
export type SourceIssueDetail = Omit<PluginResult<'fetch'>, 'images'> & {
    images?: readonly {
        name: string;
        bytes: Uint8Array;
    }[];
};
export type SourceFetchOptions = {
    images: boolean;
};
export type SourceTransitionRequest = {
    values?: SourceTransitionValues;
};
export type LoginSession = {
    prompt(prompt: LoginPrompt): Promise<string>;
    notify(notice: LoginNotice): void;
};
export type SourcePlugin = {
    readonly id: string;
    comments?(settings: SourceSettings, credential: SourceCredential, key: string, signal: AbortSignal, options: SourceCommentOptions): Promise<SourceCommentPage>;
    image?(settings: SourceSettings, credential: SourceCredential, key: string, id: string, signal: AbortSignal): Promise<{
        name: string;
        bytes: Uint8Array;
    }>;
    transitions?(settings: SourceSettings, credential: SourceCredential, key: string, signal: AbortSignal): Promise<SourceTransitions>;
    transition?(settings: SourceSettings, credential: SourceCredential, key: string, id: string, signal: AbortSignal, request?: SourceTransitionRequest): Promise<SourceStatusResult>;
    comment?(settings: SourceSettings, credential: SourceCredential, key: string, comment: {
        markdown: string;
        writeId: string;
        mentions?: readonly SourceUser[];
    }, signal: AbortSignal): Promise<SourceCommentResult>;
    normalizeSettings(values: SourceSettings): Record<string, string> | Promise<Record<string, string>>;
    normalizeKey?(key: string): string | Promise<string>;
    envCredential?(env: Readonly<Record<string, string | undefined>>): SourceCredential | null;
    login(session: LoginSession, settings: SourceSettings, signal: AbortSignal): Promise<{
        credential: SourceCredential;
        account: string;
    }>;
    list(settings: SourceSettings, credential: SourceCredential, signal: AbortSignal): Promise<SourceIssue[]>;
    fetch(settings: SourceSettings, credential: SourceCredential, key: string, signal: AbortSignal, options?: SourceFetchOptions): Promise<SourceIssueDetail>;
};
