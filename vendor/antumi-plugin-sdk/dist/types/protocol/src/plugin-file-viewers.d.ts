import { z } from 'zod';
export declare const MAX_PLUGIN_FILE_VIEWERS = 8;
export declare const PluginFileExtension: z.ZodString;
export declare const PluginFileViewer: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    extensions: z.ZodArray<z.ZodString>;
    entry: z.ZodString;
}, z.core.$strip>;
export type PluginFileViewer = z.infer<typeof PluginFileViewer>;
export declare const readableFileViewers: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
    id: string;
    title: string;
    translations?: Record<string, {
        title?: string | undefined;
    }> | undefined;
    extensions: string[];
    entry: string;
}[], unknown[]>>;
export declare const PluginFileExtensions: z.ZodArray<z.ZodString>;
