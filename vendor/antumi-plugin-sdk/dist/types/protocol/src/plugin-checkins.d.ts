import { z } from 'zod';
export declare const MAX_PLUGIN_CHECKINS = 4;
export declare const PluginCheckinId: z.ZodString;
export declare const PluginCheckinDeclaration: z.ZodObject<{
    id: z.ZodString;
    target: z.ZodObject<{
        quota: z.ZodString;
    }, z.core.$strict>;
    timeZone: z.ZodString;
}, z.core.$strict>;
export type PluginCheckinDeclaration = z.infer<typeof PluginCheckinDeclaration>;
export declare const PLUGIN_CHECKINS_SINCE = "0.23.4-beta.3";
export declare const PluginServiceDay: z.ZodString;
export declare const PluginCheckinReward: z.ZodObject<{
    amount: z.ZodNumber;
    unit: z.ZodString;
}, z.core.$strip>;
export type PluginCheckinReward = z.infer<typeof PluginCheckinReward>;
export declare const PluginCheckinInspection: z.ZodObject<{
    subject: z.ZodOptional<z.ZodString>;
    serviceDay: z.ZodOptional<z.ZodString>;
    streakDays: z.ZodOptional<z.ZodNumber>;
    message: z.ZodOptional<z.ZodString>;
    state: z.ZodEnum<{
        available: "available";
        done: "done";
        inactive: "inactive";
        ineligible: "ineligible";
        needs_action: "needs_action";
        unknown: "unknown";
    }>;
}, z.core.$strip>;
export type PluginCheckinInspection = z.infer<typeof PluginCheckinInspection>;
export declare const PluginCheckinReceipt: z.ZodObject<{
    subject: z.ZodOptional<z.ZodString>;
    serviceDay: z.ZodOptional<z.ZodString>;
    streakDays: z.ZodOptional<z.ZodNumber>;
    message: z.ZodOptional<z.ZodString>;
    state: z.ZodEnum<{
        action_required: "action_required";
        captcha: "captcha";
        claimed: "claimed";
        done: "done";
        failed: "failed";
        inactive: "inactive";
        ineligible: "ineligible";
        unconfirmed: "unconfirmed";
    }>;
    reward: z.ZodOptional<z.ZodObject<{
        amount: z.ZodNumber;
        unit: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginCheckinReceipt = z.infer<typeof PluginCheckinReceipt>;
export declare const PluginCheckinClaim: z.ZodObject<{
    expectedSubject: z.ZodString;
    expectedDay: z.ZodString;
    attemptId: z.ZodString;
}, z.core.$strip>;
export type PluginCheckinClaim = z.infer<typeof PluginCheckinClaim>;
export declare const PluginCheckinPhase: z.ZodEnum<{
    available: "available";
    changed: "changed";
    done: "done";
    failed: "failed";
    identity: "identity";
    inactive: "inactive";
    ineligible: "ineligible";
    needs_action: "needs_action";
    off: "off";
    pending: "pending";
    unchecked: "unchecked";
    unknown: "unknown";
}>;
export type PluginCheckinPhase = z.infer<typeof PluginCheckinPhase>;
export declare const PluginCheckinProblem: z.ZodEnum<{
    clock: "clock";
    "day-end": "day-end";
    records: "records";
    "request-failed": "request-failed";
}>;
export type PluginCheckinProblem = z.infer<typeof PluginCheckinProblem>;
export declare const PluginCheckinMode: z.ZodEnum<{
    manual: "manual";
    off: "off";
}>;
export type PluginCheckinMode = z.infer<typeof PluginCheckinMode>;
export declare const PluginCheckin: z.ZodObject<{
    plugin: z.ZodString;
    id: z.ZodString;
    quota: z.ZodString;
    phase: z.ZodEnum<{
        available: "available";
        changed: "changed";
        done: "done";
        failed: "failed";
        identity: "identity";
        inactive: "inactive";
        ineligible: "ineligible";
        needs_action: "needs_action";
        off: "off";
        pending: "pending";
        unchecked: "unchecked";
        unknown: "unknown";
    }>;
    busy: z.ZodOptional<z.ZodEnum<{
        claim: "claim";
        inspect: "inspect";
    }>>;
    changed: z.ZodCatch<z.ZodOptional<z.ZodEnum<{
        account: "account";
        declaration: "declaration";
    }>>>;
    problem: z.ZodCatch<z.ZodOptional<z.ZodEnum<{
        clock: "clock";
        "day-end": "day-end";
        records: "records";
        "request-failed": "request-failed";
    }>>>;
    identity: z.ZodOptional<z.ZodString>;
    revision: z.ZodString;
    dayEndsAt: z.ZodNumber;
    streakDays: z.ZodOptional<z.ZodNumber>;
    reward: z.ZodOptional<z.ZodObject<{
        amount: z.ZodNumber;
        unit: z.ZodString;
    }, z.core.$strip>>;
    message: z.ZodOptional<z.ZodString>;
    checkedAt: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type PluginCheckin = z.infer<typeof PluginCheckin>;
export declare const PluginCheckins: z.ZodObject<{
    checkins: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        plugin: string;
        id: string;
        quota: string;
        phase: "available" | "changed" | "done" | "failed" | "identity" | "inactive" | "ineligible" | "needs_action" | "off" | "pending" | "unchecked" | "unknown";
        busy?: "claim" | "inspect" | undefined;
        changed?: "account" | "declaration" | undefined;
        problem?: "clock" | "day-end" | "records" | "request-failed" | undefined;
        identity?: string | undefined;
        revision: string;
        dayEndsAt: number;
        streakDays?: number | undefined;
        reward?: {
            amount: number;
            unit: string;
        } | undefined;
        message?: string | undefined;
        checkedAt?: number | undefined;
    }[], unknown[]>>;
}, z.core.$strip>;
