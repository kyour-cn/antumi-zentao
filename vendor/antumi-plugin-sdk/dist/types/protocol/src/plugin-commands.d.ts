import { z } from 'zod';
export declare const PluginCommandId: z.ZodString;
export declare const PluginCommand: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    icon: z.ZodOptional<z.ZodObject<{
        path: z.ZodString;
        fill: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    draft: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strip>;
export type PluginCommand = z.infer<typeof PluginCommand>;
export declare const PLUGIN_MENU_PLACES: readonly ['task', 'conversation', 'message', 'file', 'titlebar', 'composer', 'composerHeader', 'composerActions'];
export declare const PluginMenus: z.ZodObject<{
    task: z.ZodOptional<z.ZodArray<z.ZodString>>;
    conversation: z.ZodOptional<z.ZodArray<z.ZodString>>;
    message: z.ZodOptional<z.ZodArray<z.ZodString>>;
    file: z.ZodOptional<z.ZodArray<z.ZodString>>;
    titlebar: z.ZodOptional<z.ZodArray<z.ZodString>>;
    composer: z.ZodOptional<z.ZodArray<z.ZodString>>;
    composerHeader: z.ZodOptional<z.ZodArray<z.ZodString>>;
    composerActions: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type PluginMenus = z.infer<typeof PluginMenus>;
export declare const PLUGIN_DRAFT_ANSWER_MAX = 8000;
export declare const PluginCommandResult: z.ZodObject<{
    notice: z.ZodOptional<z.ZodString>;
    open: z.ZodOptional<z.ZodString>;
    refresh: z.ZodOptional<z.ZodBoolean>;
    draft: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type PluginCommandResult = z.infer<typeof PluginCommandResult>;
export declare const PLUGIN_COMMAND_TEXT_MAX = 4000;
export declare const PluginCommandTarget: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"task">;
    id: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"conversation">;
    id: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"message">;
    id: z.ZodString;
    conversationId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"file">;
    path: z.ZodString;
}, z.core.$strip>], "kind">;
export type PluginCommandTarget = z.infer<typeof PluginCommandTarget>;
export declare const PLUGIN_DRAFT_TEXT_MAX = 4000;
export declare const MAX_PLUGIN_DRAFT_QUOTES = 10;
export declare const PLUGIN_DRAFT_QUOTE_MAX = 2000;
export declare const PLUGIN_DRAFT_NOTE_MAX = 500;
export declare const PluginDraft: z.ZodObject<{
    text: z.ZodString;
    quotes: z.ZodOptional<z.ZodArray<z.ZodObject<{
        text: z.ZodString;
        note: z.ZodString;
    }, z.core.$strip>>>;
    agents: z.ZodArray<z.ZodObject<{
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
        modelProvider: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginDraft = z.infer<typeof PluginDraft>;
export declare const MAX_PLUGIN_COMMAND_PARAMS = 32;
export declare const MAX_PLUGIN_COMMAND_ARGS_BYTES: number;
export declare const PluginCommandParams: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
export declare const PluginCommandArgs: z.ZodObject<{
    target: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"task">;
        id: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"conversation">;
        id: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"message">;
        id: z.ZodString;
        conversationId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"file">;
        path: z.ZodString;
    }, z.core.$strip>], "kind">>;
    text: z.ZodOptional<z.ZodString>;
    view: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        values: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>>;
    }, z.core.$strip>>;
    params: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodJSONSchema>>;
    draft: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        quotes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            text: z.ZodString;
            note: z.ZodString;
        }, z.core.$strip>>>;
        agents: z.ZodArray<z.ZodObject<{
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
            modelProvider: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginCommandArgs = z.infer<typeof PluginCommandArgs>;
