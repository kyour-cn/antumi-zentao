export declare function translationChain(language: string): string[];
export declare function pickText<T>(texts: {
    readonly en: T;
} & {
    readonly [language: string]: T | undefined;
}, locale: string): T;
