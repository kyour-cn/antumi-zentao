import {
  MAX_PLUGIN_STORAGE_BYTES,
  PLUGIN_EVENT_DATA,
  PLUGIN_HOST_FEATURE,
  PLUGIN_HOST_UNSAID_METHODS,
  PLUGIN_PROTOCOL_VERSION,
  PLUGIN_VIEW_LIMITS,
  PluginBrowserResult,
  PluginCommandArgs,
  PluginHostError,
  PluginManifest,
  PluginMentionResolved,
  PluginMentionResults,
  PluginMessage,
  SourceError,
  acceptsValue,
  isPluginHostMethod,
  pluginHostSchemas,
  pluginJsonBytes,
  pluginRuntime,
  pluginSchemas,
  pluginSettingValues,
  pluginViewProblem,
  resolveUiLocale
} from "./chunk-NODUGJFD.js";

// src/testing.ts
import os from "node:os";
import path from "node:path";

// ../protocol/src/plugin-access-scope-text.ts
var PLUGIN_ACCESS_SCOPE_TEXT = {
  "tasks:read": { zh: "\u8BFB\u53D6\u4EFB\u52A1", en: "Read tasks" },
  "tasks:write": { zh: "\u521B\u5EFA\u548C\u542F\u52A8\u4EFB\u52A1", en: "Create and start tasks" },
  "conversations:read": { zh: "\u8BFB\u53D6\u4F1A\u8BDD\u5217\u8868\u548C\u72B6\u6001", en: "Read the conversation list and status" },
  "conversations:content": { zh: "\u8BFB\u53D6\u4F1A\u8BDD\u5185\u5BB9", en: "Read conversation content" },
  "conversations:send": { zh: "\u5411\u667A\u80FD\u4F53\u53D1\u6D88\u606F\uFF0C\u8BA9\u5B83\u6267\u884C\u64CD\u4F5C", en: "Message agents, which can then act" },
  "tools:refuse": { zh: "\u62E6\u4E0B\u667A\u80FD\u4F53\u7684\u64CD\u4F5C", en: "Block what agents are about to do" },
  "workspace:read": { zh: "\u8BFB\u53D6\u4EE3\u7801\u6539\u52A8\u548C PR", en: "Read code changes and pull requests" },
  "sources:read": { zh: "\u8BFB\u53D6\u4EFB\u52A1\u6765\u6E90\u7684\u4E8B\u9879", en: "Read items from task sources" },
  "agents:read": { zh: "\u8BFB\u53D6\u667A\u80FD\u4F53\u914D\u7F6E", en: "Read agent configuration" },
  "usage:read": { zh: "\u8BFB\u53D6\u7528\u91CF", en: "Read usage" },
  "routines:run": { zh: "\u8FD0\u884C\u4F8B\u7A0B", en: "Run routines" },
  "model:quick": { zh: "\u4F7F\u7528\u4F60\u7684\u6A21\u578B\u989D\u5EA6", en: "Use your model quota" },
  "notify": { zh: "\u53D1\u9001\u901A\u77E5", en: "Send notifications" },
  "conversations:manage": { zh: "\u5F52\u6863\u3001\u6539\u540D\u548C\u4E2D\u65AD\u4F1A\u8BDD", en: "Archive, rename and interrupt conversations" },
  "tasks:edit": { zh: "\u4FEE\u6539\u8FD8\u6CA1\u5F00\u59CB\u7684\u4EFB\u52A1", en: "Edit tasks that have not started" },
  "composer:draft": { zh: "\u8BFB\u53D6\u548C\u6539\u5199\u4F60\u8FD8\u6CA1\u53D1\u51FA\u7684\u6D88\u606F", en: "Read and rewrite the message you have not sent" },
  "pullRequests:read": { zh: "\u8BFB\u53D6\u4F60\u7684\u4EE3\u7801\u5E73\u53F0\u8D26\u53F7\u80FD\u770B\u5230\u7684\u4EFB\u4F55 PR", en: "Read any pull request your code host accounts can see" }
};
function pluginAccessScopeText(scope, locale) {
  return PLUGIN_ACCESS_SCOPE_TEXT[scope][locale === "en" ? "en" : "zh"];
}

// src/testing.ts
var pluginHostMethodNames = Object.keys(pluginHostSchemas).filter(isPluginHostMethod);
var { nextTick } = process;
var wire = (value) => JSON.parse(JSON.stringify(value));
function testPlugin(options) {
  const { answers, browser, signal, hostMethods = pluginHostMethodNames } = options;
  const manifest = PluginManifest.parse(options.manifest);
  const context = callContext(manifest, options);
  const calls = [];
  const storage = /* @__PURE__ */ new Map();
  const host = fakeHost(manifest, { ...storageAnswers(storage), ...answers }, new Set(hostMethods === "unsaid" ? PLUGIN_HOST_UNSAID_METHODS : hostMethods === "none" ? [] : hostMethods));
  const run = (method, params) => new Promise((resolve, reject) => {
    const call = { type: "call", id: "call", method, params: pluginSchemas[method].params.parse({ ...params, context }) };
    let cause;
    const stop = (error) => {
      reject(error);
      runtime.close();
    };
    const cancel = () => stop(new SourceError("request-failed", "\u63D2\u4EF6\u8C03\u7528\u5DF2\u53D6\u6D88"));
    const reply = (message) => nextTick(() => {
      runtime.receive(wire(message)).catch(stop);
    });
    const runtime = pluginRuntime(options, {
      failed: (error) => {
        cause = error;
      },
      broken: () => stop(new Error("The plugin runtime refused a message from the test host")),
      send(sent) {
        const message = PluginMessage.parse(wire(sent));
        if (message.type === "host") {
          calls.push({ method: message.method, params: message.params });
          host(message.method, message.params).then((answer) => reply({ type: "hostResult", id: message.id, ...answer }), stop);
        } else if (message.type === "browser") {
          if (!browser) {
            stop(new Error("The plugin used context.browser: give testPlugin a browser"));
            return;
          }
          const answer = (outcome) => reply({ type: "browserResult", id: message.id, ...outcome });
          Promise.resolve().then(() => browser(message.request)).then(
            (result) => answer({ result: PluginBrowserResult.parse(result) }),
            (error) => answer({ error: error instanceof Error ? error.message : String(error) })
          ).catch(stop);
        } else if (message.type === "error") {
          const told = cause instanceof SourceError ? cause : new SourceError(message.error.code, message.error.message);
          if (told !== cause) told.cause = cause;
          stop(told);
        } else if (message.type === "result" && message.id === call.id) {
          resolve(pluginSchemas[method].result.parse(message.result));
          runtime.close();
        }
      }
    });
    if (signal?.aborted) {
      cancel();
      return;
    }
    signal?.addEventListener("abort", cancel, { once: true });
    const hello = { type: "call", id: "hello", method: "handshake", params: { protocolVersion: PLUGIN_PROTOCOL_VERSION, features: ["browser-sessions", "browser-binary", ...hostMethods === "none" ? [] : [PLUGIN_HOST_FEATURE]], ...typeof hostMethods === "string" ? {} : { hostMethods: [...hostMethods] } } };
    runtime.receive(hello).then(() => runtime.receive(wire(call))).catch(stop).finally(() => signal?.removeEventListener("abort", cancel));
  });
  const readsConversations = manifest.access?.antumi.some((grant) => grant.scope === "conversations:read");
  const said = ({ text, conversationId, at = Date.now(), project }) => ({ text, at, ...readsConversations ? { conversationId, project } : {} });
  return {
    calls,
    storage,
    async event(name, data, at = Date.now()) {
      const schema = PLUGIN_EVENT_DATA[name];
      await run("event", { events: [{ name, at, data: schema.parse(data) }] });
    },
    async schedule(id) {
      await run("schedule", { id });
    },
    command: async (id, args) => run("command", { id, ...args ? { args: PluginCommandArgs.parse(args) } : {} }),
    page: async (page, method, params = null) => (await run("page", { page, method, params })).result,
    async view(id, target) {
      const view = await run("view", { id, target });
      const problem = pluginViewProblem(view, PLUGIN_VIEW_LIMITS, new Set(manifest.contributes.commands?.map((command) => command.id)));
      if (problem) throw new SourceError("request-failed", `\u63D2\u4EF6\u8FD4\u56DE\u7684\u89C6\u56FE\u65E0\u6548\uFF1A${problem}`);
      return view;
    },
    searchMentions: async (source, query, conversationId) => PluginMentionResults.parse(await run("mention", { action: "search", source, query, conversationId })).items,
    resolveMention: async (source, item, conversationId) => PluginMentionResolved.parse(await run("mention", { action: "resolve", source, item, conversationId })),
    promptContext: async (message) => run("context", message),
    recall: async (message) => run("memoryRecall", said(message)),
    remember: async (message) => {
      await run("memoryRemember", said(message));
    },
    beforeTool: async (call) => run("beforeTool", call),
    quota: async (id) => run("quota", { id }),
    inspectCheckin: async (id) => run("checkinInspect", { id }),
    claimCheckin: async (id, claim) => run("checkinClaim", { attemptId: crypto.randomUUID(), ...claim, id }),
    tool: async (name, args = {}, conversationId) => run("tool", { name, args, ...readsConversations ? { conversationId } : {} })
  };
}
function callContext(manifest, { settings = {}, secrets = {}, locale = "zh-CN", dataDir }) {
  const fields = manifest.contributes.settings ?? [];
  for (const [key, value] of Object.entries(settings)) {
    const field = fields.find((each) => each.key === key && each.type !== "secret");
    if (!field) throw new Error(`The manifest declares no setting ${key} (a secret goes in secrets)`);
    if (!acceptsValue(field, value)) throw new Error(`Setting ${key} cannot hold ${JSON.stringify(value)}`);
  }
  for (const key of Object.keys(secrets)) if (!fields.some((field) => field.key === key && field.type === "secret")) throw new Error(`The manifest declares no secret ${key}`);
  return {
    settings: pluginSettingValues(fields, settings),
    secrets,
    locale: resolveUiLocale("system", [locale]),
    language: locale,
    dataDir: dataDir ?? path.join(os.tmpdir(), "give-testPlugin-a-dataDir")
  };
}
function fakeHost(manifest, answers, has) {
  const answered = async (method, raw) => {
    const schemas = pluginHostSchemas[method];
    const answer = answers[method];
    if (!answer) throw new Error(`The plugin called ${method}, which the test does not answer: add '${method}' to testPlugin's answers`);
    let given;
    try {
      given = await answer(schemas.params.parse(raw));
    } catch (error) {
      if (error instanceof PluginHostError) return refusal(error.code, error.message);
      throw error;
    }
    const result = schemas.result.safeParse(given);
    if (!result.success) throw new Error(`The test's answer to ${method} is not one Antumi gives: ${result.error.issues.map((issue) => `${issue.path.join(".") || "result"}: ${issue.message}`).join("; ")}`);
    return { result: result.data };
  };
  return async (method, params) => {
    if (!isPluginHostMethod(method) || !has.has(method)) return refusal("unknown-method", `Antumi \u6CA1\u6709\u5BBF\u4E3B\u65B9\u6CD5 ${method}`);
    const { scope } = pluginHostSchemas[method];
    if (!manifest.access) return refusal("access-denied", "\u63D2\u4EF6\u6CA1\u6709\u58F0\u660E\u8BBF\u95EE\u6E05\u5355");
    if (scope && !manifest.access.antumi.some((grant) => grant.scope === scope)) return refusal("access-denied", `\u63D2\u4EF6\u6CA1\u6709\u5728\u8BBF\u95EE\u6E05\u5355\u91CC\u58F0\u660E\u300C${pluginAccessScopeText(scope, "zh-CN")}\u300D\uFF08${scope}\uFF09`);
    return answered(method, params);
  };
}
function refusal(code, message) {
  return { error: { code, message } };
}
function storageAnswers(storage) {
  const bytes = (key, value) => Buffer.byteLength(key) + pluginJsonBytes(value);
  return {
    "storage.get": ({ key }) => ({ value: storage.get(key) }),
    "storage.set": ({ key, value }) => {
      const others = [...storage].reduce((sum, [each, held]) => each === key ? sum : sum + bytes(each, held), 0);
      if (others + bytes(key, value) > MAX_PLUGIN_STORAGE_BYTES) throw new PluginHostError("storage-full", `\u63D2\u4EF6\u6570\u636E\u6700\u591A ${MAX_PLUGIN_STORAGE_BYTES / 1024 / 1024} MiB`);
      storage.set(key, value);
      return {};
    },
    "storage.delete": ({ key }) => ({ deleted: storage.delete(key) }),
    "storage.keys": ({ prefix = "" }) => ({ keys: [...storage.keys()].filter((key) => key.startsWith(prefix)).sort() })
  };
}
export {
  testPlugin
};
