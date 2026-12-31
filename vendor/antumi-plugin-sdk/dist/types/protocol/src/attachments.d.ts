import type { UiLocale } from './localization.js';
import { z } from 'zod';
export declare const ATTACHMENT_ID_PATTERN: RegExp;
export declare const AttachmentId: z.ZodString;
export declare const MAX_ATTACHMENT_BYTES: number;
export declare const ATTACHMENT_CHUNK_BYTES: number;
export declare const MAX_TASK_IMAGES = 20;
export declare const MAX_CHAT_IMAGES = 100;
export declare const UNMEASURED_CHAT_IMAGES = 20;
export declare const DEFAULT_CHAT_IMAGES = 10;
export declare const MAX_CHAT_IMAGES_BYTES: number;
export declare const MAX_CHAT_FILES = 10;
export declare const MAX_IMAGE_NAME_LENGTH = 120;
export declare const IMAGE_MIME_TYPES: readonly ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
export declare const Base64Chunk: z.ZodString;
export declare const AttachmentInfo: z.ZodObject<{
    id: z.ZodString;
    mime: z.ZodEnum<{
        "image/gif": "image/gif";
        "image/jpeg": "image/jpeg";
        "image/png": "image/png";
        "image/webp": "image/webp";
    }>;
    size: z.ZodNumber;
    width: z.ZodNumber;
    height: z.ZodNumber;
}, z.core.$strip>;
export type AttachmentInfo = z.infer<typeof AttachmentInfo>;
export declare const TaskImage: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    width: z.ZodNumber;
    height: z.ZodNumber;
}, z.core.$strip>;
export type TaskImage = z.infer<typeof TaskImage>;
export declare const ImageRef: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
}, z.core.$strip>;
export declare function imageLabel(image: Pick<TaskImage, 'name'>, index: number, locale?: UiLocale): string;
