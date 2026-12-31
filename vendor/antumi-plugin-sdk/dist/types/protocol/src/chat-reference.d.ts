import { z } from 'zod';
export declare const PastedTextOrigin: z.ZodObject<{
    plugin: z.ZodString;
    title: z.ZodString;
    source: z.ZodOptional<z.ZodString>;
    item: z.ZodOptional<z.ZodString>;
    url: z.ZodOptional<z.ZodString>;
    context: z.ZodOptional<z.ZodLiteral<true>>;
    memory: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strip>;
export type PastedTextOrigin = z.infer<typeof PastedTextOrigin>;
export declare const ChatReferenceTarget: z.ZodDiscriminatedUnion<[z.ZodObject<{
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
export type ChatReferenceTarget = z.infer<typeof ChatReferenceTarget>;
export declare const ChatReference: z.ZodObject<{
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
}, z.core.$strip>;
export type ChatReference = z.infer<typeof ChatReference>;
export declare function hasLeadingChatReference(text: string, references?: readonly ChatReference[]): boolean;
export declare function validChatReferences(text: string, references?: readonly ChatReference[]): ChatReference[];
export declare function shiftChatReferences(before: string, after: string, references: readonly ChatReference[]): ChatReference[];
export declare function chatReferencesIn(text: string, slice: string, references?: readonly ChatReference[]): ChatReference[];
export declare function chatReferencesFor(text: string, message: string, references?: readonly ChatReference[]): ChatReference[];
