import { z } from 'zod';
export declare const PluginIcon: z.ZodObject<{
    path: z.ZodString;
    fill: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type PluginIcon = z.infer<typeof PluginIcon>;
