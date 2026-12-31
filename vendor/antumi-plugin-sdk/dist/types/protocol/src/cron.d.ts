type CronField = {
    values: number[];
    wildcard: boolean;
};
export type Cron = {
    minutes: CronField;
    hours: CronField;
    days: CronField;
    months: CronField;
    weekdays: CronField;
};
export declare const MAX_CRON_LENGTH = 256;
export declare function parseCron(expression: string): Cron | null;
export declare function cronOccurrence(cron: Cron, instant: number, direction: 1 | -1): number | null;
export {};
