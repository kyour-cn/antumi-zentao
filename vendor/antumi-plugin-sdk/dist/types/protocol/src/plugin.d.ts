import { z } from 'zod';
import { PluginView } from './plugin-views.js';
export declare const PLUGIN_PROTOCOL_VERSION = 1;
export declare const PluginId: z.ZodString;
export declare const PluginVersion: z.ZodString;
export declare const PluginSource: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    settings: z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        type: z.ZodEnum<{
            select: "select";
            text: "text";
            textarea: "textarea";
            url: "url";
        }>;
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        placeholder: z.ZodOptional<z.ZodString>;
        hint: z.ZodOptional<z.ZodString>;
        required: z.ZodBoolean;
        default: z.ZodOptional<z.ZodString>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
        mono: z.ZodOptional<z.ZodBoolean>;
        bindsCredential: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    commentSync: z.ZodOptional<z.ZodLiteral<1>>;
    writeback: z.ZodOptional<z.ZodLiteral<1>>;
    writebackComment: z.ZodOptional<z.ZodLiteral<false>>;
    commentMentions: z.ZodOptional<z.ZodLiteral<1>>;
    writebackRules: z.ZodOptional<z.ZodObject<{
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
    writebackTypes: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>>;
}, z.core.$strip>;
export declare const PluginPageId: z.ZodString;
export declare const MAX_PLUGIN_ICON_BYTES: number;
export declare const PluginIconFile: z.ZodObject<{
    file: z.ZodString;
}, z.core.$strict>;
export type PluginIconFile = z.infer<typeof PluginIconFile>;
export declare const PluginIconImage: z.ZodObject<{
    data: z.ZodString;
}, z.core.$strip>;
export type PluginIconImage = z.infer<typeof PluginIconImage>;
export declare const PluginDisplayIcon: z.ZodUnion<readonly [z.ZodObject<{
    path: z.ZodString;
    fill: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    data: z.ZodString;
}, z.core.$strip>]>;
export type PluginDisplayIcon = z.infer<typeof PluginDisplayIcon>;
export declare const PluginPage: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
        hint: z.ZodOptional<z.ZodString>;
        placeholder: z.ZodOptional<z.ZodString>;
        error: z.ZodOptional<z.ZodString>;
        message: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    entry: z.ZodString;
    icon: z.ZodOptional<z.ZodObject<{
        path: z.ZodString;
        fill: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    placement: z.ZodOptional<z.ZodEnum<{
        settings: "settings";
        sidebar: "sidebar";
    }>>;
}, z.core.$strip>;
export type PluginPage = z.infer<typeof PluginPage>;
export declare const PluginTextTranslations: z.ZodRecord<z.ZodString, z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
export type PluginTextTranslations = z.infer<typeof PluginTextTranslations>;
export declare const PluginSkill: z.ZodObject<{
    path: z.ZodString;
}, z.core.$strip>;
export declare const PluginChatCommand: z.ZodUnion<readonly [z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
    run: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
    prompt: z.ZodString;
}, z.core.$strip>]>;
export type PluginChatCommand = z.infer<typeof PluginChatCommand>;
export declare const PluginMcpServer: z.ZodUnion<readonly [z.ZodObject<{
    name: z.ZodString;
    main: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    name: z.ZodString;
    url: z.ZodString;
}, z.core.$strict>]>;
export type PluginMcpServer = z.infer<typeof PluginMcpServer>;
export declare const PluginPet: z.ZodObject<{
    path: z.ZodString;
}, z.core.$strip>;
export declare const PluginStyleFile: z.ZodObject<{
    path: z.ZodString;
}, z.core.$strip>;
export declare const PLUGIN_CONTRIBUTION_KINDS: readonly ['skill', 'chatCommand', 'mcpServer', 'pet', 'markdownTheme', 'palette', 'tool'];
export declare const SERVED_CONTRIBUTION_KINDS: readonly PluginContributionKind[];
export declare const PluginContributionKind: z.ZodEnum<{
    chatCommand: "chatCommand";
    markdownTheme: "markdownTheme";
    mcpServer: "mcpServer";
    palette: "palette";
    pet: "pet";
    skill: "skill";
    tool: "tool";
}>;
export type PluginContributionKind = z.infer<typeof PluginContributionKind>;
export declare const PluginManifest: z.ZodObject<{
    id: z.ZodString;
    version: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    icon: z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
        file: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        path: z.ZodString;
        fill: z.ZodOptional<z.ZodBoolean>;
        file: z.ZodOptional<z.ZodNever>;
    }, z.core.$strip>]>>;
    engines: z.ZodObject<{
        antumi: z.ZodString;
    }, z.core.$strip>;
    platforms: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        linux: "linux";
        macos: "macos";
        windows: "windows";
    }>>>;
    contributes: z.ZodObject<{
        sources: z.ZodDefault<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            settings: z.ZodArray<z.ZodObject<{
                key: z.ZodString;
                type: z.ZodEnum<{
                    select: "select";
                    text: "text";
                    textarea: "textarea";
                    url: "url";
                }>;
                label: z.ZodString;
                translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    hint: z.ZodOptional<z.ZodString>;
                    placeholder: z.ZodOptional<z.ZodString>;
                    error: z.ZodOptional<z.ZodString>;
                    message: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>>;
                placeholder: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                required: z.ZodBoolean;
                default: z.ZodOptional<z.ZodString>;
                options: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
                mono: z.ZodOptional<z.ZodBoolean>;
                bindsCredential: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            commentSync: z.ZodOptional<z.ZodLiteral<1>>;
            writeback: z.ZodOptional<z.ZodLiteral<1>>;
            writebackComment: z.ZodOptional<z.ZodLiteral<false>>;
            commentMentions: z.ZodOptional<z.ZodLiteral<1>>;
            writebackRules: z.ZodOptional<z.ZodObject<{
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
            writebackTypes: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        pages: z.ZodDefault<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            entry: z.ZodString;
            icon: z.ZodOptional<z.ZodObject<{
                path: z.ZodString;
                fill: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            placement: z.ZodOptional<z.ZodEnum<{
                settings: "settings";
                sidebar: "sidebar";
            }>>;
        }, z.core.$strip>>>;
        skills: z.ZodOptional<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
        }, z.core.$strip>>>;
        chatCommands: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            name: z.ZodString;
            description: z.ZodString;
            run: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            name: z.ZodString;
            description: z.ZodString;
            prompt: z.ZodString;
        }, z.core.$strip>]>>>;
        mcpServers: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            name: z.ZodString;
            main: z.ZodString;
        }, z.core.$strict>, z.ZodObject<{
            name: z.ZodString;
            url: z.ZodString;
        }, z.core.$strict>]>>>;
        pets: z.ZodOptional<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
        }, z.core.$strip>>>;
        markdownThemes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
        }, z.core.$strip>>>;
        palettes: z.ZodOptional<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
        }, z.core.$strip>>>;
        settings: z.ZodOptional<z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            type: z.ZodEnum<{
                boolean: "boolean";
                secret: "secret";
                select: "select";
                text: "text";
                textarea: "textarea";
                url: "url";
            }>;
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            placeholder: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            required: z.ZodBoolean;
            default: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
            mono: z.ZodOptional<z.ZodBoolean>;
            folder: z.ZodOptional<z.ZodBoolean>;
            bindsCredential: z.ZodOptional<z.ZodBoolean>;
            requiredUnless: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        events: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            "conversation.archived": "conversation.archived";
            "conversation.created": "conversation.created";
            "plugin.installed": "plugin.installed";
            "plugin.uninstalling": "plugin.uninstalling";
            "plugin.updated": "plugin.updated";
            "pullRequest.changed": "pullRequest.changed";
            "quota.alert": "quota.alert";
            "request.waiting": "request.waiting";
            "source.commentArrived": "source.commentArrived";
            "source.itemArrived": "source.itemArrived";
            "task.created": "task.created";
            "task.deleted": "task.deleted";
            "task.statusChanged": "task.statusChanged";
            "turn.ended": "turn.ended";
        }>>>;
        schedules: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            id: z.ZodString;
            every: z.ZodNumber;
        }, z.core.$strict>, z.ZodObject<{
            id: z.ZodString;
            cron: z.ZodString;
        }, z.core.$strict>]>>>;
        commands: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
        }, z.core.$strip>>>;
        menus: z.ZodOptional<z.ZodObject<{
            task: z.ZodOptional<z.ZodArray<z.ZodString>>;
            conversation: z.ZodOptional<z.ZodArray<z.ZodString>>;
            message: z.ZodOptional<z.ZodArray<z.ZodString>>;
            file: z.ZodOptional<z.ZodArray<z.ZodString>>;
            titlebar: z.ZodOptional<z.ZodArray<z.ZodString>>;
            composer: z.ZodOptional<z.ZodArray<z.ZodString>>;
            composerHeader: z.ZodOptional<z.ZodArray<z.ZodString>>;
            composerActions: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>;
        views: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            slot: z.ZodEnum<{
                overview: "overview";
                panel: "panel";
            }>;
            title: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            render: z.ZodEnum<{
                declarative: "declarative";
                frame: "frame";
            }>;
            entry: z.ZodOptional<z.ZodString>;
            when: z.ZodOptional<z.ZodObject<{
                source: z.ZodOptional<z.ZodObject<{
                    providers: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    pullRequest: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        fileViewers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            extensions: z.ZodArray<z.ZodString>;
            entry: z.ZodString;
        }, z.core.$strip>>>;
        mentions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        promptContext: z.ZodOptional<z.ZodObject<{
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            match: z.ZodObject<{
                keywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
                pattern: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        memory: z.ZodOptional<z.ZodObject<{
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            remember: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        beforeTool: z.ZodOptional<z.ZodObject<{
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            match: z.ZodObject<{
                kinds: z.ZodArray<z.ZodEnum<{
                    command: "command";
                    edit: "edit";
                    other: "other";
                }>>;
                keywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
                pattern: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        quotas: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            icon: z.ZodOptional<z.ZodObject<{
                path: z.ZodString;
                fill: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>>>;
        checkins: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            target: z.ZodObject<{
                quota: z.ZodString;
            }, z.core.$strict>;
            timeZone: z.ZodString;
        }, z.core.$strict>>>;
        tools: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            title: z.ZodString;
            description: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                title: z.ZodOptional<z.ZodString>;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            inputSchema: z.ZodPreprocess<z.ZodRecord<z.ZodString, z.ZodJSONSchema>, unknown>;
            readOnly: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    entry: z.ZodOptional<z.ZodObject<{
        runtime: z.ZodLiteral<"node">;
        main: z.ZodString;
    }, z.core.$strip>>;
    access: z.ZodOptional<z.ZodObject<{
        antumi: z.ZodDefault<z.ZodArray<z.ZodObject<{
            scope: z.ZodEnum<{
                "agents:read": "agents:read";
                "composer:draft": "composer:draft";
                "conversations:content": "conversations:content";
                "conversations:manage": "conversations:manage";
                "conversations:read": "conversations:read";
                "conversations:send": "conversations:send";
                "model:quick": "model:quick";
                notify: "notify";
                "pullRequests:read": "pullRequests:read";
                "routines:run": "routines:run";
                "sources:read": "sources:read";
                "tasks:edit": "tasks:edit";
                "tasks:read": "tasks:read";
                "tasks:write": "tasks:write";
                "tools:refuse": "tools:refuse";
                "usage:read": "usage:read";
                "workspace:read": "workspace:read";
            }>;
            why: z.ZodOptional<z.ZodString>;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                why: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        network: z.ZodDefault<z.ZodArray<z.ZodString>>;
        files: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            mode: z.ZodEnum<{
                read: "read";
                write: "write";
            }>;
        }, z.core.$strip>>>;
        processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
        networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strip>>;
    browserSites: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        origin: z.ZodString;
        requestOrigins: z.ZodOptional<z.ZodArray<z.ZodString>>;
        loginPath: z.ZodString;
    }, z.core.$strip>>>;
    env: z.ZodDefault<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type PluginManifest = z.infer<typeof PluginManifest>;
export declare const PluginContribution: z.ZodObject<{
    kind: z.ZodEnum<{
        chatCommand: "chatCommand";
        markdownTheme: "markdownTheme";
        mcpServer: "mcpServer";
        palette: "palette";
        pet: "pet";
        skill: "skill";
        tool: "tool";
    }>;
    name: z.ZodString;
}, z.core.$strip>;
export type PluginContribution = z.infer<typeof PluginContribution>;
export declare function pluginContributions(manifest: {
    contributes: Pick<PluginManifest['contributes'], 'skills' | 'chatCommands' | 'mcpServers' | 'pets' | 'markdownThemes' | 'palettes' | 'tools'>;
}): PluginContribution[];
export declare const PluginSkipped: z.ZodObject<{
    kind: z.ZodEnum<{
        chatCommand: "chatCommand";
        markdownTheme: "markdownTheme";
        mcpServer: "mcpServer";
        palette: "palette";
        pet: "pet";
        skill: "skill";
        tool: "tool";
    }>;
    name: z.ZodString;
    reason: z.ZodString;
}, z.core.$strip>;
export type PluginSkipped = z.infer<typeof PluginSkipped>;
export declare const PluginInstallSource: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"local">;
    path: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"github">;
    repository: z.ZodString;
    tag: z.ZodOptional<z.ZodString>;
    tagPrefix: z.ZodOptional<z.ZodString>;
    asset: z.ZodOptional<z.ZodString>;
}, z.core.$strip>], "kind">;
export type PluginInstallSource = z.infer<typeof PluginInstallSource>;
export declare function githubRepository(input: string): string | null;
export declare const PluginUpdate: z.ZodObject<{
    availability: z.ZodEnum<{
        available: "available";
        current: "current";
        error: "error";
        manual: "manual";
    }>;
    latestVersion: z.ZodNullable<z.ZodString>;
    checkedAt: z.ZodNumber;
    error: z.ZodNullable<z.ZodString>;
    accessAdded: z.ZodOptional<z.ZodObject<{
        network: z.ZodDefault<z.ZodArray<z.ZodString>>;
        files: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            mode: z.ZodEnum<{
                read: "read";
                write: "write";
            }>;
        }, z.core.$strip>>>;
        processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
        networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
        code: z.ZodOptional<z.ZodLiteral<true>>;
        mcpServers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            tools: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strip>>>;
        env: z.ZodOptional<z.ZodArray<z.ZodString>>;
        antumi: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
            scope: "agents:read" | "composer:draft" | "conversations:content" | "conversations:manage" | "conversations:read" | "conversations:send" | "model:quick" | "notify" | "pullRequests:read" | "routines:run" | "sources:read" | "tasks:edit" | "tasks:read" | "tasks:write" | "tools:refuse" | "usage:read" | "workspace:read";
            why?: string | undefined;
            translations?: Record<string, {
                why?: string | undefined;
            }> | undefined;
        }[], unknown[]>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginUpdate = z.infer<typeof PluginUpdate>;
export declare const PluginInfo: z.ZodObject<{
    id: z.ZodString;
    version: z.ZodString;
    enabled: z.ZodBoolean;
    ownEnabled: z.ZodOptional<z.ZodBoolean>;
    sources: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        settings: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            type: z.ZodEnum<{
                select: "select";
                text: "text";
                textarea: "textarea";
                url: "url";
            }>;
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            placeholder: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            required: z.ZodBoolean;
            default: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
            mono: z.ZodOptional<z.ZodBoolean>;
            bindsCredential: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        commentSync: z.ZodOptional<z.ZodLiteral<1>>;
        writeback: z.ZodOptional<z.ZodLiteral<1>>;
        writebackComment: z.ZodOptional<z.ZodLiteral<false>>;
        commentMentions: z.ZodOptional<z.ZodLiteral<1>>;
        writebackRules: z.ZodOptional<z.ZodObject<{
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
        writebackTypes: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    pages: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        entry: z.ZodString;
        icon: z.ZodOptional<z.ZodObject<{
            path: z.ZodString;
            fill: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        placement: z.ZodOptional<z.ZodEnum<{
            settings: "settings";
            sidebar: "sidebar";
        }>>;
    }, z.core.$strip>>>;
    versions: z.ZodArray<z.ZodString>;
    origin: z.ZodUnion<readonly [z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"local">;
        path: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"github">;
        repository: z.ZodString;
        tag: z.ZodOptional<z.ZodString>;
        tagPrefix: z.ZodOptional<z.ZodString>;
        asset: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>], "kind">, z.ZodObject<{
        kind: z.ZodLiteral<"bundled">;
    }, z.core.$strip>]>;
    problem: z.ZodNullable<z.ZodString>;
    manifestRecovery: z.ZodOptional<z.ZodEnum<{
        reinstall: "reinstall";
        verify: "verify";
    }>>;
    update: z.ZodOptional<z.ZodObject<{
        availability: z.ZodEnum<{
            available: "available";
            current: "current";
            error: "error";
            manual: "manual";
        }>;
        latestVersion: z.ZodNullable<z.ZodString>;
        checkedAt: z.ZodNumber;
        error: z.ZodNullable<z.ZodString>;
        accessAdded: z.ZodOptional<z.ZodObject<{
            network: z.ZodDefault<z.ZodArray<z.ZodString>>;
            files: z.ZodDefault<z.ZodArray<z.ZodObject<{
                path: z.ZodString;
                mode: z.ZodEnum<{
                    read: "read";
                    write: "write";
                }>;
            }, z.core.$strip>>>;
            processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
            networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
            code: z.ZodOptional<z.ZodLiteral<true>>;
            mcpServers: z.ZodOptional<z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                url: z.ZodOptional<z.ZodString>;
                tools: z.ZodOptional<z.ZodLiteral<true>>;
            }, z.core.$strip>>>;
            env: z.ZodOptional<z.ZodArray<z.ZodString>>;
            antumi: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
                scope: "agents:read" | "composer:draft" | "conversations:content" | "conversations:manage" | "conversations:read" | "conversations:send" | "model:quick" | "notify" | "pullRequests:read" | "routines:run" | "sources:read" | "tasks:edit" | "tasks:read" | "tasks:write" | "tools:refuse" | "usage:read" | "workspace:read";
                why?: string | undefined;
                translations?: Record<string, {
                    why?: string | undefined;
                }> | undefined;
            }[], unknown[]>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    icon: z.ZodCatch<z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
        path: z.ZodString;
        fill: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        data: z.ZodString;
    }, z.core.$strip>]>>>;
    access: z.ZodOptional<z.ZodObject<{
        network: z.ZodDefault<z.ZodArray<z.ZodString>>;
        files: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            mode: z.ZodEnum<{
                read: "read";
                write: "write";
            }>;
        }, z.core.$strip>>>;
        processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
        networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
        antumi: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
            scope: "agents:read" | "composer:draft" | "conversations:content" | "conversations:manage" | "conversations:read" | "conversations:send" | "model:quick" | "notify" | "pullRequests:read" | "routines:run" | "sources:read" | "tasks:edit" | "tasks:read" | "tasks:write" | "tools:refuse" | "usage:read" | "workspace:read";
            why?: string | undefined;
            translations?: Record<string, {
                why?: string | undefined;
            }> | undefined;
        }[], unknown[]>>;
    }, z.core.$strip>>;
    code: z.ZodOptional<z.ZodBoolean>;
    contributions: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        kind: "chatCommand" | "markdownTheme" | "mcpServer" | "palette" | "pet" | "skill" | "tool";
        name: string;
    }[], unknown[]>>>;
    skipped: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        kind: "chatCommand" | "markdownTheme" | "mcpServer" | "palette" | "pet" | "skill" | "tool";
        name: string;
        reason: string;
    }[], unknown[]>>>;
    scanned: z.ZodOptional<z.ZodObject<{
        version: z.ZodString;
        at: z.ZodString;
    }, z.core.$strip>>;
    flagged: z.ZodOptional<z.ZodObject<{
        reason: z.ZodString;
        reasonEn: z.ZodString;
    }, z.core.$strip>>;
    dev: z.ZodOptional<z.ZodLiteral<true>>;
    settings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        type: z.ZodEnum<{
            boolean: "boolean";
            secret: "secret";
            select: "select";
            text: "text";
            textarea: "textarea";
            url: "url";
        }>;
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        placeholder: z.ZodOptional<z.ZodString>;
        hint: z.ZodOptional<z.ZodString>;
        required: z.ZodBoolean;
        default: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
        mono: z.ZodOptional<z.ZodBoolean>;
        folder: z.ZodOptional<z.ZodBoolean>;
        bindsCredential: z.ZodOptional<z.ZodBoolean>;
        requiredUnless: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    events: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        "conversation.archived": "conversation.archived";
        "conversation.created": "conversation.created";
        "plugin.installed": "plugin.installed";
        "plugin.uninstalling": "plugin.uninstalling";
        "plugin.updated": "plugin.updated";
        "pullRequest.changed": "pullRequest.changed";
        "quota.alert": "quota.alert";
        "request.waiting": "request.waiting";
        "source.commentArrived": "source.commentArrived";
        "source.itemArrived": "source.itemArrived";
        "task.created": "task.created";
        "task.deleted": "task.deleted";
        "task.statusChanged": "task.statusChanged";
        "turn.ended": "turn.ended";
    }>>>;
    schedules: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        id: z.ZodString;
        every: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        id: z.ZodString;
        cron: z.ZodString;
    }, z.core.$strict>]>>>;
    commands: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        draft: z.ZodOptional<z.ZodLiteral<true>>;
        icon: z.ZodCatch<z.ZodOptional<z.ZodObject<{
            path: z.ZodString;
            fill: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    menus: z.ZodOptional<z.ZodObject<{
        task: z.ZodOptional<z.ZodArray<z.ZodString>>;
        conversation: z.ZodOptional<z.ZodArray<z.ZodString>>;
        message: z.ZodOptional<z.ZodArray<z.ZodString>>;
        file: z.ZodOptional<z.ZodArray<z.ZodString>>;
        titlebar: z.ZodOptional<z.ZodArray<z.ZodString>>;
        composer: z.ZodOptional<z.ZodArray<z.ZodString>>;
        composerHeader: z.ZodOptional<z.ZodArray<z.ZodString>>;
        composerActions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    views: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        slot: "overview" | "panel";
        title: string;
        translations?: Record<string, {
            title?: string | undefined;
        }> | undefined;
        render: "declarative" | "frame";
        entry?: string | undefined;
        when?: {
            source?: {
                providers?: string[] | undefined;
                pullRequest?: boolean | undefined;
            } | undefined;
        } | undefined;
    }[], unknown[]>>>;
    fileViewers: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        title: string;
        translations?: Record<string, {
            title?: string | undefined;
        }> | undefined;
        extensions: string[];
        entry: string;
    }[], unknown[]>>>;
    settingsMissing: z.ZodOptional<z.ZodLiteral<true>>;
    hasData: z.ZodOptional<z.ZodBoolean>;
    eventsPaused: z.ZodOptional<z.ZodObject<{
        error: z.ZodString;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    mentions: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        label: string;
        translations?: Record<string, {
            label?: string | undefined;
        }> | undefined;
    }[], unknown[]>>>;
    promptContext: z.ZodCatch<z.ZodOptional<z.ZodObject<{
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        match: z.ZodObject<{
            keywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
            pattern: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    tools: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        name: string;
        title: string;
        description: string;
        translations?: Record<string, {
            title?: string | undefined;
            description?: string | undefined;
        }> | undefined;
        readOnly?: true | undefined;
    }[], unknown[]>>>;
    promptContextPaused: z.ZodOptional<z.ZodObject<{
        error: z.ZodString;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    memory: z.ZodCatch<z.ZodOptional<z.ZodObject<{
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        remember: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    memoryPaused: z.ZodOptional<z.ZodObject<{
        error: z.ZodString;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    memoryTurnsOff: z.ZodOptional<z.ZodString>;
    beforeTool: z.ZodCatch<z.ZodOptional<z.ZodObject<{
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        match: z.ZodObject<{
            kinds: z.ZodArray<z.ZodEnum<{
                command: "command";
                edit: "edit";
                other: "other";
            }>>;
            keywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
            pattern: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    beforeToolPaused: z.ZodOptional<z.ZodObject<{
        error: z.ZodString;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    quotas: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        title: string;
        translations?: Record<string, {
            title?: string | undefined;
        }> | undefined;
        icon?: {
            path: string;
            fill?: boolean | undefined;
        } | undefined;
    }[], unknown[]>>>;
    checkins: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        target: {
            quota: string;
        };
    }[], unknown[]>>>;
}, z.core.$strip>;
export type PluginInfo = z.infer<typeof PluginInfo>;
export declare const PluginSwitched: z.ZodObject<{
    id: z.ZodString;
    version: z.ZodString;
    enabled: z.ZodBoolean;
    ownEnabled: z.ZodOptional<z.ZodBoolean>;
    sources: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        settings: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            type: z.ZodEnum<{
                select: "select";
                text: "text";
                textarea: "textarea";
                url: "url";
            }>;
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            placeholder: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            required: z.ZodBoolean;
            default: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
            mono: z.ZodOptional<z.ZodBoolean>;
            bindsCredential: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        commentSync: z.ZodOptional<z.ZodLiteral<1>>;
        writeback: z.ZodOptional<z.ZodLiteral<1>>;
        writebackComment: z.ZodOptional<z.ZodLiteral<false>>;
        commentMentions: z.ZodOptional<z.ZodLiteral<1>>;
        writebackRules: z.ZodOptional<z.ZodObject<{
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
        writebackTypes: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    pages: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        entry: z.ZodString;
        icon: z.ZodOptional<z.ZodObject<{
            path: z.ZodString;
            fill: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        placement: z.ZodOptional<z.ZodEnum<{
            settings: "settings";
            sidebar: "sidebar";
        }>>;
    }, z.core.$strip>>>;
    versions: z.ZodArray<z.ZodString>;
    origin: z.ZodUnion<readonly [z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"local">;
        path: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"github">;
        repository: z.ZodString;
        tag: z.ZodOptional<z.ZodString>;
        tagPrefix: z.ZodOptional<z.ZodString>;
        asset: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>], "kind">, z.ZodObject<{
        kind: z.ZodLiteral<"bundled">;
    }, z.core.$strip>]>;
    problem: z.ZodNullable<z.ZodString>;
    manifestRecovery: z.ZodOptional<z.ZodEnum<{
        reinstall: "reinstall";
        verify: "verify";
    }>>;
    update: z.ZodOptional<z.ZodObject<{
        availability: z.ZodEnum<{
            available: "available";
            current: "current";
            error: "error";
            manual: "manual";
        }>;
        latestVersion: z.ZodNullable<z.ZodString>;
        checkedAt: z.ZodNumber;
        error: z.ZodNullable<z.ZodString>;
        accessAdded: z.ZodOptional<z.ZodObject<{
            network: z.ZodDefault<z.ZodArray<z.ZodString>>;
            files: z.ZodDefault<z.ZodArray<z.ZodObject<{
                path: z.ZodString;
                mode: z.ZodEnum<{
                    read: "read";
                    write: "write";
                }>;
            }, z.core.$strip>>>;
            processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
            networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
            code: z.ZodOptional<z.ZodLiteral<true>>;
            mcpServers: z.ZodOptional<z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                url: z.ZodOptional<z.ZodString>;
                tools: z.ZodOptional<z.ZodLiteral<true>>;
            }, z.core.$strip>>>;
            env: z.ZodOptional<z.ZodArray<z.ZodString>>;
            antumi: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
                scope: "agents:read" | "composer:draft" | "conversations:content" | "conversations:manage" | "conversations:read" | "conversations:send" | "model:quick" | "notify" | "pullRequests:read" | "routines:run" | "sources:read" | "tasks:edit" | "tasks:read" | "tasks:write" | "tools:refuse" | "usage:read" | "workspace:read";
                why?: string | undefined;
                translations?: Record<string, {
                    why?: string | undefined;
                }> | undefined;
            }[], unknown[]>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    icon: z.ZodCatch<z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
        path: z.ZodString;
        fill: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        data: z.ZodString;
    }, z.core.$strip>]>>>;
    access: z.ZodOptional<z.ZodObject<{
        network: z.ZodDefault<z.ZodArray<z.ZodString>>;
        files: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            mode: z.ZodEnum<{
                read: "read";
                write: "write";
            }>;
        }, z.core.$strip>>>;
        processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
        networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
        antumi: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
            scope: "agents:read" | "composer:draft" | "conversations:content" | "conversations:manage" | "conversations:read" | "conversations:send" | "model:quick" | "notify" | "pullRequests:read" | "routines:run" | "sources:read" | "tasks:edit" | "tasks:read" | "tasks:write" | "tools:refuse" | "usage:read" | "workspace:read";
            why?: string | undefined;
            translations?: Record<string, {
                why?: string | undefined;
            }> | undefined;
        }[], unknown[]>>;
    }, z.core.$strip>>;
    code: z.ZodOptional<z.ZodBoolean>;
    contributions: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        kind: "chatCommand" | "markdownTheme" | "mcpServer" | "palette" | "pet" | "skill" | "tool";
        name: string;
    }[], unknown[]>>>;
    skipped: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        kind: "chatCommand" | "markdownTheme" | "mcpServer" | "palette" | "pet" | "skill" | "tool";
        name: string;
        reason: string;
    }[], unknown[]>>>;
    scanned: z.ZodOptional<z.ZodObject<{
        version: z.ZodString;
        at: z.ZodString;
    }, z.core.$strip>>;
    flagged: z.ZodOptional<z.ZodObject<{
        reason: z.ZodString;
        reasonEn: z.ZodString;
    }, z.core.$strip>>;
    dev: z.ZodOptional<z.ZodLiteral<true>>;
    settings: z.ZodOptional<z.ZodArray<z.ZodObject<{
        key: z.ZodString;
        type: z.ZodEnum<{
            boolean: "boolean";
            secret: "secret";
            select: "select";
            text: "text";
            textarea: "textarea";
            url: "url";
        }>;
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        placeholder: z.ZodOptional<z.ZodString>;
        hint: z.ZodOptional<z.ZodString>;
        required: z.ZodBoolean;
        default: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
        mono: z.ZodOptional<z.ZodBoolean>;
        folder: z.ZodOptional<z.ZodBoolean>;
        bindsCredential: z.ZodOptional<z.ZodBoolean>;
        requiredUnless: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    events: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        "conversation.archived": "conversation.archived";
        "conversation.created": "conversation.created";
        "plugin.installed": "plugin.installed";
        "plugin.uninstalling": "plugin.uninstalling";
        "plugin.updated": "plugin.updated";
        "pullRequest.changed": "pullRequest.changed";
        "quota.alert": "quota.alert";
        "request.waiting": "request.waiting";
        "source.commentArrived": "source.commentArrived";
        "source.itemArrived": "source.itemArrived";
        "task.created": "task.created";
        "task.deleted": "task.deleted";
        "task.statusChanged": "task.statusChanged";
        "turn.ended": "turn.ended";
    }>>>;
    schedules: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        id: z.ZodString;
        every: z.ZodNumber;
    }, z.core.$strict>, z.ZodObject<{
        id: z.ZodString;
        cron: z.ZodString;
    }, z.core.$strict>]>>>;
    commands: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        draft: z.ZodOptional<z.ZodLiteral<true>>;
        icon: z.ZodCatch<z.ZodOptional<z.ZodObject<{
            path: z.ZodString;
            fill: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    menus: z.ZodOptional<z.ZodObject<{
        task: z.ZodOptional<z.ZodArray<z.ZodString>>;
        conversation: z.ZodOptional<z.ZodArray<z.ZodString>>;
        message: z.ZodOptional<z.ZodArray<z.ZodString>>;
        file: z.ZodOptional<z.ZodArray<z.ZodString>>;
        titlebar: z.ZodOptional<z.ZodArray<z.ZodString>>;
        composer: z.ZodOptional<z.ZodArray<z.ZodString>>;
        composerHeader: z.ZodOptional<z.ZodArray<z.ZodString>>;
        composerActions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    views: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        slot: "overview" | "panel";
        title: string;
        translations?: Record<string, {
            title?: string | undefined;
        }> | undefined;
        render: "declarative" | "frame";
        entry?: string | undefined;
        when?: {
            source?: {
                providers?: string[] | undefined;
                pullRequest?: boolean | undefined;
            } | undefined;
        } | undefined;
    }[], unknown[]>>>;
    fileViewers: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        title: string;
        translations?: Record<string, {
            title?: string | undefined;
        }> | undefined;
        extensions: string[];
        entry: string;
    }[], unknown[]>>>;
    settingsMissing: z.ZodOptional<z.ZodLiteral<true>>;
    hasData: z.ZodOptional<z.ZodBoolean>;
    eventsPaused: z.ZodOptional<z.ZodObject<{
        error: z.ZodString;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    mentions: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        label: string;
        translations?: Record<string, {
            label?: string | undefined;
        }> | undefined;
    }[], unknown[]>>>;
    promptContext: z.ZodCatch<z.ZodOptional<z.ZodObject<{
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        match: z.ZodObject<{
            keywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
            pattern: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    tools: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        name: string;
        title: string;
        description: string;
        translations?: Record<string, {
            title?: string | undefined;
            description?: string | undefined;
        }> | undefined;
        readOnly?: true | undefined;
    }[], unknown[]>>>;
    promptContextPaused: z.ZodOptional<z.ZodObject<{
        error: z.ZodString;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    memory: z.ZodCatch<z.ZodOptional<z.ZodObject<{
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        remember: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
    memoryPaused: z.ZodOptional<z.ZodObject<{
        error: z.ZodString;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    memoryTurnsOff: z.ZodOptional<z.ZodString>;
    beforeTool: z.ZodCatch<z.ZodOptional<z.ZodObject<{
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        match: z.ZodObject<{
            kinds: z.ZodArray<z.ZodEnum<{
                command: "command";
                edit: "edit";
                other: "other";
            }>>;
            keywords: z.ZodOptional<z.ZodArray<z.ZodString>>;
            pattern: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>>>;
    beforeToolPaused: z.ZodOptional<z.ZodObject<{
        error: z.ZodString;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    quotas: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        title: string;
        translations?: Record<string, {
            title?: string | undefined;
        }> | undefined;
        icon?: {
            path: string;
            fill?: boolean | undefined;
        } | undefined;
    }[], unknown[]>>>;
    checkins: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        target: {
            quota: string;
        };
    }[], unknown[]>>>;
    turnedOff: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type PluginSwitched = z.infer<typeof PluginSwitched>;
export declare const PluginInspection: z.ZodObject<{
    id: z.ZodString;
    version: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    icon: z.ZodCatch<z.ZodOptional<z.ZodUnion<readonly [z.ZodObject<{
        path: z.ZodString;
        fill: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        data: z.ZodString;
    }, z.core.$strip>]>>>;
    access: z.ZodOptional<z.ZodObject<{
        antumi: z.ZodDefault<z.ZodArray<z.ZodObject<{
            scope: z.ZodEnum<{
                "agents:read": "agents:read";
                "composer:draft": "composer:draft";
                "conversations:content": "conversations:content";
                "conversations:manage": "conversations:manage";
                "conversations:read": "conversations:read";
                "conversations:send": "conversations:send";
                "model:quick": "model:quick";
                notify: "notify";
                "pullRequests:read": "pullRequests:read";
                "routines:run": "routines:run";
                "sources:read": "sources:read";
                "tasks:edit": "tasks:edit";
                "tasks:read": "tasks:read";
                "tasks:write": "tasks:write";
                "tools:refuse": "tools:refuse";
                "usage:read": "usage:read";
                "workspace:read": "workspace:read";
            }>;
            why: z.ZodOptional<z.ZodString>;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                why: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        network: z.ZodDefault<z.ZodArray<z.ZodString>>;
        files: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            mode: z.ZodEnum<{
                read: "read";
                write: "write";
            }>;
        }, z.core.$strip>>>;
        processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
        networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strip>>;
    code: z.ZodBoolean;
    sources: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        settings: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            type: z.ZodEnum<{
                select: "select";
                text: "text";
                textarea: "textarea";
                url: "url";
            }>;
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            placeholder: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            required: z.ZodBoolean;
            default: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
            mono: z.ZodOptional<z.ZodBoolean>;
            bindsCredential: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        commentSync: z.ZodOptional<z.ZodLiteral<1>>;
        writeback: z.ZodOptional<z.ZodLiteral<1>>;
        writebackComment: z.ZodOptional<z.ZodLiteral<false>>;
        commentMentions: z.ZodOptional<z.ZodLiteral<1>>;
        writebackRules: z.ZodOptional<z.ZodObject<{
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
        writebackTypes: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    pages: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        entry: z.ZodString;
        icon: z.ZodOptional<z.ZodObject<{
            path: z.ZodString;
            fill: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        placement: z.ZodOptional<z.ZodEnum<{
            settings: "settings";
            sidebar: "sidebar";
        }>>;
    }, z.core.$strip>>;
    contributions: z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        kind: "chatCommand" | "markdownTheme" | "mcpServer" | "palette" | "pet" | "skill" | "tool";
        name: string;
    }[], unknown[]>>;
    fileViewers: z.ZodOptional<z.ZodPipe<z.ZodArray<z.ZodUnknown>, z.ZodTransform<{
        id: string;
        title: string;
        translations?: Record<string, {
            title?: string | undefined;
        }> | undefined;
        extensions: string[];
        entry: string;
    }[], unknown[]>>>;
    sha256: z.ZodOptional<z.ZodString>;
    added: z.ZodOptional<z.ZodObject<{
        antumi: z.ZodDefault<z.ZodArray<z.ZodObject<{
            scope: z.ZodEnum<{
                "agents:read": "agents:read";
                "composer:draft": "composer:draft";
                "conversations:content": "conversations:content";
                "conversations:manage": "conversations:manage";
                "conversations:read": "conversations:read";
                "conversations:send": "conversations:send";
                "model:quick": "model:quick";
                notify: "notify";
                "pullRequests:read": "pullRequests:read";
                "routines:run": "routines:run";
                "sources:read": "sources:read";
                "tasks:edit": "tasks:edit";
                "tasks:read": "tasks:read";
                "tasks:write": "tasks:write";
                "tools:refuse": "tools:refuse";
                "usage:read": "usage:read";
                "workspace:read": "workspace:read";
            }>;
            why: z.ZodOptional<z.ZodString>;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                why: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        network: z.ZodDefault<z.ZodArray<z.ZodString>>;
        files: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            mode: z.ZodEnum<{
                read: "read";
                write: "write";
            }>;
        }, z.core.$strip>>>;
        processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
        networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
        code: z.ZodOptional<z.ZodLiteral<true>>;
        mcpServers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            tools: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strip>>>;
        env: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    mcpServers: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
        tools: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strip>>>;
    env: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type PluginInspection = z.infer<typeof PluginInspection>;
export declare const PluginApproval: z.ZodObject<{
    id: z.ZodString;
    version: z.ZodString;
    sha256: z.ZodOptional<z.ZodString>;
    access: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        antumi: z.ZodDefault<z.ZodArray<z.ZodObject<{
            scope: z.ZodEnum<{
                "agents:read": "agents:read";
                "composer:draft": "composer:draft";
                "conversations:content": "conversations:content";
                "conversations:manage": "conversations:manage";
                "conversations:read": "conversations:read";
                "conversations:send": "conversations:send";
                "model:quick": "model:quick";
                notify: "notify";
                "pullRequests:read": "pullRequests:read";
                "routines:run": "routines:run";
                "sources:read": "sources:read";
                "tasks:edit": "tasks:edit";
                "tasks:read": "tasks:read";
                "tasks:write": "tasks:write";
                "tools:refuse": "tools:refuse";
                "usage:read": "usage:read";
                "workspace:read": "workspace:read";
            }>;
            why: z.ZodOptional<z.ZodString>;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                why: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        network: z.ZodDefault<z.ZodArray<z.ZodString>>;
        files: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            mode: z.ZodEnum<{
                read: "read";
                write: "write";
            }>;
        }, z.core.$strip>>>;
        processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
        networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
    }, z.core.$strip>>>;
    code: z.ZodOptional<z.ZodBoolean>;
    env: z.ZodOptional<z.ZodArray<z.ZodString>>;
    added: z.ZodOptional<z.ZodObject<{
        antumi: z.ZodDefault<z.ZodArray<z.ZodObject<{
            scope: z.ZodEnum<{
                "agents:read": "agents:read";
                "composer:draft": "composer:draft";
                "conversations:content": "conversations:content";
                "conversations:manage": "conversations:manage";
                "conversations:read": "conversations:read";
                "conversations:send": "conversations:send";
                "model:quick": "model:quick";
                notify: "notify";
                "pullRequests:read": "pullRequests:read";
                "routines:run": "routines:run";
                "sources:read": "sources:read";
                "tasks:edit": "tasks:edit";
                "tasks:read": "tasks:read";
                "tasks:write": "tasks:write";
                "tools:refuse": "tools:refuse";
                "usage:read": "usage:read";
                "workspace:read": "workspace:read";
            }>;
            why: z.ZodOptional<z.ZodString>;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                why: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        network: z.ZodDefault<z.ZodArray<z.ZodString>>;
        files: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            mode: z.ZodEnum<{
                read: "read";
                write: "write";
            }>;
        }, z.core.$strip>>>;
        processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
        networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
        code: z.ZodOptional<z.ZodLiteral<true>>;
        mcpServers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            tools: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strip>>>;
        env: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginApproval = z.infer<typeof PluginApproval>;
export declare const PluginWidenedRefusal: z.ZodObject<{
    version: z.ZodString;
    added: z.ZodObject<{
        antumi: z.ZodDefault<z.ZodArray<z.ZodObject<{
            scope: z.ZodEnum<{
                "agents:read": "agents:read";
                "composer:draft": "composer:draft";
                "conversations:content": "conversations:content";
                "conversations:manage": "conversations:manage";
                "conversations:read": "conversations:read";
                "conversations:send": "conversations:send";
                "model:quick": "model:quick";
                notify: "notify";
                "pullRequests:read": "pullRequests:read";
                "routines:run": "routines:run";
                "sources:read": "sources:read";
                "tasks:edit": "tasks:edit";
                "tasks:read": "tasks:read";
                "tasks:write": "tasks:write";
                "tools:refuse": "tools:refuse";
                "usage:read": "usage:read";
                "workspace:read": "workspace:read";
            }>;
            why: z.ZodOptional<z.ZodString>;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                why: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        network: z.ZodDefault<z.ZodArray<z.ZodString>>;
        files: z.ZodDefault<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            mode: z.ZodEnum<{
                read: "read";
                write: "write";
            }>;
        }, z.core.$strip>>>;
        processes: z.ZodDefault<z.ZodArray<z.ZodString>>;
        networkFromSettings: z.ZodOptional<z.ZodLiteral<true>>;
        code: z.ZodOptional<z.ZodLiteral<true>>;
        mcpServers: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            tools: z.ZodOptional<z.ZodLiteral<true>>;
        }, z.core.$strip>>>;
        env: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type PluginWidenedRefusal = z.infer<typeof PluginWidenedRefusal>;
export declare const PluginKeptDataChoice: z.ZodEnum<{
    delete: "delete";
    use: "use";
}>;
export type PluginKeptDataChoice = z.infer<typeof PluginKeptDataChoice>;
export declare const PluginKeptDataRefusal: z.ZodObject<{
    from: z.ZodNullable<z.ZodUnion<readonly [z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"local">;
        path: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"github">;
        repository: z.ZodString;
        tag: z.ZodOptional<z.ZodString>;
        tagPrefix: z.ZodOptional<z.ZodString>;
        asset: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>], "kind">, z.ZodObject<{
        kind: z.ZodLiteral<"bundled">;
    }, z.core.$strip>]>>;
}, z.core.$strip>;
export type PluginKeptDataRefusal = z.infer<typeof PluginKeptDataRefusal>;
export declare const RecommendedPlugin: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    repository: z.ZodString;
    tagPrefix: z.ZodOptional<z.ZodString>;
    asset: z.ZodOptional<z.ZodString>;
    previousRepositories: z.ZodOptional<z.ZodArray<z.ZodString>>;
    description: z.ZodString;
    descriptionEn: z.ZodString;
}, z.core.$strip>;
export type RecommendedPlugin = z.infer<typeof RecommendedPlugin>;
export declare const MAX_SOURCE_IMAGE_BYTES: number;
export declare const PluginCredential: z.ZodObject<{
    kind: z.ZodString;
    payload: z.ZodRecord<z.ZodString, z.ZodString>;
}, z.core.$strip>;
export type PluginCredential = z.infer<typeof PluginCredential>;
export declare const PluginPageMethod: z.ZodString;
export declare const PLUGIN_ANSWERED_METHODS: readonly ['event', 'schedule', 'command', 'view', 'mention', 'context', 'memoryRecall', 'memoryRemember', 'tool', 'beforeTool', 'quota', 'checkinInspect', 'checkinClaim'];
export declare const pluginMethods: {
    readonly handshake: {
        readonly params: z.ZodObject<{
            protocolVersion: z.ZodNumber;
            features: z.ZodOptional<z.ZodArray<z.ZodString>>;
            hostMethods: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            protocolVersion: z.ZodLiteral<1>;
            id: z.ZodString;
            version: z.ZodString;
            sources: z.ZodArray<z.ZodString>;
            pages: z.ZodDefault<z.ZodArray<z.ZodString>>;
            features: z.ZodOptional<z.ZodArray<z.ZodString>>;
            events: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>;
    };
    readonly normalizeSettings: {
        readonly params: z.ZodObject<{
            source: z.ZodString;
            settings: z.ZodRecord<z.ZodString, z.ZodString>;
        }, z.core.$strip>;
        readonly result: z.ZodRecord<z.ZodString, z.ZodString>;
    };
    readonly normalizeKey: {
        readonly params: z.ZodObject<{
            source: z.ZodString;
            key: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodString;
    };
    readonly envCredential: {
        readonly params: z.ZodObject<{
            source: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodNullable<z.ZodObject<{
            kind: z.ZodString;
            payload: z.ZodRecord<z.ZodString, z.ZodString>;
        }, z.core.$strip>>;
    };
    readonly login: {
        readonly params: z.ZodObject<{
            source: z.ZodString;
            settings: z.ZodRecord<z.ZodString, z.ZodString>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            credential: z.ZodObject<{
                kind: z.ZodString;
                payload: z.ZodRecord<z.ZodString, z.ZodString>;
            }, z.core.$strip>;
            account: z.ZodString;
        }, z.core.$strip>;
    };
    readonly list: {
        readonly params: z.ZodObject<{
            source: z.ZodString;
            settings: z.ZodRecord<z.ZodString, z.ZodString>;
            credential: z.ZodObject<{
                kind: z.ZodString;
                payload: z.ZodRecord<z.ZodString, z.ZodString>;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodArray<z.ZodObject<{
            key: z.ZodString;
            title: z.ZodString;
            url: z.ZodString;
            status: z.ZodString;
            statusCategory: z.ZodEnum<{
                doing: "doing";
                done: "done";
                todo: "todo";
                unknown: "unknown";
            }>;
            type: z.ZodString;
            priority: z.ZodNullable<z.ZodString>;
            updatedAt: z.ZodNullable<z.ZodNumber>;
            typeId: z.ZodOptional<z.ZodString>;
            scope: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
            }, z.core.$strip>>;
            assigneeNames: z.ZodOptional<z.ZodArray<z.ZodString>>;
            reporterName: z.ZodOptional<z.ZodString>;
            conversationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            investigationTaskId: z.ZodOptional<z.ZodString>;
            autoInvestigation: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                provider: z.ZodString;
                instance: z.ZodString;
                key: z.ZodString;
                title: z.ZodString;
                url: z.ZodString;
                status: z.ZodEnum<{
                    cancelled: "cancelled";
                    completed: "completed";
                    failed: "failed";
                    "handed-over": "handed-over";
                    preparing: "preparing";
                    queued: "queued";
                    "retry-wait": "retry-wait";
                    running: "running";
                    skipped: "skipped";
                    "waiting-user": "waiting-user";
                }>;
                conversationId: z.ZodNullable<z.ZodString>;
                reason: z.ZodNullable<z.ZodString>;
                message: z.ZodNullable<z.ZodString>;
                attempts: z.ZodNumber;
                retryAt: z.ZodNullable<z.ZodNumber>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
                startedAt: z.ZodNullable<z.ZodNumber>;
                canRetry: z.ZodBoolean;
                fix: z.ZodOptional<z.ZodObject<{
                    taskId: z.ZodNullable<z.ZodString>;
                    state: z.ZodEnum<{
                        checking: "checking";
                        failed: "failed";
                        "handed-over": "handed-over";
                        "opening-pr": "opening-pr";
                        preparing: "preparing";
                        queued: "queued";
                        ready: "ready";
                        skipped: "skipped";
                        "waiting-user": "waiting-user";
                        working: "working";
                    }>;
                    urls: z.ZodArray<z.ZodString>;
                    message: z.ZodNullable<z.ZodString>;
                    stop: z.ZodOptional<z.ZodObject<{
                        cause: z.ZodString;
                        assignee: z.ZodOptional<z.ZodString>;
                        at: z.ZodNumber;
                    }, z.core.$strip>>;
                    question: z.ZodOptional<z.ZodObject<{
                        state: z.ZodString;
                        askedAt: z.ZodNumber;
                        deadline: z.ZodNumber;
                        mentions: z.ZodArray<z.ZodObject<{
                            id: z.ZodString;
                            name: z.ZodString;
                        }, z.core.$strip>>;
                        url: z.ZodNullable<z.ZodString>;
                        unattributed: z.ZodOptional<z.ZodBoolean>;
                        answeredBy: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>;
                    cycle: z.ZodOptional<z.ZodNumber>;
                    returned: z.ZodOptional<z.ZodObject<{
                        from: z.ZodString;
                        to: z.ZodString;
                        at: z.ZodNumber;
                    }, z.core.$strip>>;
                    handbacks: z.ZodOptional<z.ZodNumber>;
                    settled: z.ZodOptional<z.ZodObject<{
                        cause: z.ZodString;
                        at: z.ZodNumber;
                        attention: z.ZodOptional<z.ZodBoolean>;
                        status: z.ZodOptional<z.ZodString>;
                        assignee: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>;
                    notice: z.ZodOptional<z.ZodObject<{
                        kind: z.ZodString;
                        at: z.ZodNumber;
                        message: z.ZodString;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                stop: z.ZodOptional<z.ZodObject<{
                    cause: z.ZodString;
                    assignee: z.ZodOptional<z.ZodString>;
                    at: z.ZodNumber;
                }, z.core.$strip>>;
                question: z.ZodOptional<z.ZodObject<{
                    state: z.ZodString;
                    askedAt: z.ZodNumber;
                    deadline: z.ZodNumber;
                    mentions: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                    }, z.core.$strip>>;
                    url: z.ZodNullable<z.ZodString>;
                    unattributed: z.ZodOptional<z.ZodBoolean>;
                    answeredBy: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    };
    readonly comments: {
        readonly params: z.ZodObject<{
            checkpoint: z.ZodObject<{
                createdAt: z.ZodNumber;
                ids: z.ZodArray<z.ZodString>;
            }, z.core.$strip>;
            continuation: z.ZodNullable<z.ZodString>;
            source: z.ZodString;
            settings: z.ZodRecord<z.ZodString, z.ZodString>;
            credential: z.ZodObject<{
                kind: z.ZodString;
                payload: z.ZodRecord<z.ZodString, z.ZodString>;
            }, z.core.$strip>;
            key: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            comments: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                author: z.ZodString;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNullable<z.ZodNumber>;
                url: z.ZodString;
                markdown: z.ZodString;
                truncated: z.ZodDefault<z.ZodBoolean>;
                images: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    name: z.ZodString;
                }, z.core.$strip>>>;
                authorId: z.ZodOptional<z.ZodString>;
                bot: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            continuation: z.ZodNullable<z.ZodString>;
            checkpoint: z.ZodObject<{
                createdAt: z.ZodNumber;
                ids: z.ZodArray<z.ZodString>;
            }, z.core.$strip>;
        }, z.core.$strip>;
    };
    readonly image: {
        readonly params: z.ZodObject<{
            source: z.ZodString;
            settings: z.ZodRecord<z.ZodString, z.ZodString>;
            credential: z.ZodObject<{
                kind: z.ZodString;
                payload: z.ZodRecord<z.ZodString, z.ZodString>;
            }, z.core.$strip>;
            key: z.ZodString;
            id: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            name: z.ZodString;
            base64: z.ZodString;
        }, z.core.$strip>;
    };
    readonly transitions: {
        readonly params: z.ZodObject<{
            source: z.ZodString;
            settings: z.ZodRecord<z.ZodString, z.ZodString>;
            credential: z.ZodObject<{
                kind: z.ZodString;
                payload: z.ZodRecord<z.ZodString, z.ZodString>;
            }, z.core.$strip>;
            key: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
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
    };
    readonly transition: {
        readonly params: z.ZodObject<{
            source: z.ZodString;
            settings: z.ZodRecord<z.ZodString, z.ZodString>;
            credential: z.ZodObject<{
                kind: z.ZodString;
                payload: z.ZodRecord<z.ZodString, z.ZodString>;
            }, z.core.$strip>;
            key: z.ZodString;
            id: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            status: z.ZodString;
            statusCategory: z.ZodEnum<{
                doing: "doing";
                done: "done";
                todo: "todo";
                unknown: "unknown";
            }>;
        }, z.core.$strip>;
    };
    readonly comment: {
        readonly params: z.ZodObject<{
            source: z.ZodString;
            settings: z.ZodRecord<z.ZodString, z.ZodString>;
            credential: z.ZodObject<{
                kind: z.ZodString;
                payload: z.ZodRecord<z.ZodString, z.ZodString>;
            }, z.core.$strip>;
            key: z.ZodString;
            markdown: z.ZodString;
            writeId: z.ZodString;
            mentions: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            id: z.ZodString;
            url: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>;
    };
    readonly page: {
        readonly params: z.ZodObject<{
            page: z.ZodString;
            method: z.ZodString;
            params: z.ZodUnknown;
            context: z.ZodOptional<z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            result: z.ZodUnknown;
        }, z.core.$strip>;
    };
    readonly event: {
        readonly params: z.ZodObject<{
            events: z.ZodArray<z.ZodObject<{
                name: z.ZodEnum<{
                    "conversation.archived": "conversation.archived";
                    "conversation.created": "conversation.created";
                    "plugin.installed": "plugin.installed";
                    "plugin.uninstalling": "plugin.uninstalling";
                    "plugin.updated": "plugin.updated";
                    "pullRequest.changed": "pullRequest.changed";
                    "quota.alert": "quota.alert";
                    "request.waiting": "request.waiting";
                    "source.commentArrived": "source.commentArrived";
                    "source.itemArrived": "source.itemArrived";
                    "task.created": "task.created";
                    "task.deleted": "task.deleted";
                    "task.statusChanged": "task.statusChanged";
                    "turn.ended": "turn.ended";
                }>;
                at: z.ZodNumber;
                data: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
            }, z.core.$strip>>;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{}, z.core.$strip>;
    };
    readonly schedule: {
        readonly params: z.ZodObject<{
            id: z.ZodString;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{}, z.core.$strip>;
    };
    readonly command: {
        readonly params: z.ZodObject<{
            id: z.ZodString;
            args: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodJSONSchema>>;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            notice: z.ZodOptional<z.ZodString>;
            open: z.ZodOptional<z.ZodString>;
            refresh: z.ZodOptional<z.ZodBoolean>;
            draft: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
    };
    readonly view: {
        readonly params: z.ZodObject<{
            id: z.ZodString;
            target: z.ZodOptional<z.ZodObject<{
                kind: z.ZodEnum<{
                    conversation: "conversation";
                    task: "task";
                }>;
                id: z.ZodString;
            }, z.core.$strip>>;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodType<PluginView, unknown, z.core.$ZodTypeInternals<PluginView, unknown>>;
    };
    readonly mention: {
        readonly params: z.ZodIntersection<z.ZodDiscriminatedUnion<[z.ZodObject<{
            source: z.ZodString;
            conversationId: z.ZodOptional<z.ZodString>;
            action: z.ZodLiteral<"search">;
            query: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            source: z.ZodString;
            conversationId: z.ZodOptional<z.ZodString>;
            action: z.ZodLiteral<"resolve">;
            item: z.ZodString;
        }, z.core.$strip>], "action">, z.ZodObject<{
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>>;
        readonly result: z.ZodUnion<readonly [z.ZodObject<{
            items: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                subtitle: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            title: z.ZodString;
            text: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>]>;
    };
    readonly context: {
        readonly params: z.ZodObject<{
            conversationId: z.ZodString;
            text: z.ZodString;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodNullable<z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            text: z.ZodString;
        }, z.core.$strip>>;
    };
    readonly memoryRecall: {
        readonly params: z.ZodObject<{
            text: z.ZodString;
            conversationId: z.ZodOptional<z.ZodString>;
            at: z.ZodOptional<z.ZodNumber>;
            project: z.ZodOptional<z.ZodString>;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodNullable<z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            text: z.ZodString;
        }, z.core.$strip>>;
    };
    readonly memoryRemember: {
        readonly params: z.ZodObject<{
            text: z.ZodString;
            conversationId: z.ZodOptional<z.ZodString>;
            at: z.ZodOptional<z.ZodNumber>;
            project: z.ZodOptional<z.ZodString>;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{}, z.core.$strip>;
    };
    readonly beforeTool: {
        readonly params: z.ZodObject<{
            conversationId: z.ZodString;
            kind: z.ZodEnum<{
                command: "command";
                edit: "edit";
                other: "other";
            }>;
            tool: z.ZodString;
            title: z.ZodString;
            command: z.ZodOptional<z.ZodString>;
            paths: z.ZodOptional<z.ZodArray<z.ZodString>>;
            truncated: z.ZodOptional<z.ZodLiteral<true>>;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodNullable<z.ZodUnion<readonly [z.ZodObject<{
            deny: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            note: z.ZodString;
        }, z.core.$strip>]>>;
    };
    readonly quota: {
        readonly params: z.ZodObject<{
            id: z.ZodString;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            subject: z.ZodOptional<z.ZodString>;
            plan: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            windows: z.ZodOptional<z.ZodArray<z.ZodObject<{
                windowMinutes: z.ZodNumber;
                usedPercent: z.ZodNumber;
                resetsAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                model: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            }, z.core.$strip>>>;
            wallet: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                balance: z.ZodString;
            }, z.core.$strip>>>;
            nextReadMinutes: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>;
    };
    readonly checkinInspect: {
        readonly params: z.ZodObject<{
            id: z.ZodString;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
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
    };
    readonly checkinClaim: {
        readonly params: z.ZodObject<{
            expectedSubject: z.ZodString;
            expectedDay: z.ZodString;
            attemptId: z.ZodString;
            id: z.ZodString;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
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
    };
    readonly tool: {
        readonly params: z.ZodObject<{
            name: z.ZodString;
            args: z.ZodPreprocess<z.ZodRecord<z.ZodString, z.ZodJSONSchema>, unknown>;
            conversationId: z.ZodOptional<z.ZodString>;
            context: z.ZodObject<{
                settings: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
                secrets: z.ZodRecord<z.ZodString, z.ZodString>;
                locale: z.ZodEnum<{
                    en: "en";
                    "zh-CN": "zh-CN";
                }>;
                language: z.ZodOptional<z.ZodString>;
                dataDir: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            text: z.ZodString;
            isError: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>;
    };
    readonly fetch: {
        readonly params: z.ZodObject<{
            source: z.ZodString;
            settings: z.ZodRecord<z.ZodString, z.ZodString>;
            credential: z.ZodObject<{
                kind: z.ZodString;
                payload: z.ZodRecord<z.ZodString, z.ZodString>;
            }, z.core.$strip>;
            key: z.ZodString;
            images: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            key: z.ZodString;
            title: z.ZodString;
            url: z.ZodString;
            status: z.ZodString;
            statusCategory: z.ZodEnum<{
                doing: "doing";
                done: "done";
                todo: "todo";
                unknown: "unknown";
            }>;
            type: z.ZodString;
            priority: z.ZodNullable<z.ZodString>;
            updatedAt: z.ZodNullable<z.ZodNumber>;
            typeId: z.ZodOptional<z.ZodString>;
            scope: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
            }, z.core.$strip>>;
            assigneeNames: z.ZodOptional<z.ZodArray<z.ZodString>>;
            reporterName: z.ZodOptional<z.ZodString>;
            conversationId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            investigationTaskId: z.ZodOptional<z.ZodString>;
            autoInvestigation: z.ZodOptional<z.ZodObject<{
                id: z.ZodString;
                provider: z.ZodString;
                instance: z.ZodString;
                key: z.ZodString;
                title: z.ZodString;
                url: z.ZodString;
                status: z.ZodEnum<{
                    cancelled: "cancelled";
                    completed: "completed";
                    failed: "failed";
                    "handed-over": "handed-over";
                    preparing: "preparing";
                    queued: "queued";
                    "retry-wait": "retry-wait";
                    running: "running";
                    skipped: "skipped";
                    "waiting-user": "waiting-user";
                }>;
                conversationId: z.ZodNullable<z.ZodString>;
                reason: z.ZodNullable<z.ZodString>;
                message: z.ZodNullable<z.ZodString>;
                attempts: z.ZodNumber;
                retryAt: z.ZodNullable<z.ZodNumber>;
                createdAt: z.ZodNumber;
                updatedAt: z.ZodNumber;
                startedAt: z.ZodNullable<z.ZodNumber>;
                canRetry: z.ZodBoolean;
                fix: z.ZodOptional<z.ZodObject<{
                    taskId: z.ZodNullable<z.ZodString>;
                    state: z.ZodEnum<{
                        checking: "checking";
                        failed: "failed";
                        "handed-over": "handed-over";
                        "opening-pr": "opening-pr";
                        preparing: "preparing";
                        queued: "queued";
                        ready: "ready";
                        skipped: "skipped";
                        "waiting-user": "waiting-user";
                        working: "working";
                    }>;
                    urls: z.ZodArray<z.ZodString>;
                    message: z.ZodNullable<z.ZodString>;
                    stop: z.ZodOptional<z.ZodObject<{
                        cause: z.ZodString;
                        assignee: z.ZodOptional<z.ZodString>;
                        at: z.ZodNumber;
                    }, z.core.$strip>>;
                    question: z.ZodOptional<z.ZodObject<{
                        state: z.ZodString;
                        askedAt: z.ZodNumber;
                        deadline: z.ZodNumber;
                        mentions: z.ZodArray<z.ZodObject<{
                            id: z.ZodString;
                            name: z.ZodString;
                        }, z.core.$strip>>;
                        url: z.ZodNullable<z.ZodString>;
                        unattributed: z.ZodOptional<z.ZodBoolean>;
                        answeredBy: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>;
                    cycle: z.ZodOptional<z.ZodNumber>;
                    returned: z.ZodOptional<z.ZodObject<{
                        from: z.ZodString;
                        to: z.ZodString;
                        at: z.ZodNumber;
                    }, z.core.$strip>>;
                    handbacks: z.ZodOptional<z.ZodNumber>;
                    settled: z.ZodOptional<z.ZodObject<{
                        cause: z.ZodString;
                        at: z.ZodNumber;
                        attention: z.ZodOptional<z.ZodBoolean>;
                        status: z.ZodOptional<z.ZodString>;
                        assignee: z.ZodOptional<z.ZodString>;
                    }, z.core.$strip>>;
                    notice: z.ZodOptional<z.ZodObject<{
                        kind: z.ZodString;
                        at: z.ZodNumber;
                        message: z.ZodString;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
                stop: z.ZodOptional<z.ZodObject<{
                    cause: z.ZodString;
                    assignee: z.ZodOptional<z.ZodString>;
                    at: z.ZodNumber;
                }, z.core.$strip>>;
                question: z.ZodOptional<z.ZodObject<{
                    state: z.ZodString;
                    askedAt: z.ZodNumber;
                    deadline: z.ZodNumber;
                    mentions: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                    }, z.core.$strip>>;
                    url: z.ZodNullable<z.ZodString>;
                    unattributed: z.ZodOptional<z.ZodBoolean>;
                    answeredBy: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
            markdown: z.ZodString;
            images: z.ZodOptional<z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                base64: z.ZodString;
            }, z.core.$strip>>>;
            imagesDeferred: z.ZodOptional<z.ZodNumber>;
            commentState: z.ZodOptional<z.ZodObject<{
                comments: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    author: z.ZodString;
                    createdAt: z.ZodNumber;
                    updatedAt: z.ZodNullable<z.ZodNumber>;
                    url: z.ZodString;
                    markdown: z.ZodString;
                    truncated: z.ZodDefault<z.ZodBoolean>;
                    images: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                    }, z.core.$strip>>>;
                    authorId: z.ZodOptional<z.ZodString>;
                    bot: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                checkpoint: z.ZodObject<{
                    createdAt: z.ZodNumber;
                    ids: z.ZodArray<z.ZodString>;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    };
};
export type PluginMethod = keyof typeof pluginMethods;
type PluginSchemas = {
    [M in PluginMethod]: {
        params: z.ZodType<z.output<(typeof pluginMethods)[M]['params']>>;
        result: z.ZodType<z.output<(typeof pluginMethods)[M]['result']>>;
    };
};
export declare const pluginSchemas: PluginSchemas;
export type PluginParams<M extends PluginMethod> = z.output<(typeof pluginMethods)[M]['params']>;
export type PluginResult<M extends PluginMethod> = z.output<(typeof pluginMethods)[M]['result']>;
export declare const PluginCall: z.ZodObject<{
    type: z.ZodLiteral<"call">;
    id: z.ZodString;
    method: z.ZodEnum<{
        beforeTool: "beforeTool";
        checkinClaim: "checkinClaim";
        checkinInspect: "checkinInspect";
        command: "command";
        comment: "comment";
        comments: "comments";
        context: "context";
        envCredential: "envCredential";
        event: "event";
        fetch: "fetch";
        handshake: "handshake";
        image: "image";
        list: "list";
        login: "login";
        memoryRecall: "memoryRecall";
        memoryRemember: "memoryRemember";
        mention: "mention";
        normalizeKey: "normalizeKey";
        normalizeSettings: "normalizeSettings";
        page: "page";
        quota: "quota";
        schedule: "schedule";
        tool: "tool";
        transition: "transition";
        transitions: "transitions";
        view: "view";
    }>;
    params: z.ZodUnknown;
}, z.core.$strip>;
export declare const PluginAnswer: z.ZodObject<{
    type: z.ZodLiteral<"answer">;
    id: z.ZodString;
    value: z.ZodString;
}, z.core.$strip>;
export declare const PluginBrowserAnswer: z.ZodObject<{
    type: z.ZodLiteral<"browserResult">;
    id: z.ZodString;
    result: z.ZodOptional<z.ZodObject<{
        connected: z.ZodBoolean;
        tabId: z.ZodOptional<z.ZodString>;
        response: z.ZodOptional<z.ZodObject<{
            status: z.ZodNumber;
            headers: z.ZodRecord<z.ZodString, z.ZodString>;
            body: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    error: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const PluginMessage: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"browser">;
    id: z.ZodString;
    request: z.ZodDiscriminatedUnion<[z.ZodObject<{
        action: z.ZodLiteral<"open">;
        site: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        action: z.ZodLiteral<"status">;
        site: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        action: z.ZodLiteral<"disconnect">;
        site: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        action: z.ZodLiteral<"request">;
        site: z.ZodString;
        path: z.ZodString;
        origin: z.ZodOptional<z.ZodString>;
        timeoutMs: z.ZodOptional<z.ZodNumber>;
        method: z.ZodDefault<z.ZodEnum<{
            GET: "GET";
            POST: "POST";
        }>>;
        headers: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodString>>;
        bodyEncoding: z.ZodOptional<z.ZodEnum<{
            base64: "base64";
            text: "text";
        }>>;
        body: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>], "action">;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"host">;
    id: z.ZodString;
    method: z.ZodString;
    params: z.ZodUnknown;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"result">;
    id: z.ZodString;
    result: z.ZodUnknown;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"error">;
    id: z.ZodString;
    error: z.ZodObject<{
        code: z.ZodEnum<{
            "auth-failed": "auth-failed";
            "bad-query": "bad-query";
            forbidden: "forbidden";
            "invalid-settings": "invalid-settings";
            "login-cancelled": "login-cancelled";
            "login-timeout": "login-timeout";
            "not-configured": "not-configured";
            "not-found": "not-found";
            "request-failed": "request-failed";
            "response-too-large": "response-too-large";
        }>;
        message: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"prompt">;
    id: z.ZodString;
    prompt: z.ZodObject<{
        kind: z.ZodEnum<{
            secret: "secret";
            select: "select";
            text: "text";
        }>;
        label: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        hint: z.ZodOptional<z.ZodString>;
        placeholder: z.ZodOptional<z.ZodString>;
        defaultValue: z.ZodOptional<z.ZodString>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
        link: z.ZodOptional<z.ZodObject<{
            url: z.ZodString;
            label: z.ZodString;
            translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                hint: z.ZodOptional<z.ZodString>;
                placeholder: z.ZodOptional<z.ZodString>;
                error: z.ZodOptional<z.ZodString>;
                message: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
        error: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"notify">;
    notice: z.ZodObject<{
        message: z.ZodString;
        translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            hint: z.ZodOptional<z.ZodString>;
            placeholder: z.ZodOptional<z.ZodString>;
            error: z.ZodOptional<z.ZodString>;
            message: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        url: z.ZodOptional<z.ZodString>;
        code: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>], "type">;
export declare const MAX_PLUGIN_PAGE_BYTES: number;
export declare const PluginPageFiles: z.ZodObject<{
    version: z.ZodString;
    entry: z.ZodString;
    viewer: z.ZodOptional<z.ZodLiteral<true>>;
    files: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        base64: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginPageFiles = z.infer<typeof PluginPageFiles>;
export {};
