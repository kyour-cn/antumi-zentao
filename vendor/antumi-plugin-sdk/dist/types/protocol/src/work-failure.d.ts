import { z } from 'zod';
export declare const WorkFailureReason: z.ZodEnum<{
    "credentials-invalid": "credentials-invalid";
    "model-unavailable": "model-unavailable";
}>;
export type WorkFailureReason = z.infer<typeof WorkFailureReason>;
export declare const WorkFailureNotice: z.ZodObject<{
    id: z.ZodString;
    conversationId: z.ZodString;
    kind: z.ZodEnum<{
        member: "member";
        turn: "turn";
    }>;
    reason: z.ZodCatch<z.ZodOptional<z.ZodEnum<{
        "credentials-invalid": "credentials-invalid";
        "model-unavailable": "model-unavailable";
    }>>>;
}, z.core.$strip>;
export type WorkFailureNotice = z.infer<typeof WorkFailureNotice>;
