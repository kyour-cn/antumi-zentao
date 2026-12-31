import { z } from 'zod';
export declare const MAX_PLUGIN_QUOTAS = 4;
export declare const PluginQuotaId: z.ZodString;
export declare const PLUGIN_QUOTA_READ_MINUTES: {
    readonly usual: 15;
    readonly least: 5;
    readonly most: 1440;
};
export declare const PluginQuotaDeclaration: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    icon: z.ZodOptional<z.ZodObject<{
        path: z.ZodString;
        fill: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginQuotaDeclaration = z.infer<typeof PluginQuotaDeclaration>;
export declare const PluginSubject: z.ZodString;
export declare const PluginQuotaReading: z.ZodObject<{
    subject: z.ZodOptional<z.ZodString>;
    plan: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    windows: z.ZodOptional<z.ZodArray<z.ZodObject<{
        windowMinutes: z.ZodNumber;
        usedPercent: z.ZodNumber;
        resetsAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    wallet: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        balance: z.ZodString;
    }, z.core.$strip>>>;
    nextReadMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export type PluginQuotaReading = z.infer<typeof PluginQuotaReading>;
