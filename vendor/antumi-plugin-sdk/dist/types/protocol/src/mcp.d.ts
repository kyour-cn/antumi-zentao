import { z } from 'zod';
export declare const RESERVED_MCP_SERVER_NAME = "antumi";
export declare const CHANNEL_MCP_SERVER_NAME = "antumiChannel";
export declare const McpServerName: z.ZodString;
export type McpServerName = z.infer<typeof McpServerName>;
export declare const McpEnvKey: z.ZodString;
export declare const McpHeaderName: z.ZodString;
export declare const McpTransport: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"stdio">;
    command: z.ZodString;
    args: z.ZodArray<z.ZodString>;
    cwd: z.ZodNullable<z.ZodString>;
    envKeys: z.ZodArray<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"http">;
    url: z.ZodString;
    headerKeys: z.ZodArray<z.ZodString>;
    clientId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>], "type">;
export type McpTransport = z.infer<typeof McpTransport>;
export declare const McpServer: z.ZodObject<{
    name: z.ZodString;
    enabled: z.ZodBoolean;
    agents: z.ZodArray<z.ZodEnum<{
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
    transport: z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"stdio">;
        command: z.ZodString;
        args: z.ZodArray<z.ZodString>;
        cwd: z.ZodNullable<z.ZodString>;
        envKeys: z.ZodArray<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"http">;
        url: z.ZodString;
        headerKeys: z.ZodArray<z.ZodString>;
        clientId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>], "type">;
    createdAt: z.ZodNumber;
    updatedAt: z.ZodNumber;
    pluginId: z.ZodOptional<z.ZodString>;
    signedIn: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type McpServer = z.infer<typeof McpServer>;
export declare const McpSecretInput: z.ZodObject<{
    key: z.ZodString;
    value: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type McpSecretInput = z.infer<typeof McpSecretInput>;
export declare const McpTransportInput: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"stdio">;
    command: z.ZodString;
    args: z.ZodArray<z.ZodString>;
    cwd: z.ZodNullable<z.ZodString>;
    env: z.ZodArray<z.ZodObject<{
        value: z.ZodNullable<z.ZodString>;
        key: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"http">;
    url: z.ZodString;
    headers: z.ZodArray<z.ZodObject<{
        value: z.ZodNullable<z.ZodString>;
        key: z.ZodString;
    }, z.core.$strip>>;
    clientId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>], "type">;
export type McpTransportInput = z.infer<typeof McpTransportInput>;
export declare const McpServerInput: z.ZodObject<{
    name: z.ZodString;
    previousName: z.ZodNullable<z.ZodString>;
    enabled: z.ZodBoolean;
    agents: z.ZodArray<z.ZodEnum<{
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
    transport: z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"stdio">;
        command: z.ZodString;
        args: z.ZodArray<z.ZodString>;
        cwd: z.ZodNullable<z.ZodString>;
        env: z.ZodArray<z.ZodObject<{
            value: z.ZodNullable<z.ZodString>;
            key: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"http">;
        url: z.ZodString;
        headers: z.ZodArray<z.ZodObject<{
            value: z.ZodNullable<z.ZodString>;
            key: z.ZodString;
        }, z.core.$strip>>;
        clientId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>], "type">;
}, z.core.$strip>;
export type McpServerInput = z.infer<typeof McpServerInput>;
export declare const MCP_PROBE_STAGES: readonly ['initialize', 'listTools'];
export declare const McpProbeStage: z.ZodEnum<{
    initialize: "initialize";
    listTools: "listTools";
}>;
export type McpProbeStage = z.infer<typeof McpProbeStage>;
export declare const McpProbeCause: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"unreachable">;
    url: z.ZodString;
    message: z.ZodString;
    cause: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"http">;
    status: z.ZodNumber;
    detail: z.ZodNullable<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"rpc">;
    message: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"closed">;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"launch">;
    command: z.ZodString;
    detail: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"exited">;
    code: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"timeout">;
    seconds: z.ZodNumber;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"noPluginTools">;
}, z.core.$strip>], "kind">;
export type McpProbeCause = z.infer<typeof McpProbeCause>;
export declare const McpProbeFailure: z.ZodObject<{
    stage: z.ZodNullable<z.ZodEnum<{
        initialize: "initialize";
        listTools: "listTools";
    }>>;
    cause: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"unreachable">;
        url: z.ZodString;
        message: z.ZodString;
        cause: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"http">;
        status: z.ZodNumber;
        detail: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"rpc">;
        message: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"closed">;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"launch">;
        command: z.ZodString;
        detail: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"exited">;
        code: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"timeout">;
        seconds: z.ZodNumber;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"noPluginTools">;
    }, z.core.$strip>], "kind">;
}, z.core.$strip>;
export type McpProbeFailure = z.infer<typeof McpProbeFailure>;
export declare const McpProbe: z.ZodObject<{
    ok: z.ZodBoolean;
    tools: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        description: z.ZodString;
    }, z.core.$strip>>;
    error: z.ZodNullable<z.ZodString>;
    stderr: z.ZodNullable<z.ZodString>;
    at: z.ZodNumber;
    signInRequired: z.ZodOptional<z.ZodBoolean>;
    failure: z.ZodCatch<z.ZodOptional<z.ZodObject<{
        stage: z.ZodNullable<z.ZodEnum<{
            initialize: "initialize";
            listTools: "listTools";
        }>>;
        cause: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"unreachable">;
            url: z.ZodString;
            message: z.ZodString;
            cause: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"http">;
            status: z.ZodNumber;
            detail: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"rpc">;
            message: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"closed">;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"launch">;
            command: z.ZodString;
            detail: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"exited">;
            code: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"timeout">;
            seconds: z.ZodNumber;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"noPluginTools">;
        }, z.core.$strip>], "kind">;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type McpProbe = z.infer<typeof McpProbe>;
export declare const McpImportSource: z.ZodEnum<{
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
export declare const McpImportCandidate: z.ZodObject<{
    source: z.ZodEnum<{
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
    name: z.ZodString;
    suggestedName: z.ZodNullable<z.ZodString>;
    transport: z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"stdio">;
        command: z.ZodString;
        args: z.ZodArray<z.ZodString>;
        cwd: z.ZodNullable<z.ZodString>;
        envKeys: z.ZodArray<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"http">;
        url: z.ZodString;
        headerKeys: z.ZodArray<z.ZodString>;
    }, z.core.$strip>], "type">;
    problem: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type McpImportCandidate = z.infer<typeof McpImportCandidate>;
export declare const McpImportItem: z.ZodObject<{
    source: z.ZodEnum<{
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
    name: z.ZodString;
    as: z.ZodString;
}, z.core.$strip>;
export type McpImportItem = z.infer<typeof McpImportItem>;
