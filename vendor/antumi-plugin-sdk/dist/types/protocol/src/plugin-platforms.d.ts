import { z } from 'zod';
export declare const PLUGIN_PLATFORMS: readonly ['windows', 'macos', 'linux'];
export declare const PluginPlatform: z.ZodEnum<{
    linux: "linux";
    macos: "macos";
    windows: "windows";
}>;
export type PluginPlatform = z.infer<typeof PluginPlatform>;
export declare const PluginPlatforms: z.ZodArray<z.ZodEnum<{
    linux: "linux";
    macos: "macos";
    windows: "windows";
}>>;
export declare const PLUGIN_PLATFORM_NAMES: Record<PluginPlatform, string>;
export declare function pluginPlatform(node: string): PluginPlatform | undefined;
export declare function pluginRunsOn(platforms: readonly PluginPlatform[] | undefined, platform: PluginPlatform | undefined): boolean;
