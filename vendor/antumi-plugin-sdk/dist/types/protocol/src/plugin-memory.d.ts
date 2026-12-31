import { z } from 'zod';
export declare const MEMORY_SCOPES: readonly ["conversations:content", "conversations:send"];
export declare const PluginMemoryDeclaration: z.ZodObject<{
    label: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    remember: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type PluginMemoryDeclaration = z.infer<typeof PluginMemoryDeclaration>;
export declare const PluginMemoryMessage: z.ZodObject<{
    text: z.ZodString;
    conversationId: z.ZodOptional<z.ZodString>;
    at: z.ZodOptional<z.ZodNumber>;
    project: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type PluginMemoryMessage = z.infer<typeof PluginMemoryMessage>;
export declare const PluginMemoryAnswer: z.ZodNullable<z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    text: z.ZodString;
}, z.core.$strip>>;
export type PluginMemoryAnswer = z.infer<typeof PluginMemoryAnswer>;
