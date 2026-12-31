import type { SourceFailure } from '../../protocol/src/source.js';
import { SourceError } from './source-error.js';
export declare class PluginError extends SourceError {
    constructor(message: string, code?: SourceFailure);
}
