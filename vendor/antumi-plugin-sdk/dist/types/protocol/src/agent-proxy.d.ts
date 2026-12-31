import { z } from 'zod';
export declare const GLOBAL_PROXY_MODES: readonly ['none', 'system', 'manual'];
export declare const GlobalProxyMode: z.ZodEnum<{
    manual: "manual";
    none: "none";
    system: "system";
}>;
export type GlobalProxyMode = z.infer<typeof GlobalProxyMode>;
export declare const AGENT_PROXY_POLICIES: readonly ['followGlobal', 'useProxy', 'noProxy'];
export declare const AgentProxyPolicy: z.ZodEnum<{
    followGlobal: "followGlobal";
    noProxy: "noProxy";
    useProxy: "useProxy";
}>;
export type AgentProxyPolicy = z.infer<typeof AgentProxyPolicy>;
export declare const ProxyAddress: z.ZodString;
export declare const NoProxyValue: z.ZodString;
export declare const ManualProxyConfig: z.ZodObject<{
    url: z.ZodDefault<z.ZodString>;
    advanced: z.ZodDefault<z.ZodBoolean>;
    httpProxy: z.ZodDefault<z.ZodString>;
    httpsProxy: z.ZodDefault<z.ZodString>;
    allProxy: z.ZodDefault<z.ZodString>;
    noProxy: z.ZodDefault<z.ZodString>;
}, z.core.$strip>;
export type ManualProxyConfig = z.infer<typeof ManualProxyConfig>;
export declare const AgentProxySettings: z.ZodObject<{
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
}, z.core.$strip>;
export type AgentProxySettings = z.infer<typeof AgentProxySettings>;
export declare const DEFAULT_AGENT_PROXY_SETTINGS: AgentProxySettings;
export declare const SystemProxySource: z.ZodEnum<{
    "linux-gsettings": "linux-gsettings";
    "macos-scutil": "macos-scutil";
    none: "none";
    "windows-registry": "windows-registry";
}>;
export type SystemProxySource = z.infer<typeof SystemProxySource>;
export declare const DetectedProxySnapshot: z.ZodObject<{
    available: z.ZodBoolean;
    httpProxy: z.ZodNullable<z.ZodString>;
    httpsProxy: z.ZodNullable<z.ZodString>;
    allProxy: z.ZodNullable<z.ZodString>;
    noProxy: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type DetectedProxySnapshot = z.infer<typeof DetectedProxySnapshot>;
export declare const AgentProxyStatus: z.ZodObject<{
    os: z.ZodObject<{
        available: z.ZodBoolean;
        httpProxy: z.ZodNullable<z.ZodString>;
        httpsProxy: z.ZodNullable<z.ZodString>;
        allProxy: z.ZodNullable<z.ZodString>;
        noProxy: z.ZodArray<z.ZodString>;
        source: z.ZodEnum<{
            "linux-gsettings": "linux-gsettings";
            "macos-scutil": "macos-scutil";
            none: "none";
            "windows-registry": "windows-registry";
        }>;
    }, z.core.$strip>;
    env: z.ZodObject<{
        present: z.ZodBoolean;
        httpProxy: z.ZodNullable<z.ZodString>;
        httpsProxy: z.ZodNullable<z.ZodString>;
        allProxy: z.ZodNullable<z.ZodString>;
        noProxy: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
    globalReady: z.ZodBoolean;
    effectiveGlobal: z.ZodObject<{
        available: z.ZodBoolean;
        httpProxy: z.ZodNullable<z.ZodString>;
        httpsProxy: z.ZodNullable<z.ZodString>;
        allProxy: z.ZodNullable<z.ZodString>;
        noProxy: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    checkedAt: z.ZodNumber;
}, z.core.$strip>;
export type AgentProxyStatus = z.infer<typeof AgentProxyStatus>;
export declare const AgentProxyTestErrorCode: z.ZodEnum<{
    "auth-required": "auth-required";
    "connection-refused": "connection-refused";
    "dns-error": "dns-error";
    "invalid-proxy-url": "invalid-proxy-url";
    "network-error": "network-error";
    "no-proxy-configured": "no-proxy-configured";
    timeout: "timeout";
    "tls-error": "tls-error";
    "unsupported-protocol": "unsupported-protocol";
}>;
export type AgentProxyTestErrorCode = z.infer<typeof AgentProxyTestErrorCode>;
export declare const AgentProxyTestResult: z.ZodObject<{
    ok: z.ZodBoolean;
    proxyUsed: z.ZodNullable<z.ZodString>;
    targetUrl: z.ZodString;
    statusCode: z.ZodNullable<z.ZodNumber>;
    latencyMs: z.ZodNumber;
    errorCode: z.ZodNullable<z.ZodEnum<{
        "auth-required": "auth-required";
        "connection-refused": "connection-refused";
        "dns-error": "dns-error";
        "invalid-proxy-url": "invalid-proxy-url";
        "network-error": "network-error";
        "no-proxy-configured": "no-proxy-configured";
        timeout: "timeout";
        "tls-error": "tls-error";
        "unsupported-protocol": "unsupported-protocol";
    }>>;
    message: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type AgentProxyTestResult = z.infer<typeof AgentProxyTestResult>;
export declare const SUPPORTED_PROXY_PROTOCOLS: readonly ['http:', 'https:', 'socks5:', 'socks5h:', 'socks:'];
export declare function normalizeProxyUrl(raw: string): {
    ok: true;
    url: string | null;
} | {
    ok: false;
    error: 'invalid-proxy-url' | 'unsupported-protocol';
};
export declare function validateAgentProxySettings(settings: Pick<AgentProxySettings, 'mode' | 'manual'>): {
    ok: true;
} | {
    ok: false;
    field: 'url' | 'httpProxy' | 'httpsProxy' | 'allProxy' | 'noProxy';
    error: 'invalid-proxy-url' | 'unsupported-protocol';
};
export declare function sanitizeProxyErrorMessage(text: string): string;
export declare function redactProxyUrl(raw: string | null | undefined): string | null;
export declare const LOOPBACK_NO_PROXY: readonly ['localhost', '127.0.0.1', '::1'];
export declare function parseNoProxyEntries(raw: string): string[];
export declare function formatCliNoProxy(entries: readonly string[]): string;
export declare function hasEffectiveManualProxy(manual: ManualProxyConfig): boolean;
