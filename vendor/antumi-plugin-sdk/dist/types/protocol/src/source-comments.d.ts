import { z } from 'zod';
export declare const SourceCommentImage: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
}, z.core.$strip>;
export type SourceCommentImage = z.infer<typeof SourceCommentImage>;
export declare const SourceComment: z.ZodObject<{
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
}, z.core.$strip>;
export type SourceComment = z.infer<typeof SourceComment>;
export declare const CommentCheckpoint: z.ZodObject<{
    createdAt: z.ZodNumber;
    ids: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type CommentCheckpoint = z.infer<typeof CommentCheckpoint>;
export declare const SourceCommentState: z.ZodObject<{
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
}, z.core.$strip>;
export type SourceCommentState = z.infer<typeof SourceCommentState>;
export declare const SourceCommentPage: z.ZodObject<{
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
export type SourceCommentPage = z.infer<typeof SourceCommentPage>;
export declare const SourceCommentOptions: z.ZodObject<{
    checkpoint: z.ZodObject<{
        createdAt: z.ZodNumber;
        ids: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
    continuation: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type SourceCommentOptions = z.infer<typeof SourceCommentOptions>;
export declare const SourceUpdateTarget: z.ZodObject<{
    kind: z.ZodEnum<{
        conversation: "conversation";
        task: "task";
    }>;
    id: z.ZodString;
}, z.core.$strip>;
export type SourceUpdateTarget = z.infer<typeof SourceUpdateTarget>;
export declare const SourceDeliveryState: z.ZodEnum<{
    cancelled: "cancelled";
    failed: "failed";
    held: "held";
    prepared: "prepared";
    queued: "queued";
    submitted: "submitted";
    uncertain: "uncertain";
}>;
export declare const SourceDelivery: z.ZodObject<{
    id: z.ZodString;
    requestId: z.ZodString;
    target: z.ZodObject<{
        kind: z.ZodEnum<{
            conversation: "conversation";
            task: "task";
        }>;
        id: z.ZodString;
    }, z.core.$strip>;
    generation: z.ZodOptional<z.ZodString>;
    conversationId: z.ZodString;
    ref: z.ZodString;
    commentIds: z.ZodArray<z.ZodString>;
    imageIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    text: z.ZodString;
    state: z.ZodEnum<{
        cancelled: "cancelled";
        failed: "failed";
        held: "held";
        prepared: "prepared";
        queued: "queued";
        submitted: "submitted";
        uncertain: "uncertain";
    }>;
    error: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodNumber;
}, z.core.$strip>;
export type SourceDelivery = z.infer<typeof SourceDelivery>;
export declare const SourceDeliveryInfo: z.ZodObject<{
    id: z.ZodString;
    requestId: z.ZodString;
    target: z.ZodObject<{
        kind: z.ZodEnum<{
            conversation: "conversation";
            task: "task";
        }>;
        id: z.ZodString;
    }, z.core.$strip>;
    generation: z.ZodOptional<z.ZodString>;
    conversationId: z.ZodString;
    ref: z.ZodString;
    commentIds: z.ZodArray<z.ZodString>;
    imageIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    state: z.ZodEnum<{
        cancelled: "cancelled";
        failed: "failed";
        held: "held";
        prepared: "prepared";
        queued: "queued";
        submitted: "submitted";
        uncertain: "uncertain";
    }>;
    error: z.ZodNullable<z.ZodString>;
    createdAt: z.ZodNumber;
}, z.core.$strip>;
export type SourceDeliveryInfo = z.infer<typeof SourceDeliveryInfo>;
export declare const SourceUpdateSummary: z.ZodObject<{
    revision: z.ZodString;
    target: z.ZodObject<{
        kind: z.ZodEnum<{
            conversation: "conversation";
            task: "task";
        }>;
        id: z.ZodString;
    }, z.core.$strip>;
    watching: z.ZodBoolean;
    active: z.ZodBoolean;
    supported: z.ZodBoolean;
    unread: z.ZodNumber;
    pending: z.ZodNumber;
    through: z.ZodNumber;
    refreshedAt: z.ZodNullable<z.ZodNumber>;
    refreshing: z.ZodBoolean;
    problem: z.ZodNullable<z.ZodString>;
    sendBlocker: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type SourceUpdateSummary = z.infer<typeof SourceUpdateSummary>;
export declare const SourceUpdates: z.ZodObject<{
    summary: z.ZodObject<{
        revision: z.ZodString;
        target: z.ZodObject<{
            kind: z.ZodEnum<{
                conversation: "conversation";
                task: "task";
            }>;
            id: z.ZodString;
        }, z.core.$strip>;
        watching: z.ZodBoolean;
        active: z.ZodBoolean;
        supported: z.ZodBoolean;
        unread: z.ZodNumber;
        pending: z.ZodNumber;
        through: z.ZodNumber;
        refreshedAt: z.ZodNullable<z.ZodNumber>;
        refreshing: z.ZodBoolean;
        problem: z.ZodNullable<z.ZodString>;
        sendBlocker: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>;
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
        sequence: z.ZodNumber;
        pending: z.ZodBoolean;
    }, z.core.$strip>>;
    next: z.ZodNullable<z.ZodNumber>;
    deliveries: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        requestId: z.ZodString;
        target: z.ZodObject<{
            kind: z.ZodEnum<{
                conversation: "conversation";
                task: "task";
            }>;
            id: z.ZodString;
        }, z.core.$strip>;
        generation: z.ZodOptional<z.ZodString>;
        conversationId: z.ZodString;
        ref: z.ZodString;
        commentIds: z.ZodArray<z.ZodString>;
        imageIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        state: z.ZodEnum<{
            cancelled: "cancelled";
            failed: "failed";
            held: "held";
            prepared: "prepared";
            queued: "queued";
            submitted: "submitted";
            uncertain: "uncertain";
        }>;
        error: z.ZodNullable<z.ZodString>;
        createdAt: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type SourceUpdates = z.infer<typeof SourceUpdates>;
