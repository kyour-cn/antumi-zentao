import { type PluginBeforeToolAnswer, type PluginToolCall } from '../../protocol/src/plugin-before-tool.js';
import type { Readable, Writable } from 'node:stream';
import { PluginMessage } from '../../protocol/src/plugin.js';
import { PluginBrowserRequest, PluginBrowserResult } from '../../protocol/src/plugin-browser.js';
import { type PluginCallContext } from '../../protocol/src/plugin-host.js';
import type { PluginEvent, PluginEventName, PluginEventOf } from '../../protocol/src/plugin-events.js';
import type { PluginCommandArgs, PluginCommandResult } from '../../protocol/src/plugin-commands.js';
import type { PluginView, PluginViewTarget } from '../../protocol/src/plugin-views.js';
import type { PluginMentionItem, PluginMentionResolved } from '../../protocol/src/plugin-mentions.js';
import type { PluginMemoryAnswer, PluginMemoryMessage } from '../../protocol/src/plugin-memory.js';
import { type PluginToolArgs, type PluginToolResult } from '../../protocol/src/plugin-tools.js';
import type { PluginQuotaReading } from '../../protocol/src/plugin-quotas.js';
import type { PluginCheckinClaim, PluginCheckinInspection, PluginCheckinReceipt } from '../../protocol/src/plugin-checkins.js';
import type { SourcePlugin } from './source-plugin.js';
import { type PluginHostClient } from './plugin-host-client.js';
export type PluginCallFields = {
    signal: AbortSignal;
    host: PluginHostClient;
    settings: PluginCallContext['settings'];
    secrets: PluginCallContext['secrets'];
    locale: string;
    readonly dataDir: string;
};
export type PluginPageContext = PluginCallFields & {
    browser(request: PluginBrowserRequest): Promise<PluginBrowserResult>;
};
export type PluginPageHandler = (params: unknown, context: PluginPageContext) => unknown | Promise<unknown>;
export type PluginPages = Record<string, Record<string, PluginPageHandler>>;
export type PluginEventHandler = {
    handle(event: PluginEvent, context: PluginCallFields): unknown | Promise<unknown>;
}['handle'];
type HandlerOf<N extends PluginEventName> = (event: PluginEventOf<N>, context: PluginCallFields) => unknown | Promise<unknown>;
export type PluginEvents = {
    [N in PluginEventName]?: HandlerOf<N>;
};
export type PluginScheduleHandler = (context: PluginCallFields) => unknown | Promise<unknown>;
export type PluginSchedules = Record<string, PluginScheduleHandler>;
export type PluginCommandHandler = (args: PluginCommandArgs | undefined, context: PluginCallFields) => PluginCommandResult | void | Promise<PluginCommandResult | void>;
export type PluginCommands = Record<string, PluginCommandHandler>;
export type PluginViewFields = PluginCallFields & {
    target: PluginViewTarget | undefined;
};
export type PluginViewHandler = (context: PluginViewFields) => PluginView | Promise<PluginView>;
export type PluginViews = Record<string, PluginViewHandler | Record<string, PluginPageHandler>>;
export type PluginMentionFields = PluginCallFields & {
    conversationId: string | undefined;
};
export type PluginMentions = Record<string, {
    search(query: string, context: PluginMentionFields): PluginMentionItem[] | Promise<PluginMentionItem[]>;
    resolve(item: string, context: PluginMentionFields): PluginMentionResolved | Promise<PluginMentionResolved>;
}>;
export type PluginPromptContextMessage = {
    conversationId: string;
    text: string;
};
export type PluginPromptContextHandler = (message: PluginPromptContextMessage, context: PluginCallFields) => {
    title?: string;
    text: string;
} | null | void | Promise<{
    title?: string;
    text: string;
} | null | void>;
export type PluginMemory = {
    recall(message: PluginMemoryMessage, context: PluginCallFields): PluginMemoryAnswer | void | Promise<PluginMemoryAnswer | void>;
    remember?(message: PluginMemoryMessage, context: PluginCallFields): unknown | Promise<unknown>;
};
export type PluginBeforeToolHandler = (call: PluginToolCall, context: PluginCallFields) => PluginBeforeToolAnswer | void | Promise<PluginBeforeToolAnswer | void>;
export type PluginToolFields = PluginCallFields & {
    conversationId: string | undefined;
};
export type PluginToolHandler = (args: PluginToolArgs, context: PluginToolFields) => string | PluginToolResult | Promise<string | PluginToolResult>;
export type PluginTools = Record<string, PluginToolHandler>;
export type PluginQuotaHandler = (context: PluginCallFields) => PluginQuotaReading | Promise<PluginQuotaReading>;
export type PluginQuotas = Record<string, PluginQuotaHandler>;
export type PluginCheckins = Record<string, {
    inspect(context: PluginCallFields): PluginCheckinInspection | Promise<PluginCheckinInspection>;
    claim(context: PluginCallFields & PluginCheckinClaim): PluginCheckinReceipt | Promise<PluginCheckinReceipt>;
}>;
type SourceOptions = {
    manifest: unknown;
    sources: readonly SourcePlugin[];
    input?: Readable;
    output?: Writable;
    env?: Readonly<Record<string, string | undefined>>;
};
export type PluginRegistration = {
    manifest: unknown;
    sources?: readonly SourcePlugin[];
    pages?: PluginPages;
    events?: PluginEvents;
    schedules?: PluginSchedules;
    commands?: PluginCommands;
    views?: PluginViews;
    mentions?: PluginMentions;
    tools?: PluginTools;
    quotas?: PluginQuotas;
    checkins?: PluginCheckins;
    promptContext?: PluginPromptContextHandler;
    memory?: PluginMemory;
    beforeTool?: PluginBeforeToolHandler;
};
type PluginConnection = {
    send(message: typeof PluginMessage._output): void;
    broken(): void;
    failed?(error: unknown): void;
};
export declare function runPlugin(options: Omit<SourceOptions, 'sources'> & PluginRegistration): {
    close(): void;
};
export declare function pluginRuntime(options: PluginRegistration & Pick<SourceOptions, 'env'>, connection: PluginConnection): {
    receive(raw: unknown): Promise<void>;
    close(): void;
};
export declare const runSourcePlugin: (options: SourceOptions) => {
    close(): void;
};
export {};
