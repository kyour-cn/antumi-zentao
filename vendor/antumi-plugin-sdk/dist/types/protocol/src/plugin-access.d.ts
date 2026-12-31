import { z } from 'zod';
export declare const PLUGIN_ACCESS_SCOPES: readonly ['tasks:read', 'tasks:write', 'conversations:read', 'conversations:content', 'conversations:send', 'workspace:read', 'sources:read', 'agents:read', 'usage:read', 'routines:run', 'model:quick', 'notify', 'conversations:manage', 'tasks:edit', 'tools:refuse', 'composer:draft', 'pullRequests:read'];
export declare const PluginAccessScope: z.ZodEnum<{
    "agents:read": "agents:read";
    "composer:draft": "composer:draft";
    "conversations:content": "conversations:content";
    "conversations:manage": "conversations:manage";
    "conversations:read": "conversations:read";
    "conversations:send": "conversations:send";
    "model:quick": "model:quick";
    notify: "notify";
    "pullRequests:read": "pullRequests:read";
    "routines:run": "routines:run";
    "sources:read": "sources:read";
    "tasks:edit": "tasks:edit";
    "tasks:read": "tasks:read";
    "tasks:write": "tasks:write";
    "tools:refuse": "tools:refuse";
    "usage:read": "usage:read";
    "workspace:read": "workspace:read";
}>;
export type PluginAccessScope = z.infer<typeof PluginAccessScope>;
export declare const PLUGIN_SCOPES_READ = "plugin-scopes";
export declare const PluginAccessGrant: z.ZodObject<{
    scope: z.ZodEnum<{
        "agents:read": "agents:read";
        "composer:draft": "composer:draft";
        "conversations:content": "conversations:content";
        "conversations:manage": "conversations:manage";
        "conversations:read": "conversations:read";
        "conversations:send": "conversations:send";
        "model:quick": "model:quick";
        notify: "notify";
        "pullRequests:read": "pullRequests:read";
        "routines:run": "routines:run";
        "sources:read": "sources:read";
        "tasks:edit": "tasks:edit";
        "tasks:read": "tasks:read";
        "tasks:write": "tasks:write";
        "tools:refuse": "tools:refuse";
        "usage:read": "usage:read";
        "workspace:read": "workspace:read";
    }>;
    why: z.ZodOptional<z.ZodString>;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        why: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type PluginAccessGrant = z.infer<typeof PluginAccessGrant>;
export declare const PluginFileAccess: z.ZodObject<{
    path: z.ZodString;
    mode: z.ZodEnum<{
        read: "read";
        write: "write";
    }>;
}, z.core.$strip>;
export type PluginFileAccess = z.infer<typeof PluginFileAccess>;
export declare const PluginAccess: z.ZodObject<{
    antumi: z.ZodDefault<z.ZodArray<z.ZodObject<{
        scope: z.ZodEnum<{
            "agents:read": "agents:read";
            "composer:draft": "composer:draft";
            "conversations:content": "conversations:content";
            "conversations:manage": "conversations:manage";
            "conversations:read": "conversations:read";
            "conversations:send": "conversations:send";
            "model:quick": "model:quick";
            notify: "notify";
            "pullRequests:read": "pullRequests:read";
            "routines:run": "routines:run";
            "sources:read": "sources:read";
            "tasks:edit": "tasks:edit";
            "tasks:read": "tasks:read";
            "tasks:write": "tasks:write";
            "tools:refuse": "tools:refuse";
            "usage:read": "usage:read";
            "workspace:read": "workspace:read";
        }>;
        why: z.ZodOptional<z.ZodString>;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            why: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    network: z.ZodDefault<z.ZodArray<z.ZodString>>;
    files: z.ZodDefault<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        mode: z.ZodEnum<{
            read: "read";
            write: "write";
        }>;
    }, z.core.$strip>>>;
    processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
    networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strip>;
export type PluginAccess = z.infer<typeof PluginAccess>;
export declare const readableAccess: z.ZodObject<{
    network: z.ZodDefault<z.ZodArray<z.ZodString>>;
    files: z.ZodDefault<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        mode: z.ZodEnum<{
            read: "read";
            write: "write";
        }>;
    }, z.core.$strip>>>;
    processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
    networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
    antumi: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        scope: "agents:read" | "composer:draft" | "conversations:content" | "conversations:manage" | "conversations:read" | "conversations:send" | "model:quick" | "notify" | "pullRequests:read" | "routines:run" | "sources:read" | "tasks:edit" | "tasks:read" | "tasks:write" | "tools:refuse" | "usage:read" | "workspace:read";
        why?: string | undefined;
        translations?: Record<string, {
            why?: string | undefined;
        }> | undefined;
    }[], unknown[]>>;
}, z.core.$strip>;
export declare function accessAdded(before: PluginAccess | undefined, after: PluginAccess | undefined): PluginAccess | null;
export declare function pluginHasCode(manifest: {
    entry?: unknown;
    contributes: {
        fileViewers?: readonly unknown[];
        mcpServers?: ReadonlyArray<{
            main?: string;
        } | {
            url: string;
        }>;
    };
}): boolean;
export declare const PluginEnvNames: z.ZodArray<z.ZodString>;
export declare const notableEnv: (names: readonly string[]) => string[];
export declare const PluginAccessAdded: z.ZodObject<{
    antumi: z.ZodDefault<z.ZodArray<z.ZodObject<{
        scope: z.ZodEnum<{
            "agents:read": "agents:read";
            "composer:draft": "composer:draft";
            "conversations:content": "conversations:content";
            "conversations:manage": "conversations:manage";
            "conversations:read": "conversations:read";
            "conversations:send": "conversations:send";
            "model:quick": "model:quick";
            notify: "notify";
            "pullRequests:read": "pullRequests:read";
            "routines:run": "routines:run";
            "sources:read": "sources:read";
            "tasks:edit": "tasks:edit";
            "tasks:read": "tasks:read";
            "tasks:write": "tasks:write";
            "tools:refuse": "tools:refuse";
            "usage:read": "usage:read";
            "workspace:read": "workspace:read";
        }>;
        why: z.ZodOptional<z.ZodString>;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            why: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    network: z.ZodDefault<z.ZodArray<z.ZodString>>;
    files: z.ZodDefault<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        mode: z.ZodEnum<{
            read: "read";
            write: "write";
        }>;
    }, z.core.$strip>>>;
    processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
    networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
    code: z.ZodOptional<z.ZodLiteral<true>>;
    mcpServers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
        tools: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strip>>>;
    env: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type PluginAccessAdded = z.infer<typeof PluginAccessAdded>;
export declare const readableAccessAdded: z.ZodObject<{
    network: z.ZodDefault<z.ZodArray<z.ZodString>>;
    files: z.ZodDefault<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        mode: z.ZodEnum<{
            read: "read";
            write: "write";
        }>;
    }, z.core.$strip>>>;
    processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
    networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
    code: z.ZodOptional<z.ZodLiteral<true>>;
    mcpServers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
        tools: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strip>>>;
    env: z.ZodOptional<z.ZodArray<z.ZodString>>;
    antumi: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        scope: "agents:read" | "composer:draft" | "conversations:content" | "conversations:manage" | "conversations:read" | "conversations:send" | "model:quick" | "notify" | "pullRequests:read" | "routines:run" | "sources:read" | "tasks:edit" | "tasks:read" | "tasks:write" | "tools:refuse" | "usage:read" | "workspace:read";
        why?: string | undefined;
        translations?: Record<string, {
            why?: string | undefined;
        }> | undefined;
    }[], unknown[]>>;
}, z.core.$strip>;
type Reaching = {
    id: string;
    access?: PluginAccess;
    entry?: unknown;
    env?: readonly string[];
    contributes: {
        tools?: readonly unknown[];
        fileViewers?: readonly unknown[];
        mcpServers?: ReadonlyArray<{
            name: string;
            main: string;
        } | {
            name: string;
            url: string;
        }>;
    };
};
export declare function pluginAccessAdded(before: Reaching, after: Reaching): PluginAccessAdded | null;
export declare function accessCovered(added: PluginAccessAdded, seen: PluginAccessAdded | undefined): boolean;
export declare function withFirstScopes<T extends {
    access?: PluginAccess;
    update?: {
        accessAdded?: PluginAccessAdded;
    };
}>(info: T): T;
export {};
