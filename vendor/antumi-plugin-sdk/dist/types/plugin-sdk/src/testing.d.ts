import type { z } from 'zod';
import { PluginCommandArgs, type PluginCommandResult } from '../../protocol/src/plugin-commands.js';
import { type PluginEventData, type PluginEventName } from '../../protocol/src/plugin-events.js';
import { pluginHostSchemas, type PluginCallContext, type PluginHostMethod, type PluginHostResult } from '../../protocol/src/plugin-host.js';
import { PluginMentionResolved, type PluginMentionItem } from '../../protocol/src/plugin-mentions.js';
import type { PluginBeforeToolAnswer, PluginToolCall } from '../../protocol/src/plugin-before-tool.js';
import type { PluginMemoryAnswer, PluginMemoryMessage } from '../../protocol/src/plugin-memory.js';
import type { PluginPromptContextAnswer } from '../../protocol/src/plugin-prompt-context.js';
import type { PluginQuotaReading } from '../../protocol/src/plugin-quotas.js';
import type { PluginCheckinClaim, PluginCheckinInspection, PluginCheckinReceipt } from '../../protocol/src/plugin-checkins.js';
import { type PluginView, type PluginViewTarget } from '../../protocol/src/plugin-views.js';
import { type Json } from './plugin-host-client.js';
import type { PluginToolResult } from '../../protocol/src/plugin-tools.js';
import { type PluginPageContext, type PluginPromptContextMessage, type PluginRegistration } from './plugin-runtime.js';
type HostAnswers = {
    [M in PluginHostMethod]?: (params: z.output<(typeof pluginHostSchemas)[M]['params']>) => PluginHostResult<M> | Promise<PluginHostResult<M>>;
};
export type TestPluginOptions = PluginRegistration & {
    answers?: HostAnswers;
    hostMethods?: readonly PluginHostMethod[] | 'unsaid' | 'none';
    browser?: PluginPageContext['browser'];
    settings?: PluginCallContext['settings'];
    secrets?: PluginCallContext['secrets'];
    locale?: string;
    dataDir?: string;
    signal?: AbortSignal;
};
export type TestPlugin = {
    event<N extends PluginEventName>(name: N, data: PluginEventData<N>, at?: number): Promise<void>;
    schedule(id: string): Promise<void>;
    command(id: string, args?: PluginCommandArgs): Promise<PluginCommandResult>;
    page(page: string, method: string, params?: unknown): Promise<unknown>;
    view(id: string, target?: PluginViewTarget): Promise<PluginView>;
    searchMentions(source: string, query: string, conversationId?: string): Promise<PluginMentionItem[]>;
    resolveMention(source: string, item: string, conversationId?: string): Promise<PluginMentionResolved>;
    promptContext(message: PluginPromptContextMessage): Promise<PluginPromptContextAnswer>;
    recall(message: PluginMemoryMessage): Promise<PluginMemoryAnswer>;
    remember(message: PluginMemoryMessage): Promise<void>;
    beforeTool(call: PluginToolCall): Promise<PluginBeforeToolAnswer>;
    tool(name: string, args?: Record<string, Json>, conversationId?: string): Promise<PluginToolResult>;
    quota(id: string): Promise<PluginQuotaReading>;
    inspectCheckin(id: string): Promise<PluginCheckinInspection>;
    claimCheckin(id: string, claim: Omit<PluginCheckinClaim, 'attemptId'> & {
        attemptId?: string;
    }): Promise<PluginCheckinReceipt>;
    readonly calls: {
        method: string;
        params: unknown;
    }[];
    readonly storage: Map<string, Json>;
};
export declare function testPlugin(options: TestPluginOptions): TestPlugin;
export {};
