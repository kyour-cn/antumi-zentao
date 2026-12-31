import { z } from 'zod';
import type { ChatCommand } from './chat.js';
export declare const PRODUCT_HELP_SKILL = "antumi-help";
export declare function commandOf(text: string): {
    name: string;
    args: string;
} | null;
export declare function commandMatches(command: Pick<ChatCommand, 'name' | 'argumentMode'>, input: {
    name: string;
    args: string;
}): boolean;
export declare const MAX_CHAT_COMMANDS = 200;
export declare const MAX_PINNED_CHAT_COMMANDS = 3;
export declare const CHAT_COMMAND_ARGUMENTS = "$ARGUMENTS";
export declare const ChatCommandFields: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
    prompt: z.ZodString;
    projectPath: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export declare const SavedChatCommand: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodString;
    prompt: z.ZodString;
    projectPath: z.ZodNullable<z.ZodString>;
    id: z.ZodString;
    createdAt: z.ZodNumber;
    pinnedAt: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    pluginId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    run: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type SavedChatCommand = z.infer<typeof SavedChatCommand>;
