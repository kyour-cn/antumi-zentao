import { type PluginHostAnswer, type PluginHostMethod, type PluginHostParams, type PluginHostResult } from '../../protocol/src/plugin-host.js';
import type { z } from 'zod';
export declare class PluginHostError extends Error {
    readonly code: string;
    constructor(code: string, message: string);
}
export type Json = Exclude<PluginHostResult<'storage.get'>['value'], undefined>;
export type PluginHostClient = {
    call<M extends PluginHostMethod>(method: M, params: PluginHostParams<M>): Promise<PluginHostResult<M>>;
    has(method: PluginHostMethod): boolean;
    readonly storage: {
        get(key: string): Promise<Json | undefined>;
        set(key: string, value: Json): Promise<void>;
        delete(key: string): Promise<boolean>;
        keys(prefix?: string): Promise<string[]>;
    };
};
type HostAnswer = z.output<typeof PluginHostAnswer>;
export declare function hostChannel(options: {
    supported: boolean;
    methods?: readonly string[];
    signal: AbortSignal;
    send(message: {
        type: 'host';
        id: string;
        method: string;
        params: unknown;
    }): void;
}): {
    client: PluginHostClient;
    busy: () => boolean;
    answer(message: HostAnswer): boolean;
    close: () => void;
};
export {};
