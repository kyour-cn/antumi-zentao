import { z } from 'zod';
export declare const KEPT_RUN_NOTES = 50;
export declare const RoutineRunNote: z.ZodObject<{
    runId: z.ZodString;
    title: z.ZodString;
    at: z.ZodNumber;
    outcome: z.ZodEnum<{
        completed: "completed";
        failed: "failed";
        interrupted: "interrupted";
        "not-started": "not-started";
    }>;
    result: z.ZodString;
    error: z.ZodNullable<z.ZodString>;
    conversationId: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type RoutineRunNote = z.infer<typeof RoutineRunNote>;
export declare function runExcerpt(text: string): string;
export declare function routineRunNoticeText(note: RoutineRunNote): string;
export declare function runNotesThatFit(notes: readonly RoutineRunNote[]): RoutineRunNote[];
export declare function routineRunsNote(notes: readonly RoutineRunNote[]): string;
export declare function splitRoutineRunsNote(text: string): {
    note: string;
    text: string;
};
export declare const withoutRoutineRunsNote: (text: string) => string;
