import { z } from 'zod';
export declare const PROMPT_CONTEXT_SCOPES: readonly ['conversations:content', 'conversations:send'];
export declare const PluginPromptContextMatch: z.ZodObject<{
    keywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
    pattern: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const PluginPromptContextDeclaration: z.ZodObject<{
    label: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    match: z.ZodObject<{
        keywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
        pattern: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type PluginPromptContextDeclaration = z.infer<typeof PluginPromptContextDeclaration>;
export declare const PROMPT_CONTEXT_TEXT_LIMIT = 4000;
export declare const PROMPT_CONTEXT_MESSAGE_LIMIT = 16000;
export declare const PluginPromptContextAnswer: z.ZodNullable<z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    text: z.ZodString;
}, z.core.$strip>>;
export type PluginPromptContextAnswer = z.infer<typeof PluginPromptContextAnswer>;
