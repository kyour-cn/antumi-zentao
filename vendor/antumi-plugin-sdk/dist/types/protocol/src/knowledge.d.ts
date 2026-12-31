import { z } from 'zod';
export declare const KnowledgeBaseKind: z.ZodEnum<{
    markdown: "markdown";
    obsidian: "obsidian";
}>;
export type KnowledgeBaseKind = z.infer<typeof KnowledgeBaseKind>;
export declare const KnowledgeBase: z.ZodObject<{
    path: z.ZodString;
    write: z.ZodBoolean;
    kind: z.ZodOptional<z.ZodEnum<{
        markdown: "markdown";
        obsidian: "obsidian";
    }>>;
}, z.core.$strip>;
export type KnowledgeBase = z.infer<typeof KnowledgeBase>;
export declare function knowledgeBaseKind(base: KnowledgeBase): KnowledgeBaseKind;
export declare const AGENT_SKILL_DIRS: readonly ['.claude/skills', '.agents/skills'];
export declare const KnowledgeVault: z.ZodObject<{
    path: z.ZodString;
    name: z.ZodString;
    open: z.ZodBoolean;
    skillDirs: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type KnowledgeVault = z.infer<typeof KnowledgeVault>;
export declare const KnowledgeFolder: z.ZodObject<{
    vault: z.ZodBoolean;
    skillDirs: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type KnowledgeFolder = z.infer<typeof KnowledgeFolder>;
