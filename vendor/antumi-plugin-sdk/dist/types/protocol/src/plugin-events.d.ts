import { z } from 'zod';
import type { PluginAccessScope } from './plugin-access.js';
export declare const PLUGIN_EVENTS: readonly ['task.created', 'task.deleted', 'task.statusChanged', 'conversation.created', 'conversation.archived', 'turn.ended', 'request.waiting', 'pullRequest.changed', 'source.itemArrived', 'source.commentArrived', 'quota.alert', 'plugin.installed', 'plugin.updated', 'plugin.uninstalling'];
export declare const PluginEventName: z.ZodEnum<{
    "conversation.archived": "conversation.archived";
    "conversation.created": "conversation.created";
    "plugin.installed": "plugin.installed";
    "plugin.uninstalling": "plugin.uninstalling";
    "plugin.updated": "plugin.updated";
    "pullRequest.changed": "pullRequest.changed";
    "quota.alert": "quota.alert";
    "request.waiting": "request.waiting";
    "source.commentArrived": "source.commentArrived";
    "source.itemArrived": "source.itemArrived";
    "task.created": "task.created";
    "task.deleted": "task.deleted";
    "task.statusChanged": "task.statusChanged";
    "turn.ended": "turn.ended";
}>;
export type PluginEventName = z.infer<typeof PluginEventName>;
export declare const PLUGIN_EVENT_SCOPES: Record<PluginEventName, PluginAccessScope | null>;
export declare const MAX_PLUGIN_EVENT_BATCH = 20;
export declare const PluginEvent: z.ZodObject<{
    name: z.ZodEnum<{
        "conversation.archived": "conversation.archived";
        "conversation.created": "conversation.created";
        "plugin.installed": "plugin.installed";
        "plugin.uninstalling": "plugin.uninstalling";
        "plugin.updated": "plugin.updated";
        "pullRequest.changed": "pullRequest.changed";
        "quota.alert": "quota.alert";
        "request.waiting": "request.waiting";
        "source.commentArrived": "source.commentArrived";
        "source.itemArrived": "source.itemArrived";
        "task.created": "task.created";
        "task.deleted": "task.deleted";
        "task.statusChanged": "task.statusChanged";
        "turn.ended": "turn.ended";
    }>;
    at: z.ZodNumber;
    data: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
}, z.core.$strip>;
export type PluginEvent = z.infer<typeof PluginEvent>;
export declare const PLUGIN_EVENT_DATA: {
    readonly 'task.created': z.ZodObject<{
        taskId: z.ZodString;
    }, z.core.$strip>;
    readonly 'task.deleted': z.ZodObject<{
        taskId: z.ZodString;
    }, z.core.$strip>;
    readonly 'task.statusChanged': z.ZodObject<{
        taskId: z.ZodString;
        before: z.ZodString;
        after: z.ZodString;
    }, z.core.$strip>;
    readonly 'conversation.created': z.ZodObject<{
        conversationId: z.ZodString;
        taskId: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'conversation.archived': z.ZodObject<{
        conversationId: z.ZodString;
        taskId: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    readonly 'turn.ended': z.ZodObject<{
        conversationId: z.ZodString;
        taskId: z.ZodNullable<z.ZodString>;
        outcome: z.ZodString;
        failure: z.ZodNullable<z.ZodString>;
        durationMs: z.ZodNullable<z.ZodNumber>;
        usage: z.ZodNullable<z.ZodObject<{
            input: z.ZodNullable<z.ZodNumber>;
            output: z.ZodNullable<z.ZodNumber>;
            total: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    readonly 'request.waiting': z.ZodObject<{
        conversationId: z.ZodString;
        taskId: z.ZodNullable<z.ZodString>;
        kind: z.ZodString;
    }, z.core.$strip>;
    readonly 'pullRequest.changed': z.ZodObject<{
        taskId: z.ZodString;
        pullRequests: z.ZodArray<z.ZodObject<{
            number: z.ZodNumber;
            state: z.ZodNullable<z.ZodString>;
            draft: z.ZodNullable<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    readonly 'source.itemArrived': z.ZodObject<{
        provider: z.ZodString;
        instance: z.ZodString;
        key: z.ZodString;
    }, z.core.$strip>;
    readonly 'source.commentArrived': z.ZodObject<{
        provider: z.ZodString;
        instance: z.ZodString;
        key: z.ZodString;
    }, z.core.$strip>;
    readonly 'quota.alert': z.ZodObject<{
        agent: z.ZodNullable<z.ZodString>;
        window: z.ZodString;
        model: z.ZodNullable<z.ZodString>;
        level: z.ZodString;
        resetsAt: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
    readonly 'plugin.installed': z.ZodObject<{}, z.core.$strip>;
    readonly 'plugin.updated': z.ZodObject<{
        previousVersion: z.ZodString;
    }, z.core.$strip>;
    readonly 'plugin.uninstalling': z.ZodObject<{}, z.core.$strip>;
};
export type PluginEventData<N extends PluginEventName> = z.output<(typeof PLUGIN_EVENT_DATA)[N]>;
export type PluginEventOf<N extends PluginEventName> = {
    name: N;
    at: number;
    data: PluginEventData<N>;
};
