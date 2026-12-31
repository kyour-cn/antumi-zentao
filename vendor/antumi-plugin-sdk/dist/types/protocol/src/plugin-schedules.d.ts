import { z } from 'zod';
export declare const MIN_PLUGIN_SCHEDULE_MINUTES = 5;
export declare const PluginScheduleId: z.ZodString;
export declare const PluginSchedule: z.ZodUnion<readonly [z.ZodObject<{
    id: z.ZodString;
    every: z.ZodNumber;
}, z.core.$strict>, z.ZodObject<{
    id: z.ZodString;
    cron: z.ZodString;
}, z.core.$strict>]>;
export type PluginSchedule = z.infer<typeof PluginSchedule>;
