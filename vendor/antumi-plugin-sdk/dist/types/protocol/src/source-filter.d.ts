import { z } from 'zod';
import type { SourceIssue } from './source.js';
export declare const AutoInvestigationFilter: z.ZodObject<{
    types: z.ZodOptional<z.ZodArray<z.ZodString>>;
    priorities: z.ZodOptional<z.ZodArray<z.ZodString>>;
    statuses: z.ZodOptional<z.ZodArray<z.ZodString>>;
    titleIncludes: z.ZodOptional<z.ZodArray<z.ZodString>>;
    titleExcludes: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type AutoInvestigationFilter = z.infer<typeof AutoInvestigationFilter>;
export declare function isFilterSet(filter: AutoInvestigationFilter | undefined): boolean;
export declare function issuePassesFilter(filter: AutoInvestigationFilter | undefined, issue: Pick<SourceIssue, 'title' | 'status' | 'type' | 'typeId' | 'priority'>): boolean;
