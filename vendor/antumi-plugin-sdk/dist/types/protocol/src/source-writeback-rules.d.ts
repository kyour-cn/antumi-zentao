import { z } from 'zod';
export declare const WRITEBACK_STAGES: readonly ['start', 'review', 'done'];
export type WritebackStage = typeof WRITEBACK_STAGES[number];
export declare const SourceWritebackConfig: z.ZodObject<{
    start: z.ZodDefault<z.ZodObject<{
        status: z.ZodDefault<z.ZodString>;
    }, z.core.$strip>>;
    review: z.ZodDefault<z.ZodObject<{
        status: z.ZodDefault<z.ZodString>;
        comment: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    done: z.ZodDefault<z.ZodObject<{
        status: z.ZodDefault<z.ZodString>;
        comment: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    guidance: z.ZodDefault<z.ZodString>;
}, z.core.$strip>;
export type SourceWritebackConfig = z.infer<typeof SourceWritebackConfig>;
export declare const EMPTY_WRITEBACK: SourceWritebackConfig;
export declare const WritebackStatusPreset: z.ZodObject<{
    value: z.ZodString;
    label: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
        hint: z.ZodOptional<z.ZodString>;
        placeholder: z.ZodOptional<z.ZodString>;
        error: z.ZodOptional<z.ZodString>;
        message: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type WritebackStatusPreset = z.infer<typeof WritebackStatusPreset>;
export declare const WritebackStageHint: z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
    presets: z.ZodDefault<z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    custom: z.ZodDefault<z.ZodBoolean>;
    placeholder: z.ZodOptional<z.ZodString>;
    hint: z.ZodOptional<z.ZodString>;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
        hint: z.ZodOptional<z.ZodString>;
        placeholder: z.ZodOptional<z.ZodString>;
        error: z.ZodOptional<z.ZodString>;
        message: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>]>;
export type WritebackStageHint = z.infer<typeof WritebackStageHint>;
export declare const WritebackRuleHints: z.ZodObject<{
    start: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
        presets: z.ZodDefault<z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        custom: z.ZodDefault<z.ZodBoolean>;
        placeholder: z.ZodOptional<z.ZodString>;
        hint: z.ZodOptional<z.ZodString>;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>]>>;
    review: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
        presets: z.ZodDefault<z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        custom: z.ZodDefault<z.ZodBoolean>;
        placeholder: z.ZodOptional<z.ZodString>;
        hint: z.ZodOptional<z.ZodString>;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>]>>;
    done: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
        presets: z.ZodDefault<z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        custom: z.ZodDefault<z.ZodBoolean>;
        placeholder: z.ZodOptional<z.ZodString>;
        hint: z.ZodOptional<z.ZodString>;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>]>>;
}, z.core.$strip>;
export type WritebackRuleHints = z.infer<typeof WritebackRuleHints>;
export declare function applicableWriteback(config: SourceWritebackConfig, hints: WritebackRuleHints | undefined, comments: boolean): SourceWritebackConfig;
export declare const WritebackLane: z.ZodObject<{
    typeId: z.ZodString;
    scopeId: z.ZodOptional<z.ZodString>;
    name: z.ZodDefault<z.ZodString>;
    mode: z.ZodDefault<z.ZodEnum<{
        off: "off";
        on: "on";
    }>>;
    start: z.ZodOptional<z.ZodObject<{
        status: z.ZodDefault<z.ZodString>;
    }, z.core.$strip>>;
    review: z.ZodOptional<z.ZodObject<{
        status: z.ZodDefault<z.ZodString>;
        comment: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    done: z.ZodOptional<z.ZodObject<{
        status: z.ZodDefault<z.ZodString>;
        comment: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type WritebackLane = z.infer<typeof WritebackLane>;
export declare const WritebackPerson: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
}, z.core.$strip>;
export type WritebackPerson = z.infer<typeof WritebackPerson>;
export declare const WritebackOptions: z.ZodObject<{
    dryRun: z.ZodDefault<z.ZodBoolean>;
    sharedCounts: z.ZodDefault<z.ZodBoolean>;
    askOnIssue: z.ZodOptional<z.ZodBoolean>;
    responders: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type WritebackOptions = z.infer<typeof WritebackOptions>;
export declare const NO_WRITEBACK_OPTIONS: WritebackOptions;
export declare const WritebackType: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
        hint: z.ZodOptional<z.ZodString>;
        placeholder: z.ZodOptional<z.ZodString>;
        error: z.ZodOptional<z.ZodString>;
        message: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    mode: z.ZodDefault<z.ZodEnum<{
        off: "off";
        on: "on";
    }>>;
    rules: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
            presets: z.ZodDefault<z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    hint: z.ZodOptional<z.ZodString>;
                    placeholder: z.ZodOptional<z.ZodString>;
                    error: z.ZodOptional<z.ZodString>;
                    message: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>>;
            custom: z.ZodDefault<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>]>>;
        review: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
            presets: z.ZodDefault<z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    hint: z.ZodOptional<z.ZodString>;
                    placeholder: z.ZodOptional<z.ZodString>;
                    error: z.ZodOptional<z.ZodString>;
                    message: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>>;
            custom: z.ZodDefault<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>]>>;
        done: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
            presets: z.ZodDefault<z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    hint: z.ZodOptional<z.ZodString>;
                    placeholder: z.ZodOptional<z.ZodString>;
                    error: z.ZodOptional<z.ZodString>;
                    message: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>>;
            custom: z.ZodDefault<z.ZodBoolean>;
            placeholder: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type WritebackType = z.infer<typeof WritebackType>;
export declare const WILDCARD_LANE = "*";
export declare function resolveLane(config: SourceWritebackConfig, lanes: readonly WritebackLane[], _types: readonly WritebackType[], issue: {
    type?: {
        id: string;
    } | undefined;
    scope?: {
        id: string;
    } | undefined;
}): {
    lane: string;
    off: boolean;
    rules: SourceWritebackConfig;
};
