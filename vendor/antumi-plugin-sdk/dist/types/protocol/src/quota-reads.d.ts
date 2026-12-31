import { z } from 'zod';
export declare const QuotaReads: z.ZodEnum<{
    auto: "auto";
    hourly: "hourly";
    manual: "manual";
}>;
export type QuotaReads = z.infer<typeof QuotaReads>;
