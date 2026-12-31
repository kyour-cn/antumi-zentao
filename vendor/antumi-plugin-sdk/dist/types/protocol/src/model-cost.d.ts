import { z } from 'zod';
export declare const ModelTokens: z.ZodObject<{
    model: z.ZodNullable<z.ZodString>;
    input: z.ZodNumber;
    output: z.ZodNumber;
    cacheRead: z.ZodNullable<z.ZodNumber>;
    cacheWrite: z.ZodNullable<z.ZodNumber>;
    cacheWrite1h: z.ZodNullable<z.ZodNumber>;
    costUsd: z.ZodNullable<z.ZodNumber>;
    requestInputs: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
}, z.core.$strip>;
export type ModelTokens = z.infer<typeof ModelTokens>;
export declare const ModelMetering: z.ZodObject<{
    models: z.ZodArray<z.ZodObject<{
        model: z.ZodNullable<z.ZodString>;
        input: z.ZodNumber;
        output: z.ZodNumber;
        cacheRead: z.ZodNullable<z.ZodNumber>;
        cacheWrite: z.ZodNullable<z.ZodNumber>;
        cacheWrite1h: z.ZodNullable<z.ZodNumber>;
        costUsd: z.ZodNullable<z.ZodNumber>;
        requestInputs: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
    }, z.core.$strip>>;
    calls: z.ZodNullable<z.ZodNumber>;
    callsEstimated: z.ZodBoolean;
    reportedCostUsd: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>;
export type ModelMetering = z.infer<typeof ModelMetering>;
export declare const TokenRates: z.ZodObject<{
    input: z.ZodNumber;
    output: z.ZodNumber;
    cacheRead: z.ZodNumber;
    cacheWrite: z.ZodNumber;
    cacheWrite1h: z.ZodNumber;
}, z.core.$strip>;
export type TokenRates = z.infer<typeof TokenRates>;
export declare const ModelPrice: z.ZodObject<{
    model: z.ZodString;
    updatedAt: z.ZodString;
    source: z.ZodString;
    validFrom: z.ZodString;
    validUntil: z.ZodOptional<z.ZodString>;
    rates: z.ZodObject<{
        input: z.ZodNumber;
        output: z.ZodNumber;
        cacheRead: z.ZodNumber;
        cacheWrite: z.ZodNumber;
        cacheWrite1h: z.ZodNumber;
    }, z.core.$strip>;
    longContext: z.ZodOptional<z.ZodObject<{
        above: z.ZodNumber;
        rates: z.ZodObject<{
            input: z.ZodNumber;
            output: z.ZodNumber;
            cacheRead: z.ZodNumber;
            cacheWrite: z.ZodNumber;
            cacheWrite1h: z.ZodNumber;
        }, z.core.$strip>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type ModelPrice = z.infer<typeof ModelPrice>;
export declare const CostBaseline: z.ZodObject<{
    model: z.ZodNullable<z.ZodString>;
    context: z.ZodNullable<z.ZodNumber>;
    price: z.ZodNullable<z.ZodObject<{
        model: z.ZodString;
        updatedAt: z.ZodString;
        source: z.ZodString;
        validFrom: z.ZodString;
        validUntil: z.ZodOptional<z.ZodString>;
        rates: z.ZodObject<{
            input: z.ZodNumber;
            output: z.ZodNumber;
            cacheRead: z.ZodNumber;
            cacheWrite: z.ZodNumber;
            cacheWrite1h: z.ZodNumber;
        }, z.core.$strip>;
        longContext: z.ZodOptional<z.ZodObject<{
            above: z.ZodNumber;
            rates: z.ZodObject<{
                input: z.ZodNumber;
                output: z.ZodNumber;
                cacheRead: z.ZodNumber;
                cacheWrite: z.ZodNumber;
                cacheWrite1h: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type CostBaseline = z.infer<typeof CostBaseline>;
export declare const SmallModelKind: z.ZodEnum<{
    commitMessage: "commitMessage";
    danmaku: "danmaku";
    helper: "helper";
    memory: "memory";
    promptEnhance: "promptEnhance";
    pullRequest: "pullRequest";
    title: "title";
    translation: "translation";
}>;
export type SmallModelKind = z.infer<typeof SmallModelKind>;
export declare const SmallModelCost: z.ZodObject<{
    costUsd: z.ZodNullable<z.ZodNumber>;
    savedUsd: z.ZodNullable<z.ZodNumber>;
    modelDifferenceUsd: z.ZodNullable<z.ZodNumber>;
    contextSavedUsd: z.ZodNullable<z.ZodNumber>;
    baseline: z.ZodObject<{
        model: z.ZodNullable<z.ZodString>;
        context: z.ZodNullable<z.ZodNumber>;
        price: z.ZodNullable<z.ZodObject<{
            model: z.ZodString;
            updatedAt: z.ZodString;
            source: z.ZodString;
            validFrom: z.ZodString;
            validUntil: z.ZodOptional<z.ZodString>;
            rates: z.ZodObject<{
                input: z.ZodNumber;
                output: z.ZodNumber;
                cacheRead: z.ZodNumber;
                cacheWrite: z.ZodNumber;
                cacheWrite1h: z.ZodNumber;
            }, z.core.$strip>;
            longContext: z.ZodOptional<z.ZodObject<{
                above: z.ZodNumber;
                rates: z.ZodObject<{
                    input: z.ZodNumber;
                    output: z.ZodNumber;
                    cacheRead: z.ZodNumber;
                    cacheWrite: z.ZodNumber;
                    cacheWrite1h: z.ZodNumber;
                }, z.core.$strip>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    calls: z.ZodNullable<z.ZodNumber>;
    callsEstimated: z.ZodBoolean;
    prices: z.ZodArray<z.ZodObject<{
        model: z.ZodString;
        updatedAt: z.ZodString;
        source: z.ZodString;
        validFrom: z.ZodString;
        validUntil: z.ZodOptional<z.ZodString>;
        rates: z.ZodObject<{
            input: z.ZodNumber;
            output: z.ZodNumber;
            cacheRead: z.ZodNumber;
            cacheWrite: z.ZodNumber;
            cacheWrite1h: z.ZodNumber;
        }, z.core.$strip>;
        longContext: z.ZodOptional<z.ZodObject<{
            above: z.ZodNumber;
            rates: z.ZodObject<{
                input: z.ZodNumber;
                output: z.ZodNumber;
                cacheRead: z.ZodNumber;
                cacheWrite: z.ZodNumber;
                cacheWrite1h: z.ZodNumber;
            }, z.core.$strip>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    completed: z.ZodBoolean;
}, z.core.$strip>;
export type SmallModelCost = z.infer<typeof SmallModelCost>;
export declare const SmallModelTotals: z.ZodObject<{
    count: z.ZodNumber;
    tokens: z.ZodNumber;
    measured: z.ZodNumber;
    priced: z.ZodNumber;
    estimated: z.ZodNumber;
    costUsd: z.ZodNullable<z.ZodNumber>;
    savedUsd: z.ZodNullable<z.ZodNumber>;
}, z.core.$strip>;
export type SmallModelTotals = z.infer<typeof SmallModelTotals>;
export declare const SmallModelStats: z.ZodObject<{
    current: z.ZodObject<{
        count: z.ZodNumber;
        tokens: z.ZodNumber;
        measured: z.ZodNumber;
        priced: z.ZodNumber;
        estimated: z.ZodNumber;
        costUsd: z.ZodNullable<z.ZodNumber>;
        savedUsd: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
    previous: z.ZodObject<{
        count: z.ZodNumber;
        tokens: z.ZodNumber;
        measured: z.ZodNumber;
        priced: z.ZodNumber;
        estimated: z.ZodNumber;
        costUsd: z.ZodNullable<z.ZodNumber>;
        savedUsd: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
    kinds: z.ZodArray<z.ZodObject<{
        count: z.ZodNumber;
        tokens: z.ZodNumber;
        measured: z.ZodNumber;
        priced: z.ZodNumber;
        estimated: z.ZodNumber;
        costUsd: z.ZodNullable<z.ZodNumber>;
        savedUsd: z.ZodNullable<z.ZodNumber>;
        kind: z.ZodEnum<{
            commitMessage: "commitMessage";
            danmaku: "danmaku";
            helper: "helper";
            memory: "memory";
            promptEnhance: "promptEnhance";
            pullRequest: "pullRequest";
            title: "title";
            translation: "translation";
        }>;
    }, z.core.$strip>>;
    plugins: z.ZodOptional<z.ZodArray<z.ZodObject<{
        count: z.ZodNumber;
        tokens: z.ZodNumber;
        measured: z.ZodNumber;
        priced: z.ZodNumber;
        estimated: z.ZodNumber;
        costUsd: z.ZodNullable<z.ZodNumber>;
        savedUsd: z.ZodNullable<z.ZodNumber>;
        plugin: z.ZodString;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type SmallModelStats = z.infer<typeof SmallModelStats>;
export declare const meteringTokens: (usage: ModelMetering) => number;
export declare function ratesAt(price: ModelPrice, input: number): TokenRates;
export declare function tokenCost(usage: ModelTokens, price: ModelPrice, context?: number): number | null;
