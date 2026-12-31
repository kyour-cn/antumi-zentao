export declare const PROMPT_PATTERN_MAX_LENGTH = 100;
export declare const PROMPT_MATCH_CHARS = 4000;
type CharTest = (code: number) => boolean;
type Assertion = (text: string, at: number) => boolean;
type Node = {
    kind: 'char';
    test: CharTest;
    next: number;
} | {
    kind: 'split';
    a: number;
    b: number;
} | {
    kind: 'assert';
    test: Assertion;
    next: number;
} | {
    kind: 'match';
};
export type PromptPattern = {
    readonly nodes: readonly Node[];
    readonly start: number;
};
export declare function promptPatternProblem(pattern: string): string | null;
export declare function compilePromptPattern(pattern: string): PromptPattern;
export declare function promptPatternMatches(program: PromptPattern, text: string): boolean;
export type PromptMatcher = {
    readonly keywords: readonly string[];
    readonly pattern: PromptPattern | null;
};
export declare function promptMatcher(match: {
    keywords?: readonly string[];
    pattern?: string;
}): PromptMatcher;
export declare function promptMatches(matcher: PromptMatcher, head: string, lower: () => string): boolean;
export {};
