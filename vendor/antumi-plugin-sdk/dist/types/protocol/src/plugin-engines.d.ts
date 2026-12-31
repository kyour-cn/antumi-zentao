export declare const PLUGIN_INTERFACE_VERSION = "0.26.0";
export type PluginEngineFloor = {
    id: 'folder' | 'panelWhen' | 'memory' | 'bindsCredential' | 'requiredUnless' | 'checkins';
    since: string;
    name: string;
    declared: (contributes: unknown) => boolean;
};
export declare const PLUGIN_ENGINE_FLOORS: readonly PluginEngineFloor[];
export declare function enginesStartAt(range: string, since: string): boolean;
export declare function unmetEngineFloor(contributes: unknown, range: string): PluginEngineFloor | null;
