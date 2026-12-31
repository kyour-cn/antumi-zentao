import { z } from 'zod';
export declare const PLUGIN_SETTING_TYPES: readonly ['text', 'url', 'textarea', 'select', 'boolean', 'secret'];
export declare const PluginSettingKey: z.ZodString;
export declare const PluginSettingField: z.ZodObject<{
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
}, z.core.$strip>;
export type PluginSettingField = z.infer<typeof PluginSettingField>;
export declare const PluginSettingValue: z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>;
export type PluginSettingValue = z.infer<typeof PluginSettingValue>;
export declare function unlessProblem(fields: readonly PluginSettingField[]): string | null;
export declare function acceptsValue(field: PluginSettingField, value: PluginSettingValue): boolean;
export declare function pluginSettingValues(fields: readonly PluginSettingField[], saved: Readonly<Record<string, PluginSettingValue>>): Record<string, PluginSettingValue>;
export declare function changedBindings(fields: readonly PluginSettingField[], before: Readonly<Record<string, PluginSettingValue>>, after: Readonly<Record<string, PluginSettingValue>>): string[];
export declare function settingRequired(field: PluginSettingField, values: Readonly<Record<string, PluginSettingValue>>, secrets: ReadonlySet<string>): boolean;
export declare function missingSettings(fields: readonly PluginSettingField[], values: Readonly<Record<string, PluginSettingValue>>, secrets: ReadonlySet<string>): string[];
export declare const PluginSettingsState: z.ZodObject<{
    fields: z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>;
    values: z.ZodRecord<z.ZodString, z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>;
    secrets: z.ZodRecord<z.ZodString, z.ZodBoolean>;
}, z.core.$strip>;
export type PluginSettingsState = z.infer<typeof PluginSettingsState>;
export declare const PluginSettingsChange: z.ZodRecord<z.ZodString, z.ZodNullable<z.ZodUnion<readonly [z.ZodString, z.ZodBoolean]>>>;
export type PluginSettingsChange = z.infer<typeof PluginSettingsChange>;
