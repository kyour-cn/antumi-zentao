import { z } from 'zod';
export declare const PluginMentionSourceId: z.ZodString;
export declare const PluginMentionSource: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type PluginMentionSource = z.infer<typeof PluginMentionSource>;
export declare const MAX_PLUGIN_MENTION_SOURCES = 4;
export declare const MAX_PLUGIN_MENTION_ITEMS = 20;
export declare const PluginMentionItemId: z.ZodString;
export declare const PluginMentionItem: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type PluginMentionItem = z.infer<typeof PluginMentionItem>;
export declare const PluginMentionResults: z.ZodObject<{
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        subtitle: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginMentionResults = z.infer<typeof PluginMentionResults>;
export declare const PLUGIN_MENTION_TEXT_LIMIT = 8000;
export declare const PluginMentionResolved: z.ZodObject<{
    title: z.ZodString;
    text: z.ZodString;
    url: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type PluginMentionResolved = z.infer<typeof PluginMentionResolved>;
export declare const PluginMentionRequest: z.ZodDiscriminatedUnion<[z.ZodObject<{
    source: z.ZodString;
    conversationId: z.ZodOptional<z.ZodString>;
    action: z.ZodLiteral<"search">;
    query: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    source: z.ZodString;
    conversationId: z.ZodOptional<z.ZodString>;
    action: z.ZodLiteral<"resolve">;
    item: z.ZodString;
}, z.core.$strip>], "action">;
export type PluginMentionRequest = z.infer<typeof PluginMentionRequest>;
export declare const PluginMentionAnswer: z.ZodUnion<readonly [z.ZodObject<{
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        subtitle: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    title: z.ZodString;
    text: z.ZodString;
    url: z.ZodOptional<z.ZodString>;
}, z.core.$strip>]>;
export type PluginMentionAnswer = z.infer<typeof PluginMentionAnswer>;
