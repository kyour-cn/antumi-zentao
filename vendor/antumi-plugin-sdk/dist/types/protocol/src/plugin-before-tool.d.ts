import { z } from 'zod';
export declare const BEFORE_TOOL_SCOPES: readonly ['conversations:content', 'tools:refuse'];
export declare const BEFORE_TOOL_KINDS: readonly ['command', 'edit', 'other'];
export declare const BeforeToolKind: z.ZodEnum<{
    command: "command";
    edit: "edit";
    other: "other";
}>;
export type BeforeToolKind = z.infer<typeof BeforeToolKind>;
export declare const PluginBeforeToolMatch: z.ZodObject<{
    kinds: z.ZodArray<z.ZodEnum<{
        command: "command";
        edit: "edit";
        other: "other";
    }>>;
    keywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
    pattern: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const PluginBeforeToolDeclaration: z.ZodObject<{
    label: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    match: z.ZodObject<{
        kinds: z.ZodArray<z.ZodEnum<{
            command: "command";
            edit: "edit";
            other: "other";
        }>>;
        keywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
        pattern: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type PluginBeforeToolDeclaration = z.infer<typeof PluginBeforeToolDeclaration>;
export declare const BEFORE_TOOL_TEXT_LIMIT = 16000;
export declare const MAX_BEFORE_TOOL_PATHS = 200;
export declare const PluginToolCall: z.ZodObject<{
    conversationId: z.ZodString;
    kind: z.ZodEnum<{
        command: "command";
        edit: "edit";
        other: "other";
    }>;
    tool: z.ZodString;
    title: z.ZodString;
    command: z.ZodOptional<z.ZodString>;
    paths: z.ZodOptional<z.ZodArray<z.ZodString>>;
    truncated: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strip>;
export type PluginToolCall = z.infer<typeof PluginToolCall>;
export declare function beforeToolText(call: Pick<PluginToolCall, 'tool' | 'title' | 'command' | 'paths'>): string;
export declare const BEFORE_TOOL_REASON_LIMIT = 500;
export declare const PluginBeforeToolAnswer: z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{
    deny: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    note: z.ZodString;
}, z.core.$strip>]>>;
export type PluginBeforeToolAnswer = z.infer<typeof PluginBeforeToolAnswer>;
export declare const PluginRemark: z.ZodObject<{
    plugin: z.ZodString;
    name: z.ZodString;
    text: z.ZodString;
}, z.core.$strip>;
export type PluginRemark = z.infer<typeof PluginRemark>;
