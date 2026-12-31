import { z } from 'zod';
export declare const PLUGIN_PAGE_SCHEME = "antumi-plugin";
export declare const MAX_PLUGIN_PAGE_STATE: number;
export declare const MAX_PLUGIN_PAGE_PARAMS: number;
export declare const MAX_PLUGIN_PAGE_EVENT_NAMES = 14;
export declare const MAX_PLUGIN_PAGE_SUBSCRIPTIONS = 8;
export declare const PLUGIN_PAGE_EVENTS_BATCH_MS = 250;
export declare const PluginPageEventNames: z.ZodArray<z.ZodString>;
export declare const PluginPageSubscribed: z.ZodObject<{
    granted: z.ZodArray<z.ZodString>;
    refused: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type PluginPageSubscribed = z.infer<typeof PluginPageSubscribed>;
export declare const PluginPageEvents: z.ZodObject<{
    plugin: z.ZodString;
    page: z.ZodString;
    events: z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginPageEvents = z.infer<typeof PluginPageEvents>;
export declare const PluginPageTheme: z.ZodObject<{
    scheme: z.ZodEnum<{
        dark: "dark";
        light: "light";
    }>;
    variables: z.ZodRecord<z.ZodString, z.ZodString>;
}, z.core.$strip>;
export type PluginPageTheme = z.infer<typeof PluginPageTheme>;
export declare const PluginPageFrameMessage: z.ZodIntersection<z.ZodObject<{
    antumiPluginPage: z.ZodString;
}, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"ready">;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"call">;
    id: z.ZodNumber;
    method: z.ZodString;
    params: z.ZodUnknown;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"open">;
    url: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"state">;
    value: z.ZodUnknown;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"key">;
    key: z.ZodString;
    code: z.ZodString;
    meta: z.ZodBoolean;
    ctrl: z.ZodBoolean;
    alt: z.ZodBoolean;
    shift: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"leave">;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"subscribe">;
    events: z.ZodArray<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"unsubscribe">;
}, z.core.$strip>], "kind">>;
export type PluginPageFrameMessage = z.infer<typeof PluginPageFrameMessage>;
export declare const PluginPageFile: z.ZodObject<{
    name: z.ZodString;
    extension: z.ZodString;
    size: z.ZodNumber;
    modifiedAt: z.ZodNumber;
    bytes: z.ZodInstanceOf<ArrayBuffer>;
}, z.core.$strip>;
export type PluginPageFile = z.infer<typeof PluginPageFile>;
export declare const PluginPageHostMessage: z.ZodIntersection<z.ZodObject<{
    antumiPluginPage: z.ZodString;
}, z.core.$strip>, z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"init">;
    theme: z.ZodObject<{
        scheme: z.ZodEnum<{
            dark: "dark";
            light: "light";
        }>;
        variables: z.ZodRecord<z.ZodString, z.ZodString>;
    }, z.core.$strip>;
    state: z.ZodUnknown;
    locale: z.ZodEnum<{
        en: "en";
        "zh-CN": "zh-CN";
    }>;
    language: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"theme">;
    theme: z.ZodObject<{
        scheme: z.ZodEnum<{
            dark: "dark";
            light: "light";
        }>;
        variables: z.ZodRecord<z.ZodString, z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"visibility">;
    visible: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"subscribed">;
    granted: z.ZodArray<z.ZodString>;
    refused: z.ZodArray<z.ZodString>;
    unsupported: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"event">;
    event: z.ZodObject<{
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
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"file">;
    file: z.ZodObject<{
        name: z.ZodString;
        extension: z.ZodString;
        size: z.ZodNumber;
        modifiedAt: z.ZodNumber;
        bytes: z.ZodInstanceOf<ArrayBuffer>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"fileGone">;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"response">;
    id: z.ZodNumber;
    result: z.ZodOptional<z.ZodUnknown>;
    error: z.ZodOptional<z.ZodString>;
}, z.core.$strip>], "kind">>;
export type PluginPageHostMessage = z.infer<typeof PluginPageHostMessage>;
export declare function pluginPageState(raw: unknown): unknown;
