import type { SourceFailure, SourceProblem } from '../../protocol/src/source.js';
export declare class SourceError extends Error {
    readonly code: SourceFailure;
    constructor(code: SourceFailure, message: string);
}
export declare function sourceProblem(error: unknown): SourceProblem;
