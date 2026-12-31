import { z } from 'zod';
export declare const UiLocale: z.ZodEnum<{
    en: "en";
    "zh-CN": "zh-CN";
}>;
export type UiLocale = z.infer<typeof UiLocale>;
export declare function isCanonicalLanguage(tag: string): boolean;
export declare const InterfaceLanguage: z.ZodString;
export type InterfaceLanguage = z.infer<typeof InterfaceLanguage>;
export declare const MAX_TRANSLATION_LANGUAGES = 16;
export declare function translationsOf<T extends z.ZodType>(text: T): z.ZodRecord<z.ZodString, T>;
export declare const TextTranslations: z.ZodRecord<z.ZodString, z.ZodObject<{
    label: z.ZodOptional<z.ZodString>;
    hint: z.ZodOptional<z.ZodString>;
    placeholder: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodString>;
    message: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
export type TextTranslations = z.infer<typeof TextTranslations>;
export declare function translationFor<T extends object>(translations: Readonly<Record<string, T | undefined>> | undefined, language: string): T | undefined;
export declare function translatedText<T extends {
    translations?: Readonly<Record<string, object | undefined>>;
}>(value: T, language: string): T;
export declare function resolveUiLocale(preference: UiLocale | 'system', languages?: readonly string[]): UiLocale;
