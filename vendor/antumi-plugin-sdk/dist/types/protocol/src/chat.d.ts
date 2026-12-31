import { z } from 'zod';
import { PluginViewShown } from './plugin-views.js';
export declare const ChatTurnActivity: z.ZodEnum<{
    awaiting: "awaiting";
    idle: "idle";
    running: "running";
}>;
export type ChatTurnActivity = z.infer<typeof ChatTurnActivity>;
export declare const BACKGROUND_ASSISTANT_PREFIX = "background:assistant:";
export declare const COMMON_PERMISSION_MODES: readonly ['ask', 'acceptEdits', 'plan', 'auto', 'readOnly', 'bypass'];
export declare const CHAT_PERMISSION_MODES: readonly ["ask", "acceptEdits", "plan", "auto", "readOnly", "bypass", "dontAsk", "fullAccess", "workspace-write", "read-only", "danger-full-access"];
export declare const ChatPermissionMode: z.ZodEnum<{
    acceptEdits: "acceptEdits";
    ask: "ask";
    auto: "auto";
    bypass: "bypass";
    "danger-full-access": "danger-full-access";
    dontAsk: "dontAsk";
    fullAccess: "fullAccess";
    plan: "plan";
    "read-only": "read-only";
    readOnly: "readOnly";
    "workspace-write": "workspace-write";
}>;
export type ChatPermissionMode = z.infer<typeof ChatPermissionMode>;
export declare const UNATTENDED_MODES: readonly ['acceptEdits', 'bypass'];
export declare const UnattendedMode: z.ZodEnum<{
    acceptEdits: "acceptEdits";
    bypass: "bypass";
}>;
export type UnattendedMode = z.infer<typeof UnattendedMode>;
export declare const TitleNaming: z.ZodEnum<{
    first: "first";
    latest: "latest";
    off: "off";
}>;
export type TitleNaming = z.infer<typeof TitleNaming>;
export declare const AgentDefaultModel: z.ZodObject<{
    model: z.ZodString;
    effort: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type AgentDefaultModel = z.infer<typeof AgentDefaultModel>;
export declare const AgentDefaultModels: z.ZodPipe<z.ZodPipe<z.ZodRecord<z.ZodString, z.ZodUnknown>, z.ZodTransform<{
    [k: string]: unknown;
}, Record<string, unknown>>>, z.ZodRecord<z.ZodEnum<{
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
}> & z.core.$partial, z.ZodNullable<z.ZodObject<{
    model: z.ZodString;
    effort: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>>>;
export declare const DEFAULT_AGENT_CONCURRENCY = 6;
export declare const AgentConcurrency: z.ZodPipe<z.ZodPipe<z.ZodRecord<z.ZodString, z.ZodUnknown>, z.ZodTransform<{
    [k: string]: unknown;
}, Record<string, unknown>>>, z.ZodRecord<z.ZodEnum<{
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
}> & z.core.$partial, z.ZodNumber>>;
export declare const AGENT_START_TIMEOUT_MIN = 10;
export declare const AGENT_START_TIMEOUT_MAX = 3600;
export declare const AgentStartTimeoutSeconds: z.ZodNumber;
export declare const AgentStartTimeouts: z.ZodPipe<z.ZodPipe<z.ZodRecord<z.ZodString, z.ZodUnknown>, z.ZodTransform<{
    [k: string]: unknown;
}, Record<string, unknown>>>, z.ZodRecord<z.ZodEnum<{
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
}> & z.core.$partial, z.ZodNullable<z.ZodNumber>>>;
export declare const DisabledAgents: z.ZodPipe<z.ZodArray<z.ZodString>, z.ZodTransform<("antigravity" | "claude" | "codearts" | "codebuddy" | "codex" | "cursor" | "doubao" | "dsh" | "gemini" | "hermes" | "kimi" | "kiro" | "mcode" | "omp" | "openclaw" | "opencode" | "penguin" | "pi" | "qoder" | "qodercn" | "raccoon" | "trae" | "workbuddy" | "zcode")[], string[]>>;
export declare const CLAUDE_AUTO_COMPACT_MIN = 100000;
export declare const CLAUDE_AUTO_COMPACT_MAX = 10000000;
export declare const CODEX_CONTEXT_MIN = 50000;
export declare const CODEX_CONTEXT_MAX = 10000000;
export declare const ChatSettings: z.ZodObject<{
    agentProxy: z.ZodOptional<z.ZodObject<{
        mode: z.ZodDefault<z.ZodEnum<{
            manual: "manual";
            none: "none";
            system: "system";
        }>>;
        manual: z.ZodDefault<z.ZodObject<{
            url: z.ZodDefault<z.ZodString>;
            advanced: z.ZodDefault<z.ZodBoolean>;
            httpProxy: z.ZodDefault<z.ZodString>;
            httpsProxy: z.ZodDefault<z.ZodString>;
            allProxy: z.ZodDefault<z.ZodString>;
            noProxy: z.ZodDefault<z.ZodString>;
        }, z.core.$strip>>;
        agents: z.ZodDefault<z.ZodRecord<z.ZodEnum<{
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
        }> & z.core.$partial, z.ZodEnum<{
            followGlobal: "followGlobal";
            noProxy: "noProxy";
            useProxy: "useProxy";
        }>>>;
    }, z.core.$strip>>;
    promptSuggestions: z.ZodBoolean;
    productHelpEnabled: z.ZodOptional<z.ZodBoolean>;
    titleNaming: z.ZodOptional<z.ZodEnum<{
        first: "first";
        latest: "latest";
        off: "off";
    }>>;
    titleModels: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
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
    }> & z.core.$partial, z.ZodString>>;
    unattendedMode: z.ZodOptional<z.ZodEnum<{
        acceptEdits: "acceptEdits";
        bypass: "bypass";
    }>>;
    unattendedWidened: z.ZodOptional<z.ZodBoolean>;
    defaultPermissionMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        acceptEdits: "acceptEdits";
        ask: "ask";
        auto: "auto";
        bypass: "bypass";
        plan: "plan";
        readOnly: "readOnly";
    }>>>;
    agentBackends: z.ZodOptional<z.ZodRecord<z.ZodEnum<{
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
    }> & z.core.$partial, z.ZodString>>;
    agentDefaultModels: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodRecord<z.ZodString, z.ZodUnknown>, z.ZodTransform<{
        [k: string]: unknown;
    }, Record<string, unknown>>>, z.ZodRecord<z.ZodEnum<{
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
    }> & z.core.$partial, z.ZodNullable<z.ZodObject<{
        model: z.ZodString;
        effort: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>>>;
    maxConcurrentAgents: z.ZodOptional<z.ZodNumber>;
    agentConcurrency: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodRecord<z.ZodString, z.ZodUnknown>, z.ZodTransform<{
        [k: string]: unknown;
    }, Record<string, unknown>>>, z.ZodRecord<z.ZodEnum<{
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
    }> & z.core.$partial, z.ZodNumber>>>;
    agentStartTimeoutSeconds: z.ZodOptional<z.ZodPipe<z.ZodPipe<z.ZodRecord<z.ZodString, z.ZodUnknown>, z.ZodTransform<{
        [k: string]: unknown;
    }, Record<string, unknown>>>, z.ZodRecord<z.ZodEnum<{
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
    }> & z.core.$partial, z.ZodNullable<z.ZodNumber>>>>;
    wireLog: z.ZodOptional<z.ZodBoolean>;
    claudeAutoCompactWindow: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    codexContextWindow: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    codexAutoCompactLimit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    userBrowser: z.ZodOptional<z.ZodBoolean>;
    readHistory: z.ZodOptional<z.ZodBoolean>;
    isolatedHistory: z.ZodOptional<z.ZodBoolean>;
    isolatedHistoryByAgent: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodBoolean>>;
    promptSuggestionsByAgent: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodBoolean>>;
    userTodos: z.ZodOptional<z.ZodBoolean>;
    antumiTools: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodBoolean>>;
    knowledgeBase: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        path: z.ZodString;
        write: z.ZodBoolean;
        kind: z.ZodOptional<z.ZodEnum<{
            markdown: "markdown";
            obsidian: "obsidian";
        }>>;
    }, z.core.$strip>>>;
    autoArchiveDays: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    worktreeCleanDays: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    worktreeRoot: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    projectWorktreeRoots: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    resetAnnouncements: z.ZodOptional<z.ZodBoolean>;
    raccoonLoginPoints: z.ZodOptional<z.ZodBoolean>;
    disabledAgents: z.ZodOptional<z.ZodArray<z.ZodEnum<{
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
    }>>>;
    quotaReads: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodEnum<{
        auto: "auto";
        hourly: "hourly";
        manual: "manual";
    }>>>;
    allowAgentFast: z.ZodOptional<z.ZodBoolean>;
    pullRequestAutoAccept: z.ZodOptional<z.ZodBoolean>;
    projectColors: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodEnum<{
        blue: "blue";
        green: "green";
        orange: "orange";
        pink: "pink";
        purple: "purple";
        red: "red";
        teal: "teal";
        yellow: "yellow";
    }>>>;
    codingRulesEnabled: z.ZodOptional<z.ZodBoolean>;
    pluginDeveloperMode: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type ChatSettings = z.infer<typeof ChatSettings>;
export declare const AUTO_ARCHIVE_DAYS: readonly [7, 14, 30, 60, 90];
export declare const DEFAULT_AUTO_ARCHIVE_DAYS = 30;
export declare const WORKTREE_CLEAN_DAYS: readonly [1, 7, 14, 30];
export declare const DEFAULT_WORKTREE_CLEAN_DAYS = 7;
export declare const ChatToolStatus: z.ZodEnum<{
    denied: "denied";
    done: "done";
    failed: "failed";
    interrupted: "interrupted";
    running: "running";
}>;
export type ChatToolStatus = z.infer<typeof ChatToolStatus>;
export declare const ChatTurnState: z.ZodEnum<{
    completed: "completed";
    failed: "failed";
    interrupted: "interrupted";
}>;
export type ChatTurnState = z.infer<typeof ChatTurnState>;
export declare const ChatDecision: z.ZodEnum<{
    allow: "allow";
    allowForSession: "allowForSession";
    deny: "deny";
}>;
export type ChatDecision = z.infer<typeof ChatDecision>;
export declare const ApprovalScope: z.ZodEnum<{
    agent: "agent";
    local: "local";
    project: "project";
    run: "run";
    user: "user";
}>;
export type ApprovalScope = z.infer<typeof ApprovalScope>;
export declare const ApprovalGrant: z.ZodObject<{
    kind: z.ZodCatch<z.ZodEnum<{
        command: "command";
        directories: "directories";
        files: "files";
        host: "host";
        mode: "mode";
        other: "other";
        prefix: "prefix";
        rules: "rules";
    }>>;
    values: z.ZodArray<z.ZodString>;
    scope: z.ZodCatch<z.ZodEnum<{
        agent: "agent";
        local: "local";
        project: "project";
        run: "run";
        user: "user";
    }>>;
    behavior: z.ZodCatch<z.ZodEnum<{
        allow: "allow";
        ask: "ask";
        deny: "deny";
    }>>;
}, z.core.$strip>;
export type ApprovalGrant = z.infer<typeof ApprovalGrant>;
export declare const ApprovalChoice: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodOptional<z.ZodString>;
    decision: z.ZodCatch<z.ZodEnum<{
        allow: "allow";
        allowForSession: "allowForSession";
        deny: "deny";
    }>>;
    grants: z.ZodArray<z.ZodObject<{
        kind: z.ZodCatch<z.ZodEnum<{
            command: "command";
            directories: "directories";
            files: "files";
            host: "host";
            mode: "mode";
            other: "other";
            prefix: "prefix";
            rules: "rules";
        }>>;
        values: z.ZodArray<z.ZodString>;
        scope: z.ZodCatch<z.ZodEnum<{
            agent: "agent";
            local: "local";
            project: "project";
            run: "run";
            user: "user";
        }>>;
        behavior: z.ZodCatch<z.ZodEnum<{
            allow: "allow";
            ask: "ask";
            deny: "deny";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ApprovalChoice = z.infer<typeof ApprovalChoice>;
export declare const TaskLaunchOptions: z.ZodObject<{
    permissionMode: z.ZodOptional<z.ZodEnum<{
        acceptEdits: "acceptEdits";
        ask: "ask";
        auto: "auto";
        bypass: "bypass";
        "danger-full-access": "danger-full-access";
        dontAsk: "dontAsk";
        fullAccess: "fullAccess";
        plan: "plan";
        "read-only": "read-only";
        readOnly: "readOnly";
        "workspace-write": "workspace-write";
    }>>;
    model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    effort: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    modelProvider: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export type TaskLaunchOptions = z.infer<typeof TaskLaunchOptions>;
export declare const CHAT_OPTIONS: readonly ['permissionMode', 'model', 'effort', 'serviceTier'];
export declare const ChatOption: z.ZodEnum<{
    effort: "effort";
    model: "model";
    permissionMode: "permissionMode";
    serviceTier: "serviceTier";
}>;
export type ChatOption = z.infer<typeof ChatOption>;
export declare const ChatTodo: z.ZodObject<{
    content: z.ZodString;
    status: z.ZodCatch<z.ZodEnum<{
        completed: "completed";
        in_progress: "in_progress";
        pending: "pending";
    }>>;
    activeForm: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type ChatTodo = z.infer<typeof ChatTodo>;
export declare const ChatServiceTierId: z.ZodString;
export declare const ChatServiceTier: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    description: z.ZodString;
}, z.core.$strip>;
export declare const ChatModel: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodNullable<z.ZodString>;
    efforts: z.ZodArray<z.ZodString>;
    isDefault: z.ZodBoolean;
    serviceTiers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        description: z.ZodString;
    }, z.core.$strip>>>;
    contextWindow: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    costRate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    autoMode: z.ZodOptional<z.ZodBoolean>;
    unlisted: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type ChatModel = z.infer<typeof ChatModel>;
export declare function offersServiceTier(model: Pick<ChatModel, 'serviceTiers'> | undefined, tier: string): boolean;
export declare function keptServiceTier(model: Pick<ChatModel, 'serviceTiers'> | undefined, tier: string | undefined): string | undefined;
export declare const ChatCommand: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
    argumentHint: z.ZodNullable<z.ZodString>;
    argumentMode: z.ZodOptional<z.ZodEnum<{
        any: "any";
        none: "none";
        single: "single";
    }>>;
    kind: z.ZodOptional<z.ZodEnum<{
        command: "command";
        skill: "skill";
    }>>;
    inline: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type ChatCommand = z.infer<typeof ChatCommand>;
export declare const ChatCatalogSource: z.ZodEnum<{
    cache: "cache";
    probe: "probe";
    provider: "provider";
    stage: "stage";
}>;
export type ChatCatalogSource = z.infer<typeof ChatCatalogSource>;
export declare const CHAT_CATALOG_FRESH_MS: number;
export declare const ChatCatalog: z.ZodObject<{
    models: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        efforts: z.ZodArray<z.ZodString>;
        isDefault: z.ZodBoolean;
        serviceTiers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            description: z.ZodString;
        }, z.core.$strip>>>;
        contextWindow: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        costRate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        autoMode: z.ZodOptional<z.ZodBoolean>;
        unlisted: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    source: z.ZodOptional<z.ZodEnum<{
        cache: "cache";
        probe: "probe";
        provider: "provider";
        stage: "stage";
    }>>;
    complete: z.ZodOptional<z.ZodBoolean>;
    observedAt: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type ChatCatalog = z.infer<typeof ChatCatalog>;
export declare function isAuthoritativeCatalog(catalog: ChatCatalog | null | undefined, now?: number): boolean;
export declare const ChatContextUse: z.ZodObject<{
    used: z.ZodNumber;
    window: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>;
export type ChatContextUse = z.infer<typeof ChatContextUse>;
export declare const ChatDiff: z.ZodObject<{
    path: z.ZodString;
    change: z.ZodCatch<z.ZodEnum<{
        add: "add";
        delete: "delete";
        update: "update";
    }>>;
    patch: z.ZodString;
}, z.core.$strip>;
export type ChatDiff = z.infer<typeof ChatDiff>;
export declare const ChatQuestion: z.ZodObject<{
    id: z.ZodString;
    header: z.ZodString;
    question: z.ZodString;
    options: z.ZodArray<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        label: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    multiSelect: z.ZodBoolean;
    freeTextField: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodString]>>;
}, z.core.$strip>;
export type ChatQuestion = z.infer<typeof ChatQuestion>;
export declare const ChatImage: z.ZodObject<{
    id: z.ZodString;
    width: z.ZodNumber;
    height: z.ZodNumber;
}, z.core.$strip>;
export type ChatImage = z.infer<typeof ChatImage>;
export declare const ChatQueued: z.ZodObject<{
    ref: z.ZodString;
    text: z.ZodString;
    held: z.ZodBoolean;
    images: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, z.core.$strip>>>;
    references: z.ZodOptional<z.ZodArray<z.ZodObject<{
        start: z.ZodNumber;
        end: z.ZodNumber;
        target: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"file">;
            path: z.ZodString;
            relative: z.ZodNullable<z.ZodString>;
            pasted: z.ZodOptional<z.ZodObject<{
                lines: z.ZodNumber;
                origin: z.ZodCatch<z.ZodOptional<z.ZodObject<{
                    plugin: z.ZodString;
                    title: z.ZodString;
                    source: z.ZodOptional<z.ZodString>;
                    item: z.ZodOptional<z.ZodString>;
                    url: z.ZodOptional<z.ZodString>;
                    context: z.ZodOptional<z.ZodLiteral<true>>;
                    memory: z.ZodOptional<z.ZodLiteral<true>>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
            uploaded: z.ZodOptional<z.ZodObject<{
                name: z.ZodString;
                size: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"directory">;
            path: z.ZodString;
            relative: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"project">;
            path: z.ZodString;
            relative: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"conversation">;
            id: z.ZodString;
            title: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"agent">;
            id: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"squad">;
            id: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>], "kind">;
    }, z.core.$strip>>>;
    deliveryAttempt: z.ZodOptional<z.ZodString>;
    literalSlashPrompt: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type ChatQueued = z.infer<typeof ChatQueued>;
export declare const USAGE_LIMIT_STATUSES: readonly ['waiting', 'retrying', 'continued', 'cancelled'];
export type UsageLimitStatus = (typeof USAGE_LIMIT_STATUSES)[number];
export declare const ChatModelSettings: z.ZodObject<{
    model: z.ZodNullable<z.ZodString>;
    effort: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export declare const ChatModelRequest: z.ZodObject<{
    startedAt: z.ZodNullable<z.ZodNumber>;
    firstTextAt: z.ZodNullable<z.ZodNumber>;
    streamEndedAt: z.ZodNullable<z.ZodNumber>;
    generationMs: z.ZodCatch<z.ZodOptional<z.ZodNumber>>;
    outputTokens: z.ZodNullable<z.ZodNumber>;
    reportedOutputTokens: z.ZodCatch<z.ZodOptional<z.ZodNumber>>;
    tpsUnavailable: z.ZodCatch<z.ZodOptional<z.ZodEnum<{
        "mixed-with-tools": "mixed-with-tools";
        "no-stream-duration": "no-stream-duration";
        "no-text-stream": "no-text-stream";
        "no-text-tokens": "no-text-tokens";
        "tool-only": "tool-only";
    }>>>;
}, z.core.$strip>;
export type ChatModelRequest = z.infer<typeof ChatModelRequest>;
export declare const ChatItem: z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"user">;
    text: z.ZodString;
    images: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, z.core.$strip>>>;
    steer: z.ZodOptional<z.ZodBoolean>;
    references: z.ZodOptional<z.ZodArray<z.ZodObject<{
        start: z.ZodNumber;
        end: z.ZodNumber;
        target: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"file">;
            path: z.ZodString;
            relative: z.ZodNullable<z.ZodString>;
            pasted: z.ZodOptional<z.ZodObject<{
                lines: z.ZodNumber;
                origin: z.ZodCatch<z.ZodOptional<z.ZodObject<{
                    plugin: z.ZodString;
                    title: z.ZodString;
                    source: z.ZodOptional<z.ZodString>;
                    item: z.ZodOptional<z.ZodString>;
                    url: z.ZodOptional<z.ZodString>;
                    context: z.ZodOptional<z.ZodLiteral<true>>;
                    memory: z.ZodOptional<z.ZodLiteral<true>>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>;
            uploaded: z.ZodOptional<z.ZodObject<{
                name: z.ZodString;
                size: z.ZodNumber;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"directory">;
            path: z.ZodString;
            relative: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"project">;
            path: z.ZodString;
            relative: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"conversation">;
            id: z.ZodString;
            title: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"agent">;
            id: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"squad">;
            id: z.ZodString;
            name: z.ZodString;
        }, z.core.$strip>], "kind">;
    }, z.core.$strip>>>;
    delivery: z.ZodOptional<z.ZodEnum<{
        submitted: "submitted";
        undelivered: "undelivered";
    }>>;
    plugin: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"assistant">;
    text: z.ZodString;
    streaming: z.ZodBoolean;
    quiet: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"reasoning">;
    text: z.ZodString;
    streaming: z.ZodBoolean;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"tool">;
    name: z.ZodString;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    input: z.ZodNullable<z.ZodString>;
    status: z.ZodCatch<z.ZodEnum<{
        denied: "denied";
        done: "done";
        failed: "failed";
        interrupted: "interrupted";
        running: "running";
    }>>;
    execution: z.ZodOptional<z.ZodObject<{
        status: z.ZodEnum<{
            completed: "completed";
            failed: "failed";
        }>;
        exitCode: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
    output: z.ZodNullable<z.ZodString>;
    background: z.ZodOptional<z.ZodBoolean>;
    backgroundLimitMs: z.ZodCatch<z.ZodOptional<z.ZodNumber>>;
    stoppable: z.ZodOptional<z.ZodBoolean>;
    stopReason: z.ZodCatch<z.ZodOptional<z.ZodEnum<{
        timeLimit: "timeLimit";
        user: "user";
    }>>>;
    diffs: z.ZodDefault<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        change: z.ZodCatch<z.ZodEnum<{
            add: "add";
            delete: "delete";
            update: "update";
        }>>;
        patch: z.ZodString;
    }, z.core.$strip>>>;
    model: z.ZodOptional<z.ZodString>;
    metrics: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        tools: z.ZodNumber;
        tokens: z.ZodNumber;
        durationMs: z.ZodNumber;
    }, z.core.$strip>>>;
    images: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        width: z.ZodNumber;
        height: z.ZodNumber;
    }, z.core.$strip>>>;
    display: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        name: z.ZodString;
        server: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"approval">;
    requestId: z.ZodString;
    tool: z.ZodString;
    title: z.ZodString;
    detail: z.ZodNullable<z.ZodString>;
    toolItemId: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    decisions: z.ZodArray<z.ZodCatch<z.ZodEnum<{
        allow: "allow";
        allowForSession: "allowForSession";
        deny: "deny";
    }>>>;
    choices: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodOptional<z.ZodString>;
        decision: z.ZodCatch<z.ZodEnum<{
            allow: "allow";
            allowForSession: "allowForSession";
            deny: "deny";
        }>>;
        grants: z.ZodArray<z.ZodObject<{
            kind: z.ZodCatch<z.ZodEnum<{
                command: "command";
                directories: "directories";
                files: "files";
                host: "host";
                mode: "mode";
                other: "other";
                prefix: "prefix";
                rules: "rules";
            }>>;
            values: z.ZodArray<z.ZodString>;
            scope: z.ZodCatch<z.ZodEnum<{
                agent: "agent";
                local: "local";
                project: "project";
                run: "run";
                user: "user";
            }>>;
            behavior: z.ZodCatch<z.ZodEnum<{
                allow: "allow";
                ask: "ask";
                deny: "deny";
            }>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    reason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resolution: z.ZodNullable<z.ZodCatch<z.ZodEnum<{
        allowed: "allowed";
        allowedForSession: "allowedForSession";
        cancelled: "cancelled";
        denied: "denied";
    }>>>;
    chosen: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    mode: z.ZodOptional<z.ZodCatch<z.ZodNullable<z.ZodEnum<{
        acceptEdits: "acceptEdits";
        ask: "ask";
        auto: "auto";
        bypass: "bypass";
        "danger-full-access": "danger-full-access";
        dontAsk: "dontAsk";
        fullAccess: "fullAccess";
        plan: "plan";
        "read-only": "read-only";
        readOnly: "readOnly";
        "workspace-write": "workspace-write";
    }>>>>;
    runModes: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        acceptEdits: "acceptEdits";
        ask: "ask";
        auto: "auto";
        bypass: "bypass";
        "danger-full-access": "danger-full-access";
        dontAsk: "dontAsk";
        fullAccess: "fullAccess";
        plan: "plan";
        "read-only": "read-only";
        readOnly: "readOnly";
        "workspace-write": "workspace-write";
    }>>>;
    refusedBy: z.ZodCatch<z.ZodOptional<z.ZodObject<{
        plugin: z.ZodString;
        name: z.ZodString;
        text: z.ZodString;
    }, z.core.$strip>>>;
    notes: z.ZodCatch<z.ZodOptional<z.ZodArray<z.ZodObject<{
        plugin: z.ZodString;
        name: z.ZodString;
        text: z.ZodString;
    }, z.core.$strip>>>>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"question">;
    requestId: z.ZodString;
    questions: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        header: z.ZodString;
        question: z.ZodString;
        options: z.ZodArray<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            label: z.ZodString;
            description: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        multiSelect: z.ZodBoolean;
        freeTextField: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodString]>>;
    }, z.core.$strip>>;
    answers: z.ZodNullable<z.ZodRecord<z.ZodString, z.ZodArray<z.ZodString>>>;
    resolution: z.ZodNullable<z.ZodCatch<z.ZodEnum<{
        answered: "answered";
        cancelled: "cancelled";
    }>>>;
    async: z.ZodOptional<z.ZodBoolean>;
    context: z.ZodOptional<z.ZodString>;
    closed: z.ZodCatch<z.ZodOptional<z.ZodEnum<{
        closed: "closed";
        dismissed: "dismissed";
        superseded: "superseded";
    }>>>;
    proposal: z.ZodOptional<z.ZodUnknown>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"turn">;
    state: z.ZodCatch<z.ZodEnum<{
        completed: "completed";
        failed: "failed";
        interrupted: "interrupted";
    }>>;
    modelSettings: z.ZodOptional<z.ZodObject<{
        model: z.ZodNullable<z.ZodString>;
        effort: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    failureReason: z.ZodCatch<z.ZodOptional<z.ZodEnum<{
        "credentials-invalid": "credentials-invalid";
        "model-unavailable": "model-unavailable";
    }>>>;
    error: z.ZodNullable<z.ZodString>;
    durationMs: z.ZodNullable<z.ZodNumber>;
    metering: z.ZodOptional<z.ZodObject<{
        models: z.ZodArray<z.ZodObject<{
            model: z.ZodNullable<z.ZodString>;
            input: z.ZodNumber;
            output: z.ZodNumber;
            cacheRead: z.ZodNullable<z.ZodNumber>;
            cacheWrite: z.ZodNullable<z.ZodNumber>;
            cacheWrite1h: z.ZodNullable<z.ZodNumber>;
            costUsd: z.ZodNullable<z.ZodNumber>;
            requestInputs: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        }, z.core.$strip>>;
        calls: z.ZodNullable<z.ZodNumber>;
        callsEstimated: z.ZodBoolean;
        reportedCostUsd: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
    smallModelCost: z.ZodOptional<z.ZodObject<{
        costUsd: z.ZodNullable<z.ZodNumber>;
        savedUsd: z.ZodNullable<z.ZodNumber>;
        modelDifferenceUsd: z.ZodNullable<z.ZodNumber>;
        contextSavedUsd: z.ZodNullable<z.ZodNumber>;
        baseline: z.ZodObject<{
            model: z.ZodNullable<z.ZodString>;
            context: z.ZodNullable<z.ZodNumber>;
            price: z.ZodNullable<z.ZodObject<{
                model: z.ZodString;
                updatedAt: z.ZodString;
                source: z.ZodString;
                validFrom: z.ZodString;
                validUntil: z.ZodOptional<z.ZodString>;
                rates: z.ZodObject<{
                    input: z.ZodNumber;
                    output: z.ZodNumber;
                    cacheRead: z.ZodNumber;
                    cacheWrite: z.ZodNumber;
                    cacheWrite1h: z.ZodNumber;
                }, z.core.$strip>;
                longContext: z.ZodOptional<z.ZodObject<{
                    above: z.ZodNumber;
                    rates: z.ZodObject<{
                        input: z.ZodNumber;
                        output: z.ZodNumber;
                        cacheRead: z.ZodNumber;
                        cacheWrite: z.ZodNumber;
                        cacheWrite1h: z.ZodNumber;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        calls: z.ZodNullable<z.ZodNumber>;
        callsEstimated: z.ZodBoolean;
        prices: z.ZodArray<z.ZodObject<{
            model: z.ZodString;
            updatedAt: z.ZodString;
            source: z.ZodString;
            validFrom: z.ZodString;
            validUntil: z.ZodOptional<z.ZodString>;
            rates: z.ZodObject<{
                input: z.ZodNumber;
                output: z.ZodNumber;
                cacheRead: z.ZodNumber;
                cacheWrite: z.ZodNumber;
                cacheWrite1h: z.ZodNumber;
            }, z.core.$strip>;
            longContext: z.ZodOptional<z.ZodObject<{
                above: z.ZodNumber;
                rates: z.ZodObject<{
                    input: z.ZodNumber;
                    output: z.ZodNumber;
                    cacheRead: z.ZodNumber;
                    cacheWrite: z.ZodNumber;
                    cacheWrite1h: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        completed: z.ZodBoolean;
    }, z.core.$strip>>;
    usage: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{
        input: z.ZodNumber;
        output: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        total: z.ZodNumber;
    }, z.core.$strip>]>>>;
    resumed: z.ZodOptional<z.ZodBoolean>;
    resumedBy: z.ZodCatch<z.ZodOptional<z.ZodEnum<{
        command: "command";
        subagent: "subagent";
    }>>>;
    providerRef: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    requests: z.ZodCatch<z.ZodOptional<z.ZodArray<z.ZodObject<{
        startedAt: z.ZodNullable<z.ZodNumber>;
        firstTextAt: z.ZodNullable<z.ZodNumber>;
        streamEndedAt: z.ZodNullable<z.ZodNumber>;
        generationMs: z.ZodCatch<z.ZodOptional<z.ZodNumber>>;
        outputTokens: z.ZodNullable<z.ZodNumber>;
        reportedOutputTokens: z.ZodCatch<z.ZodOptional<z.ZodNumber>>;
        tpsUnavailable: z.ZodCatch<z.ZodOptional<z.ZodEnum<{
            "mixed-with-tools": "mixed-with-tools";
            "no-stream-duration": "no-stream-duration";
            "no-text-stream": "no-text-stream";
            "no-text-tokens": "no-text-tokens";
            "tool-only": "tool-only";
        }>>>;
    }, z.core.$strip>>>>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"notice">;
    level: z.ZodCatch<z.ZodEnum<{
        error: "error";
        info: "info";
        warning: "warning";
    }>>;
    text: z.ZodString;
    action: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        kind: z.ZodLiteral<"retryTurn">;
        userItemId: z.ZodString;
        stop: z.ZodOptional<z.ZodBoolean>;
        sync: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    routineRun: z.ZodCatch<z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>>;
    pullRequest: z.ZodCatch<z.ZodOptional<z.ZodObject<{
        number: z.ZodNumber;
        host: z.ZodEnum<{
            cnb: "cnb";
            github: "github";
            gitlab: "gitlab";
        }>;
        url: z.ZodString;
        event: z.ZodEnum<{
            "checks-failed": "checks-failed";
            "checks-passed": "checks-passed";
            closed: "closed";
            comments: "comments";
            conflict: "conflict";
            merged: "merged";
            paused: "paused";
            "push-failed": "push-failed";
            pushed: "pushed";
        }>;
        count: z.ZodNumber;
        names: z.ZodArray<z.ZodString>;
        paused: z.ZodOptional<z.ZodEnum<{
            comments: "comments";
            fixes: "fixes";
            "others-pushed": "others-pushed";
            undelivered: "undelivered";
        }>>;
    }, z.core.$strip>>>;
    compaction: z.ZodCatch<z.ZodOptional<z.ZodObject<{
        before: z.ZodOptional<z.ZodNumber>;
        after: z.ZodOptional<z.ZodNumber>;
        estimated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"usageLimit">;
    message: z.ZodNullable<z.ZodString>;
    rateLimited: z.ZodOptional<z.ZodBoolean>;
    resetsAt: z.ZodNullable<z.ZodNumber>;
    autoContinue: z.ZodDefault<z.ZodBoolean>;
    status: z.ZodDefault<z.ZodCatch<z.ZodEnum<{
        cancelled: "cancelled";
        continued: "continued";
        retrying: "retrying";
        waiting: "waiting";
    }>>>;
    continueAt: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    continuedAt: z.ZodDefault<z.ZodNullable<z.ZodNumber>>;
    error: z.ZodDefault<z.ZodNullable<z.ZodString>>;
    runId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    switchedTo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    autoContinueStopped: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"todos">;
    todos: z.ZodArray<z.ZodObject<{
        content: z.ZodString;
        status: z.ZodCatch<z.ZodEnum<{
            completed: "completed";
            in_progress: "in_progress";
            pending: "pending";
        }>>;
        activeForm: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"pluginCard">;
    plugin: z.ZodString;
    view: z.ZodType<PluginViewShown, unknown, z.core.$ZodTypeInternals<PluginViewShown, unknown>>;
    fallback: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stageId: z.ZodString;
    revision: z.ZodNumber;
    at: z.ZodNumber;
    kind: z.ZodLiteral<"state">;
    permissionMode: z.ZodNullable<z.ZodString>;
    permissionModes: z.ZodArray<z.ZodString>;
    model: z.ZodNullable<z.ZodString>;
    billingModel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    models: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodNullable<z.ZodString>;
        efforts: z.ZodArray<z.ZodString>;
        isDefault: z.ZodBoolean;
        serviceTiers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            description: z.ZodString;
        }, z.core.$strip>>>;
        contextWindow: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        costRate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        autoMode: z.ZodOptional<z.ZodBoolean>;
        unlisted: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    effort: z.ZodNullable<z.ZodString>;
    serviceTier: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    context: z.ZodNullable<z.ZodObject<{
        used: z.ZodNumber;
        window: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>>;
    todos: z.ZodArray<z.ZodObject<{
        content: z.ZodString;
        status: z.ZodCatch<z.ZodEnum<{
            completed: "completed";
            in_progress: "in_progress";
            pending: "pending";
        }>>;
        activeForm: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    activity: z.ZodNullable<z.ZodString>;
    turnUsage: z.ZodDefault<z.ZodNullable<z.ZodObject<{
        input: z.ZodNumber;
        output: z.ZodNumber;
    }, z.core.$strip>>>;
    queued: z.ZodNullable<z.ZodObject<{
        text: z.ZodString;
        held: z.ZodBoolean;
        images: z.ZodDefault<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, z.core.$strip>>>;
        references: z.ZodOptional<z.ZodArray<z.ZodObject<{
            start: z.ZodNumber;
            end: z.ZodNumber;
            target: z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"file">;
                path: z.ZodString;
                relative: z.ZodNullable<z.ZodString>;
                pasted: z.ZodOptional<z.ZodObject<{
                    lines: z.ZodNumber;
                    origin: z.ZodCatch<z.ZodOptional<z.ZodObject<{
                        plugin: z.ZodString;
                        title: z.ZodString;
                        source: z.ZodOptional<z.ZodString>;
                        item: z.ZodOptional<z.ZodString>;
                        url: z.ZodOptional<z.ZodString>;
                        context: z.ZodOptional<z.ZodLiteral<true>>;
                        memory: z.ZodOptional<z.ZodLiteral<true>>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>;
                uploaded: z.ZodOptional<z.ZodObject<{
                    name: z.ZodString;
                    size: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"directory">;
                path: z.ZodString;
                relative: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"project">;
                path: z.ZodString;
                relative: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"conversation">;
                id: z.ZodString;
                title: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"agent">;
                id: z.ZodString;
                name: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"squad">;
                id: z.ZodString;
                name: z.ZodString;
            }, z.core.$strip>], "kind">;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    queue: z.ZodDefault<z.ZodArray<z.ZodObject<{
        ref: z.ZodString;
        text: z.ZodString;
        held: z.ZodBoolean;
        images: z.ZodDefault<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, z.core.$strip>>>;
        references: z.ZodOptional<z.ZodArray<z.ZodObject<{
            start: z.ZodNumber;
            end: z.ZodNumber;
            target: z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"file">;
                path: z.ZodString;
                relative: z.ZodNullable<z.ZodString>;
                pasted: z.ZodOptional<z.ZodObject<{
                    lines: z.ZodNumber;
                    origin: z.ZodCatch<z.ZodOptional<z.ZodObject<{
                        plugin: z.ZodString;
                        title: z.ZodString;
                        source: z.ZodOptional<z.ZodString>;
                        item: z.ZodOptional<z.ZodString>;
                        url: z.ZodOptional<z.ZodString>;
                        context: z.ZodOptional<z.ZodLiteral<true>>;
                        memory: z.ZodOptional<z.ZodLiteral<true>>;
                    }, z.core.$strip>>>;
                }, z.core.$strip>>;
                uploaded: z.ZodOptional<z.ZodObject<{
                    name: z.ZodString;
                    size: z.ZodNumber;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"directory">;
                path: z.ZodString;
                relative: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"project">;
                path: z.ZodString;
                relative: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"conversation">;
                id: z.ZodString;
                title: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"agent">;
                id: z.ZodString;
                name: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"squad">;
                id: z.ZodString;
                name: z.ZodString;
            }, z.core.$strip>], "kind">;
        }, z.core.$strip>>>;
        deliveryAttempt: z.ZodOptional<z.ZodString>;
        literalSlashPrompt: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    steerable: z.ZodDefault<z.ZodBoolean>;
    commands: z.ZodDefault<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        description: z.ZodString;
        argumentHint: z.ZodNullable<z.ZodString>;
        argumentMode: z.ZodOptional<z.ZodEnum<{
            any: "any";
            none: "none";
            single: "single";
        }>>;
        kind: z.ZodOptional<z.ZodEnum<{
            command: "command";
            skill: "skill";
        }>>;
        inline: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
}, z.core.$strip>], "kind">;
export type ChatItem = z.infer<typeof ChatItem>;
export declare function antumiToolName(name: string): string | null;
export declare const SHOW_PREVIEW_TOOL = "show_preview";
export declare const PREVIEW_IMAGE_EXTENSIONS: ReadonlySet<string>;
export declare const PREVIEW_EXTENSIONS: ReadonlySet<string>;
export declare function isPreviewImage(path: string): boolean;
export declare function isPreviewPage(path: string): boolean;
export declare const PREVIEW_LAYOUTS: readonly ['compare', 'tabs', 'grid'];
export type PreviewLayout = (typeof PREVIEW_LAYOUTS)[number];
export declare const PREVIEW_FILES_MAX = 24;
export declare const PREVIEW_COMPARE_MAX = 4;
export declare const PreviewInput: z.ZodObject<{
    path: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodString>;
    files: z.ZodOptional<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        title: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    layout: z.ZodOptional<z.ZodEnum<{
        compare: "compare";
        grid: "grid";
        tabs: "tabs";
    }>>;
}, z.core.$strip>;
export type PreviewFile = {
    path: string;
    title: string | null;
};
export type PreviewRequest = {
    title: string | null;
    files: PreviewFile[];
    layout: PreviewLayout | null;
};
export declare function previewRequest(input: string | null | undefined, fallback: string): PreviewRequest;
export declare function previewLayout(paths: readonly string[], asked: PreviewLayout | null): PreviewLayout;
export declare const HISTORY_TOOLS: readonly ['list', 'read'];
export type HistoryToolKind = (typeof HISTORY_TOOLS)[number];
export declare function historyToolName(kind: HistoryToolKind): string;
export declare function historyToolKind(name: string): HistoryToolKind | null;
export declare const CODEX_IMAGE_VIEW = "imageView";
export declare const CODEX_IMAGE_GENERATION = "imageGeneration";
export declare function toolImagePath(item: {
    name: string;
    title: string;
}): string | null;
export declare function isPreviewTool(name: string): boolean;
export declare const BROWSER_TOOL_KINDS: readonly ['navigate', 'snapshot', 'screenshot', 'click', 'type', 'press', 'hover', 'scroll', 'select', 'wait', 'tabs', 'console', 'upload', 'downloads'];
export type BrowserToolKind = (typeof BROWSER_TOOL_KINDS)[number];
export declare function browserToolName(kind: BrowserToolKind): string;
export declare function browserToolKind(name: string): BrowserToolKind | null;
export declare function isBrowserTool(name: string): boolean;
export declare function imageMarker(image: ChatImage): string;
export declare function takeImageMarkers(text: string): {
    text: string;
    images: ChatImage[];
};
export declare const CONTEXT_COMPACTED = "\u5BF9\u8BDD\u4E0A\u4E0B\u6587\u5DF2\u538B\u7F29";
export declare const PLAN_TOOLS: ReadonlySet<string>;
export declare function isPlanApproval(item: ChatItem): boolean;
export declare const BROWSER_HOST_TOOL = "browser_host";
export declare function isHostApproval(item: ChatItem): boolean;
export declare const BROWSER_UPLOAD_TOOL: string;
export declare function isUploadApproval(item: ChatItem): boolean;
export declare const ANTUMI_REQUEST_PREFIX = "antumi:";
export declare function isAntumiRequest(requestId: string): boolean;
export declare const ChatItemList: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<({
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "user";
    text: string;
    images: {
        id: string;
        width: number;
        height: number;
    }[];
    steer?: boolean | undefined;
    references?: {
        start: number;
        end: number;
        target: {
            kind: "file";
            path: string;
            relative: string | null;
            pasted?: {
                lines: number;
                origin?: {
                    plugin: string;
                    title: string;
                    source?: string | undefined;
                    item?: string | undefined;
                    url?: string | undefined;
                    context?: true | undefined;
                    memory?: true | undefined;
                } | undefined;
            } | undefined;
            uploaded?: {
                name: string;
                size: number;
            } | undefined;
        } | {
            kind: "directory";
            path: string;
            relative: string | null;
        } | {
            kind: "project";
            path: string;
            relative: string | null;
        } | {
            kind: "conversation";
            id: string;
            title: string;
        } | {
            kind: "agent";
            id: string;
            name: string;
        } | {
            kind: "squad";
            id: string;
            name: string;
        };
    }[] | undefined;
    delivery?: "submitted" | "undelivered" | undefined;
    plugin?: string | undefined;
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "assistant";
    text: string;
    streaming: boolean;
    quiet?: boolean | undefined;
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "reasoning";
    text: string;
    streaming: boolean;
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "tool";
    name: string;
    title: string;
    description?: string | null | undefined;
    input: string | null;
    status: "denied" | "done" | "failed" | "interrupted" | "running";
    execution?: {
        status: "completed" | "failed";
        exitCode: number | null;
    } | undefined;
    output: string | null;
    background?: boolean | undefined;
    backgroundLimitMs?: number | undefined;
    stoppable?: boolean | undefined;
    stopReason?: "timeLimit" | "user" | undefined;
    diffs: {
        path: string;
        change: "add" | "delete" | "update";
        patch: string;
    }[];
    model?: string | undefined;
    metrics?: {
        tools: number;
        tokens: number;
        durationMs: number;
    } | null | undefined;
    images?: {
        id: string;
        width: number;
        height: number;
    }[] | undefined;
    display?: {
        name: string;
        server: string | null;
    } | null | undefined;
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "approval";
    requestId: string;
    tool: string;
    title: string;
    detail: string | null;
    toolItemId: string | null;
    decisions: ("allow" | "allowForSession" | "deny")[];
    choices?: {
        id: string;
        label?: string | undefined;
        decision: "allow" | "allowForSession" | "deny";
        grants: {
            kind: "command" | "directories" | "files" | "host" | "mode" | "other" | "prefix" | "rules";
            values: string[];
            scope: "agent" | "local" | "project" | "run" | "user";
            behavior: "allow" | "ask" | "deny";
        }[];
    }[] | undefined;
    reason?: string | null | undefined;
    resolution: "allowed" | "allowedForSession" | "cancelled" | "denied" | null;
    chosen?: string | null | undefined;
    mode?: "acceptEdits" | "ask" | "auto" | "bypass" | "danger-full-access" | "dontAsk" | "fullAccess" | "plan" | "read-only" | "readOnly" | "workspace-write" | null | undefined;
    runModes?: ("acceptEdits" | "ask" | "auto" | "bypass" | "danger-full-access" | "dontAsk" | "fullAccess" | "plan" | "read-only" | "readOnly" | "workspace-write")[] | undefined;
    refusedBy?: {
        plugin: string;
        name: string;
        text: string;
    } | undefined;
    notes?: {
        plugin: string;
        name: string;
        text: string;
    }[] | undefined;
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "question";
    requestId: string;
    questions: {
        id: string;
        header: string;
        question: string;
        options: {
            id?: string | undefined;
            label: string;
            description: string | null;
        }[];
        multiSelect: boolean;
        freeTextField?: string | false | undefined;
    }[];
    answers: Record<string, string[]> | null;
    resolution: "answered" | "cancelled" | null;
    async?: boolean | undefined;
    context?: string | undefined;
    closed?: "closed" | "dismissed" | "superseded" | undefined;
    proposal?: unknown;
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "turn";
    state: "completed" | "failed" | "interrupted";
    modelSettings?: {
        model: string | null;
        effort: string | null;
    } | undefined;
    failureReason?: "credentials-invalid" | "model-unavailable" | undefined;
    error: string | null;
    durationMs: number | null;
    metering?: {
        models: {
            model: string | null;
            input: number;
            output: number;
            cacheRead: number | null;
            cacheWrite: number | null;
            cacheWrite1h: number | null;
            costUsd: number | null;
            requestInputs?: number[] | undefined;
        }[];
        calls: number | null;
        callsEstimated: boolean;
        reportedCostUsd: number | null;
    } | undefined;
    smallModelCost?: {
        costUsd: number | null;
        savedUsd: number | null;
        modelDifferenceUsd: number | null;
        contextSavedUsd: number | null;
        baseline: {
            model: string | null;
            context: number | null;
            price: {
                model: string;
                updatedAt: string;
                source: string;
                validFrom: string;
                validUntil?: string | undefined;
                rates: {
                    input: number;
                    output: number;
                    cacheRead: number;
                    cacheWrite: number;
                    cacheWrite1h: number;
                };
                longContext?: {
                    above: number;
                    rates: {
                        input: number;
                        output: number;
                        cacheRead: number;
                        cacheWrite: number;
                        cacheWrite1h: number;
                    };
                } | undefined;
            } | null;
        };
        calls: number | null;
        callsEstimated: boolean;
        prices: {
            model: string;
            updatedAt: string;
            source: string;
            validFrom: string;
            validUntil?: string | undefined;
            rates: {
                input: number;
                output: number;
                cacheRead: number;
                cacheWrite: number;
                cacheWrite1h: number;
            };
            longContext?: {
                above: number;
                rates: {
                    input: number;
                    output: number;
                    cacheRead: number;
                    cacheWrite: number;
                    cacheWrite1h: number;
                };
            } | undefined;
        }[];
        completed: boolean;
    } | undefined;
    usage?: {
        input: number;
        output: number;
    } | {
        total: number;
    } | null | undefined;
    resumed?: boolean | undefined;
    resumedBy?: "command" | "subagent" | undefined;
    providerRef?: string | null | undefined;
    requests?: {
        startedAt: number | null;
        firstTextAt: number | null;
        streamEndedAt: number | null;
        generationMs?: number | undefined;
        outputTokens: number | null;
        reportedOutputTokens?: number | undefined;
        tpsUnavailable?: "mixed-with-tools" | "no-stream-duration" | "no-text-stream" | "no-text-tokens" | "tool-only" | undefined;
    }[] | undefined;
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "notice";
    level: "error" | "info" | "warning";
    text: string;
    action?: {
        kind: "retryTurn";
        userItemId: string;
        stop?: boolean | undefined;
        sync?: boolean | undefined;
    } | null | undefined;
    routineRun?: {
        runId: string;
        title: string;
        at: number;
        outcome: "completed" | "failed" | "interrupted" | "not-started";
        result: string;
        error: string | null;
        conversationId: string | null;
    } | undefined;
    pullRequest?: {
        number: number;
        host: "cnb" | "github" | "gitlab";
        url: string;
        event: "checks-failed" | "checks-passed" | "closed" | "comments" | "conflict" | "merged" | "paused" | "push-failed" | "pushed";
        count: number;
        names: string[];
        paused?: "comments" | "fixes" | "others-pushed" | "undelivered" | undefined;
    } | undefined;
    compaction?: {
        before?: number | undefined;
        after?: number | undefined;
        estimated?: boolean | undefined;
    } | undefined;
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "usageLimit";
    message: string | null;
    rateLimited?: boolean | undefined;
    resetsAt: number | null;
    autoContinue: boolean;
    status: "cancelled" | "continued" | "retrying" | "waiting";
    continueAt: number | null;
    continuedAt: number | null;
    error: string | null;
    runId?: string | null | undefined;
    switchedTo?: string | null | undefined;
    autoContinueStopped?: boolean | undefined;
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "todos";
    todos: {
        content: string;
        status: "completed" | "in_progress" | "pending";
        activeForm: string | null;
    }[];
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "pluginCard";
    plugin: string;
    view: PluginViewShown;
    fallback: string;
} | {
    id: string;
    stageId: string;
    revision: number;
    at: number;
    kind: "state";
    permissionMode: string | null;
    permissionModes: string[];
    model: string | null;
    billingModel?: string | null | undefined;
    models: {
        id: string;
        label: string;
        description: string | null;
        efforts: string[];
        isDefault: boolean;
        serviceTiers?: {
            id: string;
            name: string;
            description: string;
        }[] | undefined;
        contextWindow?: number | null | undefined;
        costRate?: string | null | undefined;
        autoMode?: boolean | undefined;
        unlisted?: boolean | undefined;
    }[];
    effort: string | null;
    serviceTier?: string | null | undefined;
    context: {
        used: number;
        window: number | null;
    } | null;
    todos: {
        content: string;
        status: "completed" | "in_progress" | "pending";
        activeForm: string | null;
    }[];
    activity: string | null;
    turnUsage: {
        input: number;
        output: number;
    } | null;
    queued: {
        text: string;
        held: boolean;
        images: {
            id: string;
            width: number;
            height: number;
        }[];
        references?: {
            start: number;
            end: number;
            target: {
                kind: "file";
                path: string;
                relative: string | null;
                pasted?: {
                    lines: number;
                    origin?: {
                        plugin: string;
                        title: string;
                        source?: string | undefined;
                        item?: string | undefined;
                        url?: string | undefined;
                        context?: true | undefined;
                        memory?: true | undefined;
                    } | undefined;
                } | undefined;
                uploaded?: {
                    name: string;
                    size: number;
                } | undefined;
            } | {
                kind: "directory";
                path: string;
                relative: string | null;
            } | {
                kind: "project";
                path: string;
                relative: string | null;
            } | {
                kind: "conversation";
                id: string;
                title: string;
            } | {
                kind: "agent";
                id: string;
                name: string;
            } | {
                kind: "squad";
                id: string;
                name: string;
            };
        }[] | undefined;
    } | null;
    queue: {
        ref: string;
        text: string;
        held: boolean;
        images: {
            id: string;
            width: number;
            height: number;
        }[];
        references?: {
            start: number;
            end: number;
            target: {
                kind: "file";
                path: string;
                relative: string | null;
                pasted?: {
                    lines: number;
                    origin?: {
                        plugin: string;
                        title: string;
                        source?: string | undefined;
                        item?: string | undefined;
                        url?: string | undefined;
                        context?: true | undefined;
                        memory?: true | undefined;
                    } | undefined;
                } | undefined;
                uploaded?: {
                    name: string;
                    size: number;
                } | undefined;
            } | {
                kind: "directory";
                path: string;
                relative: string | null;
            } | {
                kind: "project";
                path: string;
                relative: string | null;
            } | {
                kind: "conversation";
                id: string;
                title: string;
            } | {
                kind: "agent";
                id: string;
                name: string;
            } | {
                kind: "squad";
                id: string;
                name: string;
            };
        }[] | undefined;
        deliveryAttempt?: string | undefined;
        literalSlashPrompt?: boolean | undefined;
    }[];
    steerable: boolean;
    commands: {
        name: string;
        description: string;
        argumentHint: string | null;
        argumentMode?: "any" | "none" | "single" | undefined;
        kind?: "command" | "skill" | undefined;
        inline?: boolean | undefined;
    }[];
})[], unknown[]>>;
