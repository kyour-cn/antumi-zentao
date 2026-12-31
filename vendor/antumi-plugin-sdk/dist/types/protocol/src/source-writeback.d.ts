import { z } from 'zod';
export declare const SOURCE_REPORT_TOOL = "source_report";
export declare const SOURCE_TASK_READ_TOOLS: readonly ['source_task_options', 'source_task_catalog'];
export declare const SOURCE_TASK_CREATE_TOOL = "source_task_create";
export declare const MAX_WRITEBACK_COMMENT = 20000;
export declare const MAX_SOURCE_REPORT = 8000;
export declare const SOURCE_REPORT_LIMIT = 600;
export declare const SourceTransitionInput: z.ZodObject<{
    key: z.ZodString;
    type: z.ZodLiteral<"number">;
    label: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type SourceTransitionInput = z.infer<typeof SourceTransitionInput>;
export declare const SourceTransitionValues: z.ZodRecord<z.ZodString, z.ZodNumber>;
export type SourceTransitionValues = z.infer<typeof SourceTransitionValues>;
export declare const SourceTransitionOption: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    action: z.ZodOptional<z.ZodString>;
    category: z.ZodEnum<{
        doing: "doing";
        done: "done";
        todo: "todo";
        unknown: "unknown";
    }>;
    toStatusId: z.ZodOptional<z.ZodString>;
    inputs: z.ZodOptional<z.ZodArray<z.ZodType<SourceTransitionInput>>>;
}, z.core.$strip>;
export type SourceTransitionOption = z.infer<typeof SourceTransitionOption>;
export declare const SourceUser: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
}, z.core.$strip>;
export type SourceUser = z.infer<typeof SourceUser>;
export declare const SourceTransitions: z.ZodObject<{
    status: z.ZodString;
    statusCategory: z.ZodEnum<{
        doing: "doing";
        done: "done";
        todo: "todo";
        unknown: "unknown";
    }>;
    options: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        action: z.ZodOptional<z.ZodString>;
        category: z.ZodEnum<{
            doing: "doing";
            done: "done";
            todo: "todo";
            unknown: "unknown";
        }>;
        toStatusId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    statusId: z.ZodOptional<z.ZodString>;
    viewer: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>;
    assignees: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>>;
    reporter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>>;
    type: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>;
    scope: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type SourceTransitions = z.infer<typeof SourceTransitions>;
export declare const SOURCE_OWNERSHIPS: readonly ['sole', 'unassigned', 'shared', 'other', 'unknown'];
export declare const SourceOwnership: z.ZodEnum<{
    other: "other";
    shared: "shared";
    sole: "sole";
    unassigned: "unassigned";
    unknown: "unknown";
}>;
export type SourceOwnership = z.infer<typeof SourceOwnership>;
export declare function sourceOwnership({ viewer, assignees }: Pick<SourceTransitions, 'viewer' | 'assignees'>): SourceOwnership;
export declare const SourceStatusResult: z.ZodObject<{
    status: z.ZodString;
    statusCategory: z.ZodEnum<{
        doing: "doing";
        done: "done";
        todo: "todo";
        unknown: "unknown";
    }>;
}, z.core.$strip>;
export type SourceStatusResult = z.infer<typeof SourceStatusResult>;
export declare const SourceCommentResult: z.ZodObject<{
    id: z.ZodString;
    url: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type SourceCommentResult = z.infer<typeof SourceCommentResult>;
export declare const SOURCE_WRITE_TRIGGERS: readonly ['manual', 'start', 'review', 'done'];
export declare const SourceWriteTrigger: z.ZodEnum<{
    done: "done";
    manual: "manual";
    review: "review";
    start: "start";
}>;
export type SourceWriteTrigger = z.infer<typeof SourceWriteTrigger>;
export declare const SourceWriteState: z.ZodEnum<{
    failed: "failed";
    pending: "pending";
    sent: "sent";
    skipped: "skipped";
    uncertain: "uncertain";
}>;
export type SourceWriteState = z.infer<typeof SourceWriteState>;
export declare const SourceWrite: z.ZodObject<{
    id: z.ZodString;
    target: z.ZodObject<{
        kind: z.ZodEnum<{
            conversation: "conversation";
            task: "task";
        }>;
        id: z.ZodString;
    }, z.core.$strip>;
    provider: z.ZodString;
    instance: z.ZodString;
    key: z.ZodString;
    kind: z.ZodEnum<{
        comment: "comment";
        status: "status";
    }>;
    trigger: z.ZodEnum<{
        done: "done";
        manual: "manual";
        review: "review";
        start: "start";
    }>;
    detail: z.ZodString;
    origin: z.ZodNullable<z.ZodEnum<{
        "last-reply": "last-reply";
        report: "report";
        user: "user";
    }>>;
    state: z.ZodEnum<{
        failed: "failed";
        pending: "pending";
        sent: "sent";
        skipped: "skipped";
        uncertain: "uncertain";
    }>;
    result: z.ZodNullable<z.ZodString>;
    url: z.ZodNullable<z.ZodString>;
    reason: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodNumber;
    updatedAt: z.ZodNumber;
    guard: z.ZodOptional<z.ZodEnum<{
        other: "other";
        shared: "shared";
        sole: "sole";
        unassigned: "unassigned";
        unknown: "unknown";
    }>>;
    lane: z.ZodOptional<z.ZodString>;
    planned: z.ZodOptional<z.ZodBoolean>;
    attempts: z.ZodOptional<z.ZodNumber>;
    intentId: z.ZodOptional<z.ZodNumber>;
    purpose: z.ZodOptional<z.ZodString>;
    mentions: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export declare const SOURCE_WRITE_QUESTION = "question";
export type SourceWrite = z.infer<typeof SourceWrite>;
export declare const SOURCE_OUTCOMES: readonly ['delivered', 'answered', 'needs_input', 'blocked'];
export declare const SourceOutcome: z.ZodEnum<{
    answered: "answered";
    blocked: "blocked";
    delivered: "delivered";
    needs_input: "needs_input";
}>;
export type SourceOutcome = z.infer<typeof SourceOutcome>;
export declare const SourceTaskProposal: z.ZodObject<{
    title: z.ZodString;
    details: z.ZodString;
    agent: z.ZodEnum<{
        antigravity: "antigravity";
        claude: "claude";
        codearts: "codearts";
        codebuddy: "codebuddy";
        codex: "codex";
        cursor: "cursor";
        doubao: "doubao";
        dsh: "dsh";
        gemini: "gemini";
        hermes: "hermes";
        kimi: "kimi";
        kiro: "kiro";
        mcode: "mcode";
        omp: "omp";
        openclaw: "openclaw";
        opencode: "opencode";
        penguin: "penguin";
        pi: "pi";
        qoder: "qoder";
        qodercn: "qodercn";
        raccoon: "raccoon";
        trae: "trae";
        workbuddy: "workbuddy";
        zcode: "zcode";
    }>;
    model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    effort: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    modelProvider: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    dependsOn: z.ZodOptional<z.ZodArray<z.ZodString>>;
    repos: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        reference: z.ZodOptional<z.ZodBoolean>;
        startRef: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>>;
    profileId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strict>;
export type SourceTaskProposal = z.infer<typeof SourceTaskProposal>;
export declare const SourceTaskDraft: z.ZodObject<{
    id: z.ZodString;
    task: z.ZodObject<{
        title: z.ZodString;
        details: z.ZodString;
        agent: z.ZodEnum<{
            antigravity: "antigravity";
            claude: "claude";
            codearts: "codearts";
            codebuddy: "codebuddy";
            codex: "codex";
            cursor: "cursor";
            doubao: "doubao";
            dsh: "dsh";
            gemini: "gemini";
            hermes: "hermes";
            kimi: "kimi";
            kiro: "kiro";
            mcode: "mcode";
            omp: "omp";
            openclaw: "openclaw";
            opencode: "opencode";
            penguin: "penguin";
            pi: "pi";
            qoder: "qoder";
            qodercn: "qodercn";
            raccoon: "raccoon";
            trae: "trae";
            workbuddy: "workbuddy";
            zcode: "zcode";
        }>;
        model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        effort: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        modelProvider: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        dependsOn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        repos: z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            reference: z.ZodOptional<z.ZodBoolean>;
            startRef: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strict>>;
        profileId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strict>;
    squadId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type SourceTaskDraft = z.infer<typeof SourceTaskDraft>;
export declare const SourceReport: z.ZodObject<{
    text: z.ZodString;
    updatedAt: z.ZodNumber;
    outcome: z.ZodOptional<z.ZodEnum<{
        answered: "answered";
        blocked: "blocked";
        delivered: "delivered";
        needs_input: "needs_input";
    }>>;
    verification: z.ZodOptional<z.ZodString>;
    question: z.ZodOptional<z.ZodString>;
    blocker: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type SourceReport = z.infer<typeof SourceReport>;
export declare const SourceWritePlan: z.ZodObject<{
    target: z.ZodObject<{
        kind: z.ZodEnum<{
            conversation: "conversation";
            task: "task";
        }>;
        id: z.ZodString;
    }, z.core.$strip>;
    trigger: z.ZodEnum<{
        done: "done";
        review: "review";
        start: "start";
    }>;
    ownership: z.ZodEnum<{
        other: "other";
        shared: "shared";
        sole: "sole";
        unassigned: "unassigned";
        unknown: "unknown";
    }>;
    dryRun: z.ZodBoolean;
    lane: z.ZodString;
    off: z.ZodDefault<z.ZodBoolean>;
    status: z.ZodString;
    actions: z.ZodArray<z.ZodObject<{
        kind: z.ZodEnum<{
            comment: "comment";
            status: "status";
        }>;
        detail: z.ZodString;
        will: z.ZodBoolean;
        reason: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type SourceWritePlan = z.infer<typeof SourceWritePlan>;
export declare const SourceWriteback: z.ZodObject<{
    target: z.ZodObject<{
        kind: z.ZodEnum<{
            conversation: "conversation";
            task: "task";
        }>;
        id: z.ZodString;
    }, z.core.$strip>;
    supported: z.ZodBoolean;
    comments: z.ZodDefault<z.ZodBoolean>;
    report: z.ZodNullable<z.ZodObject<{
        text: z.ZodString;
        updatedAt: z.ZodNumber;
        outcome: z.ZodOptional<z.ZodEnum<{
            answered: "answered";
            blocked: "blocked";
            delivered: "delivered";
            needs_input: "needs_input";
        }>>;
        verification: z.ZodOptional<z.ZodString>;
        question: z.ZodOptional<z.ZodString>;
        blocker: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    writes: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        target: z.ZodObject<{
            kind: z.ZodEnum<{
                conversation: "conversation";
                task: "task";
            }>;
            id: z.ZodString;
        }, z.core.$strip>;
        provider: z.ZodString;
        instance: z.ZodString;
        key: z.ZodString;
        kind: z.ZodEnum<{
            comment: "comment";
            status: "status";
        }>;
        trigger: z.ZodEnum<{
            done: "done";
            manual: "manual";
            review: "review";
            start: "start";
        }>;
        detail: z.ZodString;
        origin: z.ZodNullable<z.ZodEnum<{
            "last-reply": "last-reply";
            report: "report";
            user: "user";
        }>>;
        state: z.ZodEnum<{
            failed: "failed";
            pending: "pending";
            sent: "sent";
            skipped: "skipped";
            uncertain: "uncertain";
        }>;
        result: z.ZodNullable<z.ZodString>;
        url: z.ZodNullable<z.ZodString>;
        reason: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodNumber;
        updatedAt: z.ZodNumber;
        guard: z.ZodOptional<z.ZodEnum<{
            other: "other";
            shared: "shared";
            sole: "sole";
            unassigned: "unassigned";
            unknown: "unknown";
        }>>;
        lane: z.ZodOptional<z.ZodString>;
        planned: z.ZodOptional<z.ZodBoolean>;
        attempts: z.ZodOptional<z.ZodNumber>;
        intentId: z.ZodOptional<z.ZodNumber>;
        purpose: z.ZodOptional<z.ZodString>;
        mentions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    reportable: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type SourceWriteback = z.infer<typeof SourceWriteback>;
export declare function pickTransition(transitions: SourceTransitions, names: string): {
    option: SourceTransitionOption;
} | {
    skip: 'already' | 'backwards';
} | null;
