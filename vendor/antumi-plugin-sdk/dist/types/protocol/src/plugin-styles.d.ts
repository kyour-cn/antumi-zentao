import { z } from 'zod';
export declare const MAX_PLUGIN_STYLE_FILES = 8;
export declare const PLUGIN_THEME_FILE_BYTES: number;
export declare const PLUGIN_PALETTE_FILE_BYTES: number;
export declare const PLUGIN_PALETTE_VALUE_MAX = 80;
export type PaletteValueProblem = 'too-long' | 'not-plain-colour';
export declare function paletteValueProblem(value: string): PaletteValueProblem | null;
export declare const PluginPaletteId: z.ZodString;
export declare const PluginPaletteToken: z.ZodString;
export declare function paletteValueIssue(issue: {
    code: string;
    params?: unknown;
}): {
    problem: PaletteValueProblem;
    value: string;
} | null;
export declare const PluginPaletteFile: z.ZodObject<{
    format: z.ZodLiteral<"antumi-palette">;
    version: z.ZodLiteral<1>;
    id: z.ZodString;
    name: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    light: z.ZodRecord<z.ZodString, z.ZodString>;
    dark: z.ZodRecord<z.ZodString, z.ZodString>;
}, z.core.$strip>;
export type PluginPaletteFile = z.infer<typeof PluginPaletteFile>;
export declare const PluginThemeShape: z.ZodObject<{
    format: z.ZodLiteral<"antumi-markdown-theme">;
    version: z.ZodLiteral<1>;
    name: z.ZodString;
    css: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const PluginStyleFiles: z.ZodObject<{
    themes: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        theme: z.ZodUnknown;
    }, z.core.$strip>>;
    palettes: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        palette: z.ZodUnknown;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginStyleFiles = z.infer<typeof PluginStyleFiles>;
