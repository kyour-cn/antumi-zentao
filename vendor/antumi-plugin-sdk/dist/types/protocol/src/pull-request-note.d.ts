import { z } from 'zod';
export declare const PULL_REQUEST_HOSTS: readonly ['github', 'gitlab', 'cnb'];
export declare const PullRequestHostKind: z.ZodEnum<{
    cnb: "cnb";
    github: "github";
    gitlab: "gitlab";
}>;
export type PullRequestHostKind = z.infer<typeof PullRequestHostKind>;
export declare const PullRequestPause: z.ZodEnum<{
    comments: "comments";
    fixes: "fixes";
    "others-pushed": "others-pushed";
    undelivered: "undelivered";
}>;
export type PullRequestPause = z.infer<typeof PullRequestPause>;
export declare const PullRequestNote: z.ZodObject<{
    number: z.ZodNumber;
    host: z.ZodEnum<{
        cnb: "cnb";
        github: "github";
        gitlab: "gitlab";
    }>;
    url: z.ZodString;
    event: z.ZodEnum<{
        "checks-failed": "checks-failed";
        "checks-passed": "checks-passed";
        closed: "closed";
        comments: "comments";
        conflict: "conflict";
        merged: "merged";
        paused: "paused";
        "push-failed": "push-failed";
        pushed: "pushed";
    }>;
    count: z.ZodNumber;
    names: z.ZodArray<z.ZodString>;
    paused: z.ZodOptional<z.ZodEnum<{
        comments: "comments";
        fixes: "fixes";
        "others-pushed": "others-pushed";
        undelivered: "undelivered";
    }>>;
}, z.core.$strip>;
export type PullRequestNote = z.infer<typeof PullRequestNote>;
export declare const PULL_REQUEST_WATCH_PREFIX = "pr-watch:";
export declare function pullRequestNoteText({ number, host, event, count, names, paused }: PullRequestNote): string;
