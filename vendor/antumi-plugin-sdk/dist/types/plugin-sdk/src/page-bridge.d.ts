import type { PluginEventName, PluginEventOf } from '../../protocol/src/plugin-events.js';
export { pickText } from '../../protocol/src/translation-chain.js';
export type PageTheme = {
    scheme: 'light' | 'dark';
    variables: Record<string, string>;
};
export type PageEventStatus = {
    state: 'idle' | 'pending' | 'active' | 'unsupported';
    granted: string[];
    refused: string[];
};
export type PageFile = {
    name: string;
    extension: string;
    size: number;
    modifiedAt: number;
    bytes: ArrayBuffer;
};
export type PageHost = {
    call<T = unknown>(method: string, params?: unknown): Promise<T>;
    readonly theme: PageTheme;
    readonly locale: string;
    readonly state: unknown;
    setState(value: unknown): void;
    onTheme(listener: (theme: PageTheme) => void): () => void;
    open(url: string): void;
    leave(): void;
    on<N extends PluginEventName>(name: N, callback: (event: PluginEventOf<N>) => void): () => void;
    readonly eventStatus: PageEventStatus;
    onEventStatus(listener: (status: PageEventStatus) => void): () => void;
    onFile(listener: (file: PageFile | null) => void): () => void;
};
export type PageWorker = typeof globalThis extends {
    Worker: {
        prototype: infer W;
    };
} ? W : unknown;
export declare function pageWorker(path: string): PageWorker;
export declare function connect(): Promise<PageHost>;
