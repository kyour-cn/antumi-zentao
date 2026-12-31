import { z } from 'zod';
import type { McpServer } from './mcp.js';
export declare const MAX_PLUGIN_TOOLS = 16;
export declare const MAX_PLUGIN_TOOL_SCHEMA_BYTES: number;
export declare const MAX_PLUGIN_TOOL_ARGS_BYTES: number;
export declare const PLUGIN_TOOL_TEXT_LIMIT = 50000;
export declare const PluginToolName: z.ZodString;
export declare const PluginTool: z.ZodObject<{
    name: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    translations: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    inputSchema: z.ZodPreprocess<z.ZodRecord<z.ZodString, z.ZodJSONSchema>, unknown>;
    readOnly: z.ZodOptional<z.ZodLiteral<true>>;
}, z.core.$strip>;
export type PluginTool = z.infer<typeof PluginTool>;
export declare const PluginToolArgs: z.ZodPreprocess<z.ZodRecord<z.ZodString, z.ZodJSONSchema>, unknown>;
export type PluginToolArgs = z.infer<typeof PluginToolArgs>;
export declare const PluginToolResult: z.ZodObject<{
    text: z.ZodString;
    isError: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type PluginToolResult = z.infer<typeof PluginToolResult>;
export declare const PLUGIN_TOOLS_SERVER_NAME = "antumiPlugins";
export declare const PluginToolSpec: z.ZodObject<{
    name: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    inputSchema: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
    readOnly: z.ZodBoolean;
}, z.core.$strip>;
export type PluginToolSpec = z.infer<typeof PluginToolSpec>;
export declare const pluginToolsRecordName: (pluginId: string) => string;
export declare const pluginToolName: (pluginId: string, tool: string) => string;
export declare const PLUGIN_TOOLS_TRANSPORT: {
    type: 'stdio';
    command: string;
    args: string[];
    cwd: null;
    envKeys: never[];
};
export declare function isPluginToolsServer(server: Pick<McpServer, 'pluginId' | 'transport'>): boolean;
