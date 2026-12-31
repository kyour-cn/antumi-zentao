import { z } from 'zod';
export declare const PluginBrowserSite: z.ZodObject<{
    id: z.ZodString;
    origin: z.ZodString;
    requestOrigins: z.ZodOptional<z.ZodArray<z.ZodString>>;
    loginPath: z.ZodString;
}, z.core.$strip>;
export type PluginBrowserSite = z.infer<typeof PluginBrowserSite>;
export declare const PluginBrowserRequest: z.ZodDiscriminatedUnion<[z.ZodObject<{
    action: z.ZodLiteral<"open">;
    site: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    action: z.ZodLiteral<"status">;
    site: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    action: z.ZodLiteral<"disconnect">;
    site: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    action: z.ZodLiteral<"request">;
    site: z.ZodString;
    path: z.ZodString;
    origin: z.ZodOptional<z.ZodString>;
    timeoutMs: z.ZodOptional<z.ZodNumber>;
    method: z.ZodDefault<z.ZodEnum<{
        GET: "GET";
        POST: "POST";
    }>>;
    headers: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodString>>;
    bodyEncoding: z.ZodOptional<z.ZodEnum<{
        base64: "base64";
        text: "text";
    }>>;
    body: z.ZodOptional<z.ZodString>;
}, z.core.$strip>], "action">;
export type PluginBrowserRequest = z.input<typeof PluginBrowserRequest>;
export declare const PluginBrowserResponse: z.ZodObject<{
    status: z.ZodNumber;
    headers: z.ZodRecord<z.ZodString, z.ZodString>;
    body: z.ZodString;
}, z.core.$strip>;
export type PluginBrowserResponse = z.infer<typeof PluginBrowserResponse>;
export declare const PluginBrowserResult: z.ZodObject<{
    connected: z.ZodBoolean;
    tabId: z.ZodOptional<z.ZodString>;
    response: z.ZodOptional<z.ZodObject<{
        status: z.ZodNumber;
        headers: z.ZodRecord<z.ZodString, z.ZodString>;
        body: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type PluginBrowserResult = z.infer<typeof PluginBrowserResult>;
