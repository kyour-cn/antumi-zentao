import { z } from 'zod';
import { PluginSettingField } from './plugin-settings.js';
export declare const PluginViewId: z.ZodString;
export declare const PLUGIN_VIEW_SLOTS: readonly ['panel', 'overview'];
export declare const PLUGIN_VIEW_RENDERS: readonly ['declarative', 'frame'];
export declare const PluginPanelWhen: z.ZodObject<{
    source: z.ZodOptional<z.ZodObject<{
        providers: z.ZodOptional<z.ZodArray<z.ZodString>>;
        pullRequest: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginPanelWhen = z.infer<typeof PluginPanelWhen>;
export declare const PluginViewDeclaration: z.ZodObject<{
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
}, z.core.$strip>;
export type PluginViewDeclaration = z.infer<typeof PluginViewDeclaration>;
export declare const MAX_PLUGIN_VIEWS = 8;
export declare const PluginViewTarget: z.ZodObject<{
    kind: z.ZodEnum<{
        conversation: "conversation";
        task: "task";
    }>;
    id: z.ZodString;
}, z.core.$strip>;
export type PluginViewTarget = z.infer<typeof PluginViewTarget>;
export declare const PLUGIN_VIEW_TONES: readonly ['neutral', 'success', 'warning', 'danger'];
export type PluginViewTone = (typeof PLUGIN_VIEW_TONES)[number];
export declare const PLUGIN_VIEW_ICONS: readonly ['check', 'cross', 'warning', 'info', 'clock', 'play', 'pause', 'branch', 'commit', 'pull-request', 'issue', 'bug', 'file', 'folder', 'link', 'person', 'star', 'tag'];
export type PluginViewIcon = (typeof PLUGIN_VIEW_ICONS)[number];
export declare const PLUGIN_VIEW_LIMITS: {
    readonly nodes: 200;
    readonly depth: 4;
    readonly bytes: number;
    readonly listItems: 100;
    readonly title: 120;
    readonly text: 240;
    readonly markdown: 16000;
    readonly series: 8;
    readonly points: 200;
    readonly actions: 8;
    readonly fields: 32;
};
export declare const PLUGIN_CARD_LIMITS: {
    nodes: number;
    bytes: number;
    forms: false;
};
export declare const MAX_PLUGIN_CARD_FALLBACK = 500;
type Json = z.output<ReturnType<typeof z.json>>;
export type PluginViewAction = {
    label: string;
    command: string;
    args?: Record<string, Json>;
    tone?: PluginViewTone;
    confirm?: string;
};
export type PluginViewListItem = {
    title: string;
    subtitle?: string;
    badge?: {
        text: string;
        tone: PluginViewTone;
    };
    icon?: PluginViewIcon;
    actions?: PluginViewAction[];
};
type Leaf = {
    type: 'list';
    items: PluginViewListItem[];
    empty?: string;
} | {
    type: 'detail';
    markdown: string;
} | {
    type: 'stat';
    label: string;
    value: string;
    tone?: PluginViewTone;
} | {
    type: 'form';
    fields: PluginSettingField[];
    submit: PluginViewAction;
    values?: Record<string, string | boolean>;
} | {
    type: 'actions';
    actions: PluginViewAction[];
} | {
    type: 'progress';
    label?: string;
    value: number | null;
} | {
    type: 'chart';
    kind: 'line' | 'bar';
    series: {
        label: string;
        points: {
            x: string;
            y: number;
        }[];
    }[];
};
export type PluginViewNode = Leaf | {
    type: 'section';
    title?: string;
    children: PluginViewNode[];
};
export type PluginView = {
    title?: string;
    children: PluginViewNode[];
};
export type PluginViewShownNode = Leaf | {
    type: 'section';
    title?: string;
    children: PluginViewShownNode[];
} | {
    type: 'unsupported';
};
export type PluginViewShown = {
    title?: string;
    children: PluginViewShownNode[];
};
type Limits = {
    nodes: number;
    bytes: number;
    forms?: false;
};
export declare function pluginViewProblem(view: PluginView, limits?: Limits, commands?: ReadonlySet<string>): string | null;
export declare const PluginView: z.ZodType<PluginView>;
export declare const PluginCardView: z.ZodType<PluginView>;
export declare const PluginViewShown: z.ZodType<PluginViewShown>;
export declare const MAX_PLUGIN_BADGE_TEXT = 24;
export declare const MAX_PLUGIN_BADGES = 500;
export declare const PluginBadge: z.ZodObject<{
    plugin: z.ZodString;
    target: z.ZodObject<{
        kind: z.ZodEnum<{
            conversation: "conversation";
            task: "task";
        }>;
        id: z.ZodString;
    }, z.core.$strip>;
    text: z.ZodString;
    tone: z.ZodCatch<z.ZodEnum<{
        danger: "danger";
        neutral: "neutral";
        success: "success";
        warning: "warning";
    }>>;
    at: z.ZodNumber;
}, z.core.$strip>;
export type PluginBadge = z.infer<typeof PluginBadge>;
export declare const PluginBadgesChange: z.ZodObject<{
    set: z.ZodArray<z.ZodObject<{
        plugin: z.ZodString;
        target: z.ZodObject<{
            kind: z.ZodEnum<{
                conversation: "conversation";
                task: "task";
            }>;
            id: z.ZodString;
        }, z.core.$strip>;
        text: z.ZodString;
        tone: z.ZodCatch<z.ZodEnum<{
            danger: "danger";
            neutral: "neutral";
            success: "success";
            warning: "warning";
        }>>;
        at: z.ZodNumber;
    }, z.core.$strip>>;
    cleared: z.ZodArray<z.ZodObject<{
        plugin: z.ZodString;
        target: z.ZodObject<{
            kind: z.ZodEnum<{
                conversation: "conversation";
                task: "task";
            }>;
            id: z.ZodString;
        }, z.core.$strip>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginBadgesChange = z.infer<typeof PluginBadgesChange>;
export declare const PluginViewChanged: z.ZodObject<{
    plugin: z.ZodString;
    view: z.ZodString;
    target: z.ZodOptional<z.ZodObject<{
        kind: z.ZodEnum<{
            conversation: "conversation";
            task: "task";
        }>;
        id: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginViewChanged = z.infer<typeof PluginViewChanged>;
export declare const pluginViewHostMethods: {
    readonly 'ui.refresh': {
        readonly params: z.ZodObject<{
            view: z.ZodString;
            target: z.ZodOptional<z.ZodObject<{
                kind: z.ZodEnum<{
                    conversation: "conversation";
                    task: "task";
                }>;
                id: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{}, z.core.$strip>;
        readonly scope: null;
    };
    readonly 'ui.setBadge': {
        readonly params: z.ZodObject<{
            target: z.ZodObject<{
                kind: z.ZodEnum<{
                    conversation: "conversation";
                    task: "task";
                }>;
                id: z.ZodString;
            }, z.core.$strip>;
            text: z.ZodString;
            tone: z.ZodEnum<{
                danger: "danger";
                neutral: "neutral";
                success: "success";
                warning: "warning";
            }>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{}, z.core.$strip>;
        readonly scope: null;
    };
    readonly 'ui.clearBadge': {
        readonly params: z.ZodObject<{
            target: z.ZodObject<{
                kind: z.ZodEnum<{
                    conversation: "conversation";
                    task: "task";
                }>;
                id: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>;
        readonly result: z.ZodObject<{
            cleared: z.ZodBoolean;
        }, z.core.$strip>;
        readonly scope: null;
    };
    readonly 'chat.card': {
        readonly params: z.ZodObject<{
            conversationId: z.ZodString;
            view: z.ZodType<PluginView, unknown, z.core.$ZodTypeInternals<PluginView, unknown>>;
            fallback: z.ZodString;
        }, z.core.$strip>;
        readonly result: z.ZodDiscriminatedUnion<[z.ZodObject<{
            ok: z.ZodLiteral<true>;
            id: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            ok: z.ZodLiteral<false>;
            reason: z.ZodString;
            message: z.ZodString;
        }, z.core.$strip>], "ok">;
        readonly scope: 'conversations:send';
    };
};
export {};
