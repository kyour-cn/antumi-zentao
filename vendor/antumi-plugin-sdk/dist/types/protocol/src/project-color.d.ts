import { z } from 'zod';
export declare const PROJECT_COLORS: readonly ['blue', 'green', 'teal', 'yellow', 'orange', 'red', 'pink', 'purple'];
export declare const ProjectColor: z.ZodEnum<{
    blue: "blue";
    green: "green";
    orange: "orange";
    pink: "pink";
    purple: "purple";
    red: "red";
    teal: "teal";
    yellow: "yellow";
}>;
export type ProjectColor = z.infer<typeof ProjectColor>;
export declare const ProjectColors: z.ZodRecord<z.ZodString, z.ZodEnum<{
    blue: "blue";
    green: "green";
    orange: "orange";
    pink: "pink";
    purple: "purple";
    red: "red";
    teal: "teal";
    yellow: "yellow";
}>>;
export type ProjectColors = z.infer<typeof ProjectColors>;
export declare function projectColorKey(path: string): string;
export declare function defaultProjectColor(path: string): ProjectColor;
export declare function projectColor(path: string, overrides: Readonly<Record<string, ProjectColor>>): ProjectColor;
export declare function normalizeProjectColors(colors: Readonly<Record<string, ProjectColor>>): Record<string, ProjectColor>;
export declare function sameProjectColors(a: Readonly<Record<string, ProjectColor>>, b: Readonly<Record<string, ProjectColor>>): boolean;
