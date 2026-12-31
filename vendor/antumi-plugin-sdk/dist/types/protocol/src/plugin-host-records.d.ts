import { z } from 'zod';
export declare const PLUGIN_LIST_LIMIT = 200;
export declare const PLUGIN_TEXT_LIMIT = 16000;
export declare const PLUGIN_ITEMS_PAGE_LIMIT = 100;
export declare const PLUGIN_ITEMS_PAGE_BYTES: number;
export declare const PLUGIN_TOOL_EXCERPT = 1000;
export declare const PLUGIN_DIFF_BYTES: number;
export declare const PLUGIN_CHANGED_FILES_LIMIT = 500;
export declare const PLUGIN_PULL_REQUEST_LIST_BYTES: number;
export declare const PLUGIN_PROMPT_LIMIT = 16000;
export declare const PLUGIN_ANSWER_LIMIT = 8000;
export declare const PLUGIN_ANSWER_TOKENS_MAX = 8192;
export declare const PLUGIN_SOURCE_MARKDOWN_LIMIT: number;
export declare const PLUGIN_SOURCE_COMMENTS_LIMIT = 50;
export declare const PLUGIN_SOURCE_COMMENT_LIMIT = 4000;
export declare const PluginSourceRef: z.ZodObject<{
    provider: z.ZodString;
    instance: z.ZodString;
    key: z.ZodString;
    url: z.ZodString;
    title: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type PluginSourceRef = z.infer<typeof PluginSourceRef>;
export declare const PLUGIN_TASK_STATUSES: readonly ['pending', 'running', 'review', 'done', 'abandoned'];
export declare const PluginTaskStatus: z.ZodEnum<{
    abandoned: "abandoned";
    done: "done";
    pending: "pending";
    review: "review";
    running: "running";
}>;
export type PluginTaskStatus = z.infer<typeof PluginTaskStatus>;
export declare const PluginTask: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    details: z.ZodString;
    status: z.ZodEnum<{
        abandoned: "abandoned";
        done: "done";
        pending: "pending";
        review: "review";
        running: "running";
    }>;
    agent: z.ZodNullable<z.ZodString>;
    profileName: z.ZodNullable<z.ZodString>;
    projects: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        branch: z.ZodNullable<z.ZodString>;
        worktreePath: z.ZodNullable<z.ZodString>;
        reference: z.ZodBoolean;
    }, z.core.$strip>>;
    dependsOn: z.ZodArray<z.ZodString>;
    source: z.ZodNullable<z.ZodObject<{
        provider: z.ZodString;
        instance: z.ZodString;
        key: z.ZodString;
        url: z.ZodString;
        title: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    conversationId: z.ZodNullable<z.ZodString>;
    awaitingInput: z.ZodBoolean;
    plugin: z.ZodOptional<z.ZodString>;
    createdAt: z.ZodNumber;
    updatedAt: z.ZodNumber;
}, z.core.$strip>;
export type PluginTask = z.infer<typeof PluginTask>;
export declare const PLUGIN_CONVERSATION_STATES: readonly ['stopped', 'starting', 'idle', 'running', 'waiting'];
export declare const PluginConversationState: z.ZodEnum<{
    idle: "idle";
    running: "running";
    starting: "starting";
    stopped: "stopped";
    waiting: "waiting";
}>;
export type PluginConversationState = z.infer<typeof PluginConversationState>;
export declare const PLUGIN_TURN_STATES: readonly ['completed', 'interrupted', 'failed'];
export declare const PluginTurnState: z.ZodEnum<{
    completed: "completed";
    failed: "failed";
    interrupted: "interrupted";
}>;
export type PluginTurnState = z.infer<typeof PluginTurnState>;
export declare const PluginConversation: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    agent: z.ZodString;
    profileName: z.ZodNullable<z.ZodString>;
    projects: z.ZodArray<z.ZodString>;
    taskId: z.ZodNullable<z.ZodString>;
    routineId: z.ZodNullable<z.ZodString>;
    state: z.ZodEnum<{
        idle: "idle";
        running: "running";
        starting: "starting";
        stopped: "stopped";
        waiting: "waiting";
    }>;
    lastTurn: z.ZodNullable<z.ZodEnum<{
        completed: "completed";
        failed: "failed";
        interrupted: "interrupted";
    }>>;
    archived: z.ZodBoolean;
    pinned: z.ZodBoolean;
    source: z.ZodNullable<z.ZodObject<{
        provider: z.ZodString;
        instance: z.ZodString;
        key: z.ZodString;
        url: z.ZodString;
        title: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    plugin: z.ZodOptional<z.ZodString>;
    readOnly: z.ZodOptional<z.ZodBoolean>;
    model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodNumber;
    updatedAt: z.ZodNumber;
}, z.core.$strip>;
export type PluginConversation = z.infer<typeof PluginConversation>;
export declare const PLUGIN_TOOL_STATUSES: readonly ['running', 'done', 'failed', 'denied', 'interrupted'];
export declare const PluginChatItem: z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodString;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"user">;
    text: z.ZodString;
    truncated: z.ZodBoolean;
    images: z.ZodNumber;
    plugin: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"assistant">;
    text: z.ZodString;
    truncated: z.ZodBoolean;
    streaming: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"tool">;
    name: z.ZodString;
    summary: z.ZodString;
    status: z.ZodEnum<{
        denied: "denied";
        done: "done";
        failed: "failed";
        interrupted: "interrupted";
        running: "running";
    }>;
    excerpt: z.ZodNullable<z.ZodString>;
    truncated: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"turn">;
    state: z.ZodEnum<{
        completed: "completed";
        failed: "failed";
        interrupted: "interrupted";
    }>;
    durationMs: z.ZodNullable<z.ZodNumber>;
    failure: z.ZodNullable<z.ZodString>;
    usage: z.ZodNullable<z.ZodObject<{
        input: z.ZodNullable<z.ZodNumber>;
        output: z.ZodNullable<z.ZodNumber>;
        total: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
}, z.core.$strip>], "kind">;
export type PluginChatItem = z.infer<typeof PluginChatItem>;
export declare const PLUGIN_FILE_STATES: readonly ['added', 'modified', 'deleted', 'renamed', 'untracked'];
export declare const PluginChangedFile: z.ZodObject<{
    path: z.ZodString;
    oldPath: z.ZodNullable<z.ZodString>;
    state: z.ZodEnum<{
        added: "added";
        deleted: "deleted";
        modified: "modified";
        renamed: "renamed";
        untracked: "untracked";
    }>;
    additions: z.ZodNullable<z.ZodNumber>;
    deletions: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>;
export type PluginChangedFile = z.infer<typeof PluginChangedFile>;
export declare const PluginProjectChanges: z.ZodObject<{
    path: z.ZodString;
    branch: z.ZodNullable<z.ZodString>;
    commits: z.ZodNullable<z.ZodNumber>;
    files: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        oldPath: z.ZodNullable<z.ZodString>;
        state: z.ZodEnum<{
            added: "added";
            deleted: "deleted";
            modified: "modified";
            renamed: "renamed";
            untracked: "untracked";
        }>;
        additions: z.ZodNullable<z.ZodNumber>;
        deletions: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
    truncated: z.ZodBoolean;
}, z.core.$strip>;
export type PluginProjectChanges = z.infer<typeof PluginProjectChanges>;
export declare const PluginPullRequest: z.ZodObject<{
    project: z.ZodString;
    number: z.ZodNumber;
    url: z.ZodString;
    headBranch: z.ZodString;
    base: z.ZodString;
    state: z.ZodNullable<z.ZodEnum<{
        closed: "closed";
        merged: "merged";
        open: "open";
    }>>;
    draft: z.ZodNullable<z.ZodBoolean>;
    title: z.ZodNullable<z.ZodString>;
    mergeable: z.ZodNullable<z.ZodEnum<{
        conflicting: "conflicting";
        mergeable: "mergeable";
        unknown: "unknown";
    }>>;
    checks: z.ZodNullable<z.ZodObject<{
        passed: z.ZodNumber;
        failed: z.ZodNumber;
        pending: z.ZodNumber;
    }, z.core.$strip>>;
    fetchedAt: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>;
export type PluginPullRequest = z.infer<typeof PluginPullRequest>;
export declare const PluginPullRequestDetail: z.ZodObject<{
    host: z.ZodString;
    repository: z.ZodString;
    number: z.ZodNumber;
    url: z.ZodString;
    state: z.ZodEnum<{
        closed: "closed";
        merged: "merged";
        open: "open";
    }>;
    draft: z.ZodBoolean;
    title: z.ZodString;
    headBranch: z.ZodString;
    headSha: z.ZodNullable<z.ZodString>;
    base: z.ZodString;
    mergeable: z.ZodEnum<{
        conflicting: "conflicting";
        mergeable: "mergeable";
        unknown: "unknown";
    }>;
    mergedAt: z.ZodNullable<z.ZodNumber>;
    updatedAt: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>;
export type PluginPullRequestDetail = z.infer<typeof PluginPullRequestDetail>;
export declare const PluginPullRequestCheck: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    state: z.ZodEnum<{
        failure: "failure";
        neutral: "neutral";
        queued: "queued";
        running: "running";
        skipped: "skipped";
        success: "success";
    }>;
    conclusion: z.ZodNullable<z.ZodString>;
    url: z.ZodNullable<z.ZodString>;
    completedAt: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>;
export type PluginPullRequestCheck = z.infer<typeof PluginPullRequestCheck>;
export declare const PluginPullRequestReview: z.ZodObject<{
    id: z.ZodString;
    author: z.ZodString;
    state: z.ZodEnum<{
        approved: "approved";
        changes_requested: "changes_requested";
        commented: "commented";
    }>;
    text: z.ZodString;
    truncated: z.ZodBoolean;
    submittedAt: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>;
export type PluginPullRequestReview = z.infer<typeof PluginPullRequestReview>;
export declare const PluginPullRequestComment: z.ZodObject<{
    id: z.ZodString;
    author: z.ZodString;
    text: z.ZodString;
    truncated: z.ZodBoolean;
    url: z.ZodString;
    createdAt: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>;
export type PluginPullRequestComment = z.infer<typeof PluginPullRequestComment>;
export declare const PluginSourceItem: z.ZodObject<{
    provider: z.ZodString;
    instance: z.ZodString;
    key: z.ZodString;
    title: z.ZodString;
    url: z.ZodString;
    status: z.ZodString;
    statusCategory: z.ZodString;
    type: z.ZodString;
    priority: z.ZodNullable<z.ZodString>;
    updatedAt: z.ZodNullable<z.ZodNumber>;
    conversationId: z.ZodNullable<z.ZodString>;
    taskId: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type PluginSourceItem = z.infer<typeof PluginSourceItem>;
export declare const PluginSourceInbox: z.ZodObject<{
    provider: z.ZodString;
    instance: z.ZodString;
    name: z.ZodString;
    active: z.ZodBoolean;
    refreshedAt: z.ZodNullable<z.ZodNumber>;
    problem: z.ZodNullable<z.ZodString>;
    items: z.ZodArray<z.ZodObject<{
        provider: z.ZodString;
        instance: z.ZodString;
        key: z.ZodString;
        title: z.ZodString;
        url: z.ZodString;
        status: z.ZodString;
        statusCategory: z.ZodString;
        type: z.ZodString;
        priority: z.ZodNullable<z.ZodString>;
        updatedAt: z.ZodNullable<z.ZodNumber>;
        conversationId: z.ZodNullable<z.ZodString>;
        taskId: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    truncated: z.ZodBoolean;
}, z.core.$strip>;
export type PluginSourceInbox = z.infer<typeof PluginSourceInbox>;
export declare const PluginSourceDetail: z.ZodObject<{
    markdown: z.ZodString;
    truncated: z.ZodBoolean;
    fetchedAt: z.ZodNumber;
    comments: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        author: z.ZodString;
        createdAt: z.ZodNumber;
        url: z.ZodString;
        markdown: z.ZodString;
        truncated: z.ZodBoolean;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginSourceDetail = z.infer<typeof PluginSourceDetail>;
export declare const PluginAgents: z.ZodObject<{
    agents: z.ZodArray<z.ZodObject<{
        kind: z.ZodString;
        label: z.ZodString;
        ready: z.ZodBoolean;
        disabled: z.ZodBoolean;
    }, z.core.$strip>>;
    saved: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        agent: z.ZodString;
        model: z.ZodNullable<z.ZodString>;
        capability: z.ZodEnum<{
            develop: "develop";
            readOnly: "readOnly";
        }>;
    }, z.core.$strip>>;
    teams: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginAgents = z.infer<typeof PluginAgents>;
export declare const PLUGIN_MODELS_LIMIT = 500;
export declare const PluginAgentModels: z.ZodObject<{
    models: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    default: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type PluginAgentModels = z.infer<typeof PluginAgentModels>;
export declare const PluginUsage: z.ZodObject<{
    agents: z.ZodArray<z.ZodObject<{
        agent: z.ZodString;
        status: z.ZodEnum<{
            error: "error";
            ok: "ok";
            "signed-out": "signed-out";
        }>;
        plan: z.ZodNullable<z.ZodString>;
        windows: z.ZodArray<z.ZodObject<{
            kind: z.ZodString;
            model: z.ZodNullable<z.ZodString>;
            usedPercent: z.ZodNumber;
            windowMinutes: z.ZodNumber;
            resetsAt: z.ZodNullable<z.ZodNumber>;
            limited: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        updatedAt: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginUsage = z.infer<typeof PluginUsage>;
export declare const PluginRefusal: z.ZodObject<{
    ok: z.ZodLiteral<false>;
    reason: z.ZodString;
    message: z.ZodString;
}, z.core.$strip>;
export type PluginRefusal = z.infer<typeof PluginRefusal>;
export declare const pluginWriteResult: <T extends z.ZodRawShape>(shape: T) => z.ZodDiscriminatedUnion<[z.ZodObject<{
    ok: z.ZodLiteral<true>;
} & T extends infer T_1 ? { -readonly [P in keyof T_1]: T_1[P]; } : never, z.core.$strip>, z.ZodObject<{
    ok: z.ZodLiteral<false>;
    reason: z.ZodString;
    message: z.ZodString;
}, z.core.$strip>], "ok">;
export declare const pluginDataMethods: {
    readonly 'tasks.list': {
        readonly params: z.ZodObject<{
            limit: z.ZodOptional<z.ZodNumber>;
            offset: z.ZodOptional<z.ZodNumber>;
            status: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                abandoned: "abandoned";
                done: "done";
                pending: "pending";
                review: "review";
                running: "running";
            }>>>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            tasks: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                details: z.ZodString;
                status: z.ZodEnum<{
                    abandoned: "abandoned";
                    done: "done";
                    pending: "pending";
                    review: "review";
                    running: "running";
                }>;
                agent: z.ZodNullable<z.ZodString>;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodObject<{
                    path: z.ZodString;
                    branch: z.ZodNullable<z.ZodString>;
                    worktreePath: z.ZodNullable<z.ZodString>;
                    reference: z.ZodBoolean;
                }, z.core.$strip>>;
                dependsOn: z.ZodArray<z.ZodString>;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                conversationId: z.ZodNullable<z.ZodString>;
                awaitingInput: z.ZodBoolean;
                plugin: z.ZodOptional<z.ZodString>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>>;
            total: z.ZodNumber;
        }, z.core.$strip>;
        readonly scope: 'tasks:read';
    };
    readonly 'tasks.get': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            task: z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                details: z.ZodString;
                status: z.ZodEnum<{
                    abandoned: "abandoned";
                    done: "done";
                    pending: "pending";
                    review: "review";
                    running: "running";
                }>;
                agent: z.ZodNullable<z.ZodString>;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodObject<{
                    path: z.ZodString;
                    branch: z.ZodNullable<z.ZodString>;
                    worktreePath: z.ZodNullable<z.ZodString>;
                    reference: z.ZodBoolean;
                }, z.core.$strip>>;
                dependsOn: z.ZodArray<z.ZodString>;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                conversationId: z.ZodNullable<z.ZodString>;
                awaitingInput: z.ZodBoolean;
                plugin: z.ZodOptional<z.ZodString>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly scope: 'tasks:read';
    };
    readonly 'tasks.create': {
        readonly params: z.ZodObject<{
            title: z.ZodString;
            details: z.ZodOptional<z.ZodString>;
            projects: z.ZodOptional<z.ZodArray<z.ZodString>>;
            agent: z.ZodOptional<z.ZodEnum<{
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
            }>>;
            profileId: z.ZodOptional<z.ZodString>;
            dependsOn: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            task: z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                details: z.ZodString;
                status: z.ZodEnum<{
                    abandoned: "abandoned";
                    done: "done";
                    pending: "pending";
                    review: "review";
                    running: "running";
                }>;
                agent: z.ZodNullable<z.ZodString>;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodObject<{
                    path: z.ZodString;
                    branch: z.ZodNullable<z.ZodString>;
                    worktreePath: z.ZodNullable<z.ZodString>;
                    reference: z.ZodBoolean;
                }, z.core.$strip>>;
                dependsOn: z.ZodArray<z.ZodString>;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                conversationId: z.ZodNullable<z.ZodString>;
                awaitingInput: z.ZodBoolean;
                plugin: z.ZodOptional<z.ZodString>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'tasks:write';
    };
    readonly 'tasks.start': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            id: z.ZodString;
            status: z.ZodEnum<{
                abandoned: "abandoned";
                done: "done";
                pending: "pending";
                review: "review";
                running: "running";
            }>;
            task: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                details: z.ZodString;
                status: z.ZodEnum<{
                    abandoned: "abandoned";
                    done: "done";
                    pending: "pending";
                    review: "review";
                    running: "running";
                }>;
                agent: z.ZodNullable<z.ZodString>;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodObject<{
                    path: z.ZodString;
                    branch: z.ZodNullable<z.ZodString>;
                    worktreePath: z.ZodNullable<z.ZodString>;
                    reference: z.ZodBoolean;
                }, z.core.$strip>>;
                dependsOn: z.ZodArray<z.ZodString>;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                conversationId: z.ZodNullable<z.ZodString>;
                awaitingInput: z.ZodBoolean;
                plugin: z.ZodOptional<z.ZodString>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'tasks:write';
    };
    readonly 'tasks.complete': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            id: z.ZodString;
            status: z.ZodEnum<{
                abandoned: "abandoned";
                done: "done";
                pending: "pending";
                review: "review";
                running: "running";
            }>;
            task: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                details: z.ZodString;
                status: z.ZodEnum<{
                    abandoned: "abandoned";
                    done: "done";
                    pending: "pending";
                    review: "review";
                    running: "running";
                }>;
                agent: z.ZodNullable<z.ZodString>;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodObject<{
                    path: z.ZodString;
                    branch: z.ZodNullable<z.ZodString>;
                    worktreePath: z.ZodNullable<z.ZodString>;
                    reference: z.ZodBoolean;
                }, z.core.$strip>>;
                dependsOn: z.ZodArray<z.ZodString>;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                conversationId: z.ZodNullable<z.ZodString>;
                awaitingInput: z.ZodBoolean;
                plugin: z.ZodOptional<z.ZodString>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'tasks:write';
    };
    readonly 'tasks.update': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
            title: z.ZodOptional<z.ZodString>;
            details: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            id: z.ZodString;
            status: z.ZodEnum<{
                abandoned: "abandoned";
                done: "done";
                pending: "pending";
                review: "review";
                running: "running";
            }>;
            task: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                details: z.ZodString;
                status: z.ZodEnum<{
                    abandoned: "abandoned";
                    done: "done";
                    pending: "pending";
                    review: "review";
                    running: "running";
                }>;
                agent: z.ZodNullable<z.ZodString>;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodObject<{
                    path: z.ZodString;
                    branch: z.ZodNullable<z.ZodString>;
                    worktreePath: z.ZodNullable<z.ZodString>;
                    reference: z.ZodBoolean;
                }, z.core.$strip>>;
                dependsOn: z.ZodArray<z.ZodString>;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                conversationId: z.ZodNullable<z.ZodString>;
                awaitingInput: z.ZodBoolean;
                plugin: z.ZodOptional<z.ZodString>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'tasks:edit';
    };
    readonly 'conversations.list': {
        readonly params: z.ZodObject<{
            limit: z.ZodOptional<z.ZodNumber>;
            offset: z.ZodOptional<z.ZodNumber>;
            tasks: z.ZodOptional<z.ZodBoolean>;
            archived: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            conversations: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                agent: z.ZodString;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodString>;
                taskId: z.ZodNullable<z.ZodString>;
                routineId: z.ZodNullable<z.ZodString>;
                state: z.ZodEnum<{
                    idle: "idle";
                    running: "running";
                    starting: "starting";
                    stopped: "stopped";
                    waiting: "waiting";
                }>;
                lastTurn: z.ZodNullable<z.ZodEnum<{
                    completed: "completed";
                    failed: "failed";
                    interrupted: "interrupted";
                }>>;
                archived: z.ZodBoolean;
                pinned: z.ZodBoolean;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                plugin: z.ZodOptional<z.ZodString>;
                readOnly: z.ZodOptional<z.ZodBoolean>;
                model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>>;
            total: z.ZodNumber;
        }, z.core.$strip>;
        readonly scope: 'conversations:read';
    };
    readonly 'conversations.get': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            conversation: z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                agent: z.ZodString;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodString>;
                taskId: z.ZodNullable<z.ZodString>;
                routineId: z.ZodNullable<z.ZodString>;
                state: z.ZodEnum<{
                    idle: "idle";
                    running: "running";
                    starting: "starting";
                    stopped: "stopped";
                    waiting: "waiting";
                }>;
                lastTurn: z.ZodNullable<z.ZodEnum<{
                    completed: "completed";
                    failed: "failed";
                    interrupted: "interrupted";
                }>>;
                archived: z.ZodBoolean;
                pinned: z.ZodBoolean;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                plugin: z.ZodOptional<z.ZodString>;
                readOnly: z.ZodOptional<z.ZodBoolean>;
                model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly scope: 'conversations:read';
    };
    readonly 'conversations.items': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
            before: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            items: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
                id: z.ZodString;
                at: z.ZodNumber;
                kind: z.ZodLiteral<"user">;
                text: z.ZodString;
                truncated: z.ZodBoolean;
                images: z.ZodNumber;
                plugin: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>, z.ZodObject<{
                id: z.ZodString;
                at: z.ZodNumber;
                kind: z.ZodLiteral<"assistant">;
                text: z.ZodString;
                truncated: z.ZodBoolean;
                streaming: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                id: z.ZodString;
                at: z.ZodNumber;
                kind: z.ZodLiteral<"tool">;
                name: z.ZodString;
                summary: z.ZodString;
                status: z.ZodEnum<{
                    denied: "denied";
                    done: "done";
                    failed: "failed";
                    interrupted: "interrupted";
                    running: "running";
                }>;
                excerpt: z.ZodNullable<z.ZodString>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>, z.ZodObject<{
                id: z.ZodString;
                at: z.ZodNumber;
                kind: z.ZodLiteral<"turn">;
                state: z.ZodEnum<{
                    completed: "completed";
                    failed: "failed";
                    interrupted: "interrupted";
                }>;
                durationMs: z.ZodNullable<z.ZodNumber>;
                failure: z.ZodNullable<z.ZodString>;
                usage: z.ZodNullable<z.ZodObject<{
                    input: z.ZodNullable<z.ZodNumber>;
                    output: z.ZodNullable<z.ZodNumber>;
                    total: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
            }, z.core.$strip>], "kind">>;
            before: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
        readonly scope: 'conversations:content';
    };
    readonly 'conversations.create': {
        readonly params: z.ZodObject<{
            projects: z.ZodArray<z.ZodString>;
            agent: z.ZodOptional<z.ZodEnum<{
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
            }>>;
            profileId: z.ZodOptional<z.ZodString>;
            title: z.ZodOptional<z.ZodString>;
            model: z.ZodOptional<z.ZodString>;
            readOnly: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            conversation: z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                agent: z.ZodString;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodString>;
                taskId: z.ZodNullable<z.ZodString>;
                routineId: z.ZodNullable<z.ZodString>;
                state: z.ZodEnum<{
                    idle: "idle";
                    running: "running";
                    starting: "starting";
                    stopped: "stopped";
                    waiting: "waiting";
                }>;
                lastTurn: z.ZodNullable<z.ZodEnum<{
                    completed: "completed";
                    failed: "failed";
                    interrupted: "interrupted";
                }>>;
                archived: z.ZodBoolean;
                pinned: z.ZodBoolean;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                plugin: z.ZodOptional<z.ZodString>;
                readOnly: z.ZodOptional<z.ZodBoolean>;
                model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'conversations:send';
    };
    readonly 'conversations.setModel': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
            model: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            conversation: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                agent: z.ZodString;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodString>;
                taskId: z.ZodNullable<z.ZodString>;
                routineId: z.ZodNullable<z.ZodString>;
                state: z.ZodEnum<{
                    idle: "idle";
                    running: "running";
                    starting: "starting";
                    stopped: "stopped";
                    waiting: "waiting";
                }>;
                lastTurn: z.ZodNullable<z.ZodEnum<{
                    completed: "completed";
                    failed: "failed";
                    interrupted: "interrupted";
                }>>;
                archived: z.ZodBoolean;
                pinned: z.ZodBoolean;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                plugin: z.ZodOptional<z.ZodString>;
                readOnly: z.ZodOptional<z.ZodBoolean>;
                model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'conversations:send';
    };
    readonly 'conversations.send': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
            text: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            ref: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'conversations:send';
    };
    readonly 'conversations.archive': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            conversation: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                agent: z.ZodString;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodString>;
                taskId: z.ZodNullable<z.ZodString>;
                routineId: z.ZodNullable<z.ZodString>;
                state: z.ZodEnum<{
                    idle: "idle";
                    running: "running";
                    starting: "starting";
                    stopped: "stopped";
                    waiting: "waiting";
                }>;
                lastTurn: z.ZodNullable<z.ZodEnum<{
                    completed: "completed";
                    failed: "failed";
                    interrupted: "interrupted";
                }>>;
                archived: z.ZodBoolean;
                pinned: z.ZodBoolean;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                plugin: z.ZodOptional<z.ZodString>;
                readOnly: z.ZodOptional<z.ZodBoolean>;
                model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'conversations:manage';
    };
    readonly 'conversations.rename': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            conversation: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                agent: z.ZodString;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodString>;
                taskId: z.ZodNullable<z.ZodString>;
                routineId: z.ZodNullable<z.ZodString>;
                state: z.ZodEnum<{
                    idle: "idle";
                    running: "running";
                    starting: "starting";
                    stopped: "stopped";
                    waiting: "waiting";
                }>;
                lastTurn: z.ZodNullable<z.ZodEnum<{
                    completed: "completed";
                    failed: "failed";
                    interrupted: "interrupted";
                }>>;
                archived: z.ZodBoolean;
                pinned: z.ZodBoolean;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                plugin: z.ZodOptional<z.ZodString>;
                readOnly: z.ZodOptional<z.ZodBoolean>;
                model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'conversations:manage';
    };
    readonly 'conversations.interrupt': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            conversation: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                agent: z.ZodString;
                profileName: z.ZodNullable<z.ZodString>;
                projects: z.ZodArray<z.ZodString>;
                taskId: z.ZodNullable<z.ZodString>;
                routineId: z.ZodNullable<z.ZodString>;
                state: z.ZodEnum<{
                    idle: "idle";
                    running: "running";
                    starting: "starting";
                    stopped: "stopped";
                    waiting: "waiting";
                }>;
                lastTurn: z.ZodNullable<z.ZodEnum<{
                    completed: "completed";
                    failed: "failed";
                    interrupted: "interrupted";
                }>>;
                archived: z.ZodBoolean;
                pinned: z.ZodBoolean;
                source: z.ZodNullable<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    url: z.ZodString;
                    title: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                plugin: z.ZodOptional<z.ZodString>;
                readOnly: z.ZodOptional<z.ZodBoolean>;
                model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'conversations:manage';
    };
    readonly 'workspace.changes': {
        readonly params: z.ZodUnion<readonly [z.ZodObject<{
            taskId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            conversationId: z.ZodString;
        }, z.core.$strip>]>;
        readonly result: z.ZodObject<{
            projects: z.ZodArray<z.ZodObject<{
                path: z.ZodString;
                branch: z.ZodNullable<z.ZodString>;
                commits: z.ZodNullable<z.ZodNumber>;
                files: z.ZodArray<z.ZodObject<{
                    path: z.ZodString;
                    oldPath: z.ZodNullable<z.ZodString>;
                    state: z.ZodEnum<{
                        added: "added";
                        deleted: "deleted";
                        modified: "modified";
                        renamed: "renamed";
                        untracked: "untracked";
                    }>;
                    additions: z.ZodNullable<z.ZodNumber>;
                    deletions: z.ZodNullable<z.ZodNumber>;
                }, z.core.$strip>>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        readonly scope: 'workspace:read';
    };
    readonly 'workspace.diff': {
        readonly params: z.ZodIntersection<z.ZodUnion<readonly [z.ZodObject<{
            taskId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            conversationId: z.ZodString;
        }, z.core.$strip>]>, z.ZodObject<{
            project: z.ZodString;
            file: z.ZodString;
        }, z.core.$strip>>;
        readonly result: z.ZodObject<{
            diff: z.ZodString;
            truncated: z.ZodBoolean;
        }, z.core.$strip>;
        readonly scope: 'workspace:read';
    };
    readonly 'workspace.pullRequest': {
        readonly params: z.ZodObject<{
            taskId: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            pullRequests: z.ZodArray<z.ZodObject<{
                project: z.ZodString;
                number: z.ZodNumber;
                url: z.ZodString;
                headBranch: z.ZodString;
                base: z.ZodString;
                state: z.ZodNullable<z.ZodEnum<{
                    closed: "closed";
                    merged: "merged";
                    open: "open";
                }>>;
                draft: z.ZodNullable<z.ZodBoolean>;
                title: z.ZodNullable<z.ZodString>;
                mergeable: z.ZodNullable<z.ZodEnum<{
                    conflicting: "conflicting";
                    mergeable: "mergeable";
                    unknown: "unknown";
                }>>;
                checks: z.ZodNullable<z.ZodObject<{
                    passed: z.ZodNumber;
                    failed: z.ZodNumber;
                    pending: z.ZodNumber;
                }, z.core.$strip>>;
                fetchedAt: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        readonly scope: 'workspace:read';
    };
    readonly 'pullRequests.get': {
        readonly params: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            pullRequest: z.ZodObject<{
                host: z.ZodString;
                repository: z.ZodString;
                number: z.ZodNumber;
                url: z.ZodString;
                state: z.ZodEnum<{
                    closed: "closed";
                    merged: "merged";
                    open: "open";
                }>;
                draft: z.ZodBoolean;
                title: z.ZodString;
                headBranch: z.ZodString;
                headSha: z.ZodNullable<z.ZodString>;
                base: z.ZodString;
                mergeable: z.ZodEnum<{
                    conflicting: "conflicting";
                    mergeable: "mergeable";
                    unknown: "unknown";
                }>;
                mergedAt: z.ZodNullable<z.ZodNumber>;
                updatedAt: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly scope: 'pullRequests:read';
    };
    readonly 'pullRequests.checks': {
        readonly params: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            headSha: z.ZodNullable<z.ZodString>;
            checks: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                state: z.ZodEnum<{
                    failure: "failure";
                    neutral: "neutral";
                    queued: "queued";
                    running: "running";
                    skipped: "skipped";
                    success: "success";
                }>;
                conclusion: z.ZodNullable<z.ZodString>;
                url: z.ZodNullable<z.ZodString>;
                completedAt: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>;
        readonly scope: 'pullRequests:read';
    };
    readonly 'pullRequests.reviews': {
        readonly params: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            reviews: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                author: z.ZodString;
                state: z.ZodEnum<{
                    approved: "approved";
                    changes_requested: "changes_requested";
                    commented: "commented";
                }>;
                text: z.ZodString;
                truncated: z.ZodBoolean;
                submittedAt: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>;
        readonly scope: 'pullRequests:read';
    };
    readonly 'pullRequests.comments': {
        readonly params: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            comments: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                author: z.ZodString;
                text: z.ZodString;
                truncated: z.ZodBoolean;
                url: z.ZodString;
                createdAt: z.ZodNullable<z.ZodNumber>;
            }, z.core.$strip>>;
            truncated: z.ZodBoolean;
        }, z.core.$strip>;
        readonly scope: 'pullRequests:read';
    };
    readonly 'sources.inbox': {
        readonly params: z.ZodObject<{
            provider: z.ZodOptional<z.ZodString>;
            instance: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            inboxes: z.ZodArray<z.ZodObject<{
                provider: z.ZodString;
                instance: z.ZodString;
                name: z.ZodString;
                active: z.ZodBoolean;
                refreshedAt: z.ZodNullable<z.ZodNumber>;
                problem: z.ZodNullable<z.ZodString>;
                items: z.ZodArray<z.ZodObject<{
                    provider: z.ZodString;
                    instance: z.ZodString;
                    key: z.ZodString;
                    title: z.ZodString;
                    url: z.ZodString;
                    status: z.ZodString;
                    statusCategory: z.ZodString;
                    type: z.ZodString;
                    priority: z.ZodNullable<z.ZodString>;
                    updatedAt: z.ZodNullable<z.ZodNumber>;
                    conversationId: z.ZodNullable<z.ZodString>;
                    taskId: z.ZodNullable<z.ZodString>;
                }, z.core.$strip>>;
                truncated: z.ZodBoolean;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        readonly scope: 'sources:read';
    };
    readonly 'sources.item': {
        readonly params: z.ZodObject<{
            provider: z.ZodString;
            instance: z.ZodString;
            key: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            item: z.ZodNullable<z.ZodObject<{
                provider: z.ZodString;
                instance: z.ZodString;
                key: z.ZodString;
                title: z.ZodString;
                url: z.ZodString;
                status: z.ZodString;
                statusCategory: z.ZodString;
                type: z.ZodString;
                priority: z.ZodNullable<z.ZodString>;
                updatedAt: z.ZodNullable<z.ZodNumber>;
                conversationId: z.ZodNullable<z.ZodString>;
                taskId: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            detail: z.ZodNullable<z.ZodObject<{
                markdown: z.ZodString;
                truncated: z.ZodBoolean;
                fetchedAt: z.ZodNumber;
                comments: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    author: z.ZodString;
                    createdAt: z.ZodNumber;
                    url: z.ZodString;
                    markdown: z.ZodString;
                    truncated: z.ZodBoolean;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        readonly scope: 'sources:read';
    };
    readonly 'agents.list': {
        readonly params: z.ZodObject<{}, z.core.$strip>;
        readonly result: z.ZodObject<{
            agents: z.ZodArray<z.ZodObject<{
                kind: z.ZodString;
                label: z.ZodString;
                ready: z.ZodBoolean;
                disabled: z.ZodBoolean;
            }, z.core.$strip>>;
            saved: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                agent: z.ZodString;
                model: z.ZodNullable<z.ZodString>;
                capability: z.ZodEnum<{
                    develop: "develop";
                    readOnly: "readOnly";
                }>;
            }, z.core.$strip>>;
            teams: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        readonly scope: 'agents:read';
    };
    readonly 'agents.models': {
        readonly params: z.ZodUnion<readonly [z.ZodObject<{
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
        }, z.core.$strip>, z.ZodObject<{
            profileId: z.ZodString;
        }, z.core.$strip>]>;
        readonly result: z.ZodObject<{
            models: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                label: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            default: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
        readonly scope: 'agents:read';
    };
    readonly 'usage.summary': {
        readonly params: z.ZodObject<{}, z.core.$strip>;
        readonly result: z.ZodObject<{
            agents: z.ZodArray<z.ZodObject<{
                agent: z.ZodString;
                status: z.ZodEnum<{
                    error: "error";
                    ok: "ok";
                    "signed-out": "signed-out";
                }>;
                plan: z.ZodNullable<z.ZodString>;
                windows: z.ZodArray<z.ZodObject<{
                    kind: z.ZodString;
                    model: z.ZodNullable<z.ZodString>;
                    usedPercent: z.ZodNumber;
                    windowMinutes: z.ZodNumber;
                    resetsAt: z.ZodNullable<z.ZodNumber>;
                    limited: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                updatedAt: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        readonly scope: 'usage:read';
    };
    readonly 'routines.run': {
        readonly params: z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            run: z.ZodObject<{
                id: z.ZodString;
                status: z.ZodString;
                conversationId: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'routines:run';
    };
    readonly 'model.ask': {
        readonly params: z.ZodObject<{
            prompt: z.ZodString;
            agent: z.ZodOptional<z.ZodEnum<{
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
            }>>;
            modelProvider: z.ZodOptional<z.ZodString>;
            maxTokens: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            text: z.ZodString;
            truncated: z.ZodBoolean;
            model: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
        readonly scope: 'model:quick';
    };
    readonly notify: {
        readonly params: z.ZodObject<{
            title: z.ZodString;
            body: z.ZodString;
            open: z.ZodOptional<z.ZodObject<{
                kind: z.ZodEnum<{
                    conversation: "conversation";
                    task: "task";
                }>;
                id: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            shown: z.ZodNumber;
        }, z.core.$strip>;
        readonly scope: 'notify';
    };
};
export declare const PLUGIN_NOTIFICATIONS_READ = "plugin-notifications";
export declare const PLUGIN_VIEWS_READ = "plugin-views";
export declare const PLUGIN_BADGES_READ = "plugin-badges";
export declare const PLUGIN_CHAT_CARDS_READ = "plugin-chat-cards";
export declare const PLUGIN_QUOTAS_READ = "plugin-quotas";
export declare const PLUGIN_CHECKINS_READ = "plugin-checkins";
export declare const PLUGIN_PAGE_EVENTS_READ = "plugin-page-events";
export declare const PluginNotification: z.ZodObject<{
    id: z.ZodString;
    plugin: z.ZodString;
    title: z.ZodString;
    body: z.ZodString;
    open: z.ZodNullable<z.ZodObject<{
        kind: z.ZodEnum<{
            conversation: "conversation";
            task: "task";
        }>;
        id: z.ZodString;
    }, z.core.$strip>>;
    at: z.ZodNumber;
}, z.core.$strip>;
export type PluginNotification = z.infer<typeof PluginNotification>;
