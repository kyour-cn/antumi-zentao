// ../protocol/src/translation-chain.ts
function translationChain(language) {
  const base = language.split("-")[0] || language;
  const chain = [language];
  if (base !== language) chain.push(base);
  if (base !== "zh" && !chain.includes("en")) chain.push("en");
  return chain;
}
function pickText(texts, locale) {
  for (const tag of translationChain(locale)) {
    const own2 = Object.hasOwn(texts, tag) ? texts[tag] : void 0;
    if (own2 !== void 0) return own2;
  }
  return texts.en;
}

// ../protocol/src/localization.ts
import { z } from "zod";
var UiLocale = z.enum(["zh-CN", "en"]);
function isCanonicalLanguage(tag) {
  try {
    return Intl.getCanonicalLocales(tag)[0] === tag;
  } catch {
    return false;
  }
}
var InterfaceLanguage = z.string().min(1).max(64).refine(isCanonicalLanguage, { message: "A canonical BCP 47 tag, such as pt-BR" });
var MAX_TRANSLATION_LANGUAGES = 16;
function translationsOf(text) {
  return z.record(InterfaceLanguage, text).refine((languages) => Object.keys(languages).length <= MAX_TRANSLATION_LANGUAGES, { message: `At most ${MAX_TRANSLATION_LANGUAGES} languages` });
}
var TextTranslations = translationsOf(z.object({
  label: z.string().optional(),
  hint: z.string().optional(),
  placeholder: z.string().optional(),
  error: z.string().optional(),
  message: z.string().optional()
}));
function resolveUiLocale(preference, languages = []) {
  if (preference !== "system") return preference;
  return /^zh(?:-|$)/i.test(languages[0] ?? "") ? "zh-CN" : "en";
}

// ../protocol/src/attachments.ts
import { z as z2 } from "zod";
var ATTACHMENT_ID_PATTERN = /^[0-9a-f]{64}\.(png|jpg|gif|webp)$/;
var AttachmentId = z2.string().regex(ATTACHMENT_ID_PATTERN);
var MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
var ATTACHMENT_CHUNK_BYTES = 512 * 1024;
var MAX_CHUNK_BASE64 = Math.ceil(ATTACHMENT_CHUNK_BYTES / 3) * 4;
var MAX_TASK_IMAGES = 20;
var MAX_CHAT_IMAGES_BYTES = 80 * 1024 * 1024;
var MAX_IMAGE_NAME_LENGTH = 120;
var IMAGE_MIME_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp"];
var Base64Chunk = z2.string().max(MAX_CHUNK_BASE64).regex(/^[A-Za-z0-9+/]*={0,2}$/);
var AttachmentInfo = z2.object({
  id: AttachmentId,
  mime: z2.enum(IMAGE_MIME_TYPES),
  size: z2.number().int().nonnegative(),
  width: z2.number().int().positive(),
  height: z2.number().int().positive()
});
var TaskImage = z2.object({
  id: AttachmentId,
  name: z2.string().max(MAX_IMAGE_NAME_LENGTH),
  width: z2.number().int().positive(),
  height: z2.number().int().positive()
});
var ImageRef = z2.object({ id: AttachmentId, name: z2.string().trim().max(MAX_IMAGE_NAME_LENGTH) });

// ../protocol/src/source-comments.ts
import { z as z3 } from "zod";
var WebUrl = z3.string().max(4e3).refine((value) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
});
var SourceCommentImage = z3.object({ id: z3.string().min(1).max(500), name: z3.string().max(4096) });
var SourceComment = z3.object({
  id: z3.string().min(1).max(500),
  author: z3.string().max(500),
  createdAt: z3.number().int().nonnegative(),
  updatedAt: z3.number().int().nonnegative().nullable(),
  url: WebUrl,
  markdown: z3.string().max(5e4),
  truncated: z3.boolean().default(false),
  images: z3.array(SourceCommentImage).max(MAX_TASK_IMAGES).optional(),
  // Who wrote it, by the same stable id the plugin gives viewer and assignees, and whether a bot or
  // an app did. Only a reply with an author id can wake an agent waiting on the issue (SDK 0.8.0).
  authorId: z3.string().min(1).max(500).optional(),
  bot: z3.boolean().optional()
});
var CommentCheckpoint = z3.object({ createdAt: z3.number().int().nonnegative(), ids: z3.array(z3.string().min(1).max(500)).max(1e4) });
var SourceCommentState = z3.object({ comments: z3.array(SourceComment).max(1e4), checkpoint: CommentCheckpoint });
var SourceCommentPage = z3.object({ comments: z3.array(SourceComment).max(100), continuation: z3.string().max(2e5).nullable(), checkpoint: CommentCheckpoint });
var SourceCommentOptions = z3.object({ checkpoint: CommentCheckpoint, continuation: z3.string().max(2e5).nullable() });
var SourceUpdateTarget = z3.object({ kind: z3.enum(["conversation", "task"]), id: z3.string().min(1).max(200) });
var SourceDeliveryState = z3.enum(["prepared", "queued", "held", "submitted", "cancelled", "failed", "uncertain"]);
var SourceDelivery = z3.object({
  id: z3.string().uuid(),
  requestId: z3.string().uuid(),
  target: SourceUpdateTarget,
  generation: z3.string().optional(),
  conversationId: z3.string(),
  ref: z3.string(),
  commentIds: z3.array(z3.string()),
  // The comments' images as stored attachments, sent with the text; kept so a retry sends the same.
  imageIds: z3.array(z3.string()).max(MAX_TASK_IMAGES).optional(),
  text: z3.string(),
  state: SourceDeliveryState,
  error: z3.string().nullable(),
  createdAt: z3.number()
});
var SourceDeliveryInfo = SourceDelivery.omit({ text: true });
var SourceUpdateSummary = z3.object({
  revision: z3.string(),
  target: SourceUpdateTarget,
  watching: z3.boolean(),
  active: z3.boolean(),
  supported: z3.boolean(),
  unread: z3.number().int().nonnegative(),
  pending: z3.number().int().nonnegative(),
  through: z3.number().int().nonnegative(),
  refreshedAt: z3.number().nullable(),
  refreshing: z3.boolean(),
  problem: z3.string().nullable(),
  sendBlocker: z3.string().nullable()
});
var SourceUpdates = z3.object({
  summary: SourceUpdateSummary,
  comments: z3.array(SourceComment.extend({ sequence: z3.number(), pending: z3.boolean() })),
  next: z3.number().nullable(),
  deliveries: z3.array(SourceDeliveryInfo)
});

// ../protocol/src/plugin-settings.ts
import { z as z4 } from "zod";
var PLUGIN_SETTING_TYPES = ["text", "url", "textarea", "select", "boolean", "secret"];
var MAX_TEXT = 4096;
var MAX_TEXTAREA = 32e3;
var Choice = z4.object({ value: z4.string().max(200), label: z4.string().max(200), translations: TextTranslations.optional() });
var PluginSettingKey = z4.string().regex(/^[a-z][a-zA-Z0-9]{0,31}$/);
var PluginSettingField = z4.object({
  key: PluginSettingKey,
  type: z4.enum(PLUGIN_SETTING_TYPES),
  label: z4.string().min(1).max(200),
  translations: TextTranslations.optional(),
  placeholder: z4.string().max(200).optional(),
  hint: z4.string().max(1e3).optional(),
  required: z4.boolean(),
  default: z4.union([z4.string().max(MAX_TEXT), z4.boolean()]).optional(),
  options: z4.array(Choice).min(1).max(100).optional(),
  mono: z4.boolean().optional(),
  // On a text: a folder the user picks, which lets the plugin have agents work in it (core's PluginSettingsStore.folders).
  folder: z4.boolean().optional(),
  // Changing it clears the plugin's secrets: a key must not follow an address to another host.
  bindsCredential: z4.boolean().optional(),
  // With required: only while the setting of this key is empty too (unlessProblem).
  requiredUnless: PluginSettingKey.optional()
}).superRefine((field, context) => {
  if (field.bindsCredential && field.type === "secret") context.addIssue({ code: "custom", path: ["bindsCredential"], message: `Setting ${field.key} is a secret: bindsCredential goes on the setting the secrets are for` });
  if (field.requiredUnless !== void 0 && (!field.required || field.type === "boolean")) context.addIssue({ code: "custom", path: ["requiredUnless"], message: `Setting ${field.key} has requiredUnless, which needs required: true and a type other than boolean` });
  if (field.folder && (field.type !== "text" || field.default !== void 0)) context.addIssue({ code: "custom", path: ["folder"], message: `Setting ${field.key} has folder, which needs type text and no default` });
  if (field.default !== void 0 && (field.type === "secret" || typeof field.default === "boolean" !== (field.type === "boolean") || !acceptsValue(field, field.default))) context.addIssue({ code: "custom", path: ["default"], message: "The default does not fit the field" });
  if (field.type === "select" !== (field.options !== void 0)) context.addIssue({ code: "custom", path: ["options"], message: "Options belong to a select, and a select needs them" });
});
var PluginSettingValue = z4.union([z4.string().max(MAX_TEXTAREA), z4.boolean()]);
function unlessProblem(fields) {
  for (const { key, requiredUnless } of fields) {
    if (requiredUnless === void 0) continue;
    const other = fields.find((field) => field.key === requiredUnless);
    if (key === requiredUnless) return `Setting ${key} names itself in requiredUnless`;
    if (!other) return `Setting ${key} names ${requiredUnless} in requiredUnless, which is not a setting of this plugin`;
    if (other.type === "boolean") return `Setting ${key} names ${requiredUnless} in requiredUnless, a boolean, which is never empty`;
  }
  return null;
}
var ABSOLUTE = /^(?:\/|[A-Za-z]:[\\/]|\\\\)/;
function acceptsValue(field, value) {
  if (field.type === "boolean") return typeof value === "boolean";
  if (typeof value !== "string" || value.length > (field.type === "textarea" ? MAX_TEXTAREA : MAX_TEXT)) return false;
  if (value === "") return true;
  if (field.folder) return ABSOLUTE.test(value);
  if (field.type === "select") return field.options?.some((option) => option.value === value) ?? false;
  if (field.type === "url") {
    try {
      return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  }
  return true;
}
function pluginSettingValues(fields, saved) {
  const values = {};
  for (const field of fields) {
    if (field.type === "secret") continue;
    const value = Object.hasOwn(saved, field.key) ? saved[field.key] : field.default;
    if (value !== void 0) values[field.key] = value;
    else if (field.type === "boolean") values[field.key] = false;
  }
  return values;
}
var PluginSettingsState = z4.object({
  fields: z4.array(PluginSettingField),
  values: z4.record(z4.string(), PluginSettingValue),
  secrets: z4.record(z4.string(), z4.boolean())
});
var PluginSettingsChange = z4.record(PluginSettingKey, PluginSettingValue.nullable());

// ../protocol/src/plugin-commands.ts
import { z as z7 } from "zod";

// ../protocol/src/agent.ts
import { z as z5 } from "zod";
var AGENT_KINDS = ["claude", "codex", "cursor", "opencode", "pi", "dsh", "antigravity", "zcode", "kimi", "gemini", "codebuddy", "codearts", "trae", "omp", "hermes", "workbuddy", "mcode", "qoder", "qodercn", "kiro", "doubao", "raccoon", "openclaw", "penguin"];
var AgentKind = z5.enum(AGENT_KINDS);
function isAgentKind(value) {
  return AGENT_KINDS.some((kind) => kind === value);
}

// ../protocol/src/plugin-icon.ts
import { z as z6 } from "zod";
var PluginIcon = z6.object({ path: z6.string().min(1).max(2048).regex(/^[Mm][MmLlHhVvCcSsQqTtAaZz0-9eE+.,\s-]+$/), fill: z6.boolean().optional() });

// ../protocol/src/plugin-commands.ts
var PluginCommandId = z7.string().regex(/^[a-z][a-zA-Z0-9.-]{0,63}$/);
var Title = z7.string().min(1).max(64);
var PluginCommand = z7.object({
  id: PluginCommandId,
  title: Title,
  translations: translationsOf(z7.object({ title: Title.optional() })).optional(),
  // What its button shows, and its line in a menu; a button without one shows the plugin's.
  icon: PluginIcon.optional(),
  // Run from the composer, it is given what is written there and not sent (PluginCommandArgs.draft),
  // and may answer with what to put in its place. Needs composer:draft.
  draft: z7.literal(true).optional()
});
var PLUGIN_MENU_PLACES = ["task", "conversation", "message", "file", "titlebar", "composer", "composerHeader", "composerActions"];
var MenuItems = z7.array(PluginCommandId).max(16).refine((ids) => new Set(ids).size === ids.length);
var PluginMenus = z7.object({ task: MenuItems.optional(), conversation: MenuItems.optional(), message: MenuItems.optional(), file: MenuItems.optional(), titlebar: MenuItems.optional(), composer: MenuItems.optional(), composerHeader: MenuItems.optional(), composerActions: MenuItems.optional() });
var PLUGIN_DRAFT_ANSWER_MAX = 8e3;
var PluginCommandResult = z7.object({
  notice: z7.string().max(500).optional(),
  open: z7.string().max(4096).refine((value) => {
    try {
      return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
      return false;
    }
  }).optional(),
  refresh: z7.boolean().optional(),
  draft: z7.string().trim().min(1).max(PLUGIN_DRAFT_ANSWER_MAX).optional()
});
var PLUGIN_COMMAND_TEXT_MAX = 4e3;
var PluginCommandTarget = z7.discriminatedUnion("kind", [
  z7.object({ kind: z7.literal("task"), id: z7.string().min(1).max(200) }),
  z7.object({ kind: z7.literal("conversation"), id: z7.string().min(1).max(200) }),
  z7.object({ kind: z7.literal("message"), id: z7.string().min(1).max(200), conversationId: z7.string().min(1).max(200) }),
  z7.object({ kind: z7.literal("file"), path: z7.string().min(1).max(4096) })
]);
var PLUGIN_DRAFT_TEXT_MAX = 4e3;
var MAX_PLUGIN_DRAFT_QUOTES = 10;
var PLUGIN_DRAFT_QUOTE_MAX = 2e3;
var PLUGIN_DRAFT_NOTE_MAX = 500;
var PluginDraft = z7.object({
  text: z7.string().trim().min(1).max(PLUGIN_DRAFT_TEXT_MAX),
  quotes: z7.array(z7.object({ text: z7.string().max(PLUGIN_DRAFT_QUOTE_MAX), note: z7.string().max(PLUGIN_DRAFT_NOTE_MAX) })).max(MAX_PLUGIN_DRAFT_QUOTES).optional(),
  agents: z7.array(z7.object({ agent: AgentKind, modelProvider: z7.string().min(1).max(200).optional() })).max(40)
});
var MAX_PLUGIN_COMMAND_PARAMS = 32;
var MAX_PLUGIN_COMMAND_ARGS_BYTES = 16 * 1024;
var PluginCommandParams = z7.record(z7.string().max(64), z7.json()).refine((params) => Object.keys(params).length <= MAX_PLUGIN_COMMAND_PARAMS, { message: `At most ${MAX_PLUGIN_COMMAND_PARAMS} params` });
var PluginCommandArgs = z7.object({
  target: PluginCommandTarget.optional(),
  text: z7.string().max(PLUGIN_COMMAND_TEXT_MAX).optional(),
  view: z7.object({ id: z7.string().min(1).max(32), values: z7.record(PluginSettingKey, PluginSettingValue).refine((values) => Object.keys(values).length <= 32).optional() }).optional(),
  params: PluginCommandParams.optional(),
  draft: PluginDraft.optional()
  // The draft has bounds of its own.
}).refine(({ draft: _bounded, ...args }) => new TextEncoder().encode(JSON.stringify(args)).length <= MAX_PLUGIN_COMMAND_ARGS_BYTES, { message: `Command args are at most ${MAX_PLUGIN_COMMAND_ARGS_BYTES} bytes of JSON` });

// ../protocol/src/plugin-views.ts
import { z as z10 } from "zod";

// ../protocol/src/plugin-host-records.ts
import { z as z8 } from "zod";

// ../protocol/src/task-limits.ts
var MAX_TASK_REPOS = 10;

// ../protocol/src/plugin-host-records.ts
var AgentName = z8.string().min(1).max(40);
var Id = z8.string().min(1).max(200);
var Path = z8.string().min(1).max(4096);
var Url = z8.string().max(2e3);
var PLUGIN_LIST_LIMIT = 200;
var PLUGIN_TEXT_LIMIT = 16e3;
var PLUGIN_ITEMS_PAGE_LIMIT = 100;
var PLUGIN_ITEMS_PAGE_BYTES = 256 * 1024;
var PLUGIN_TOOL_EXCERPT = 1e3;
var PLUGIN_DIFF_BYTES = 256 * 1024;
var PLUGIN_CHANGED_FILES_LIMIT = 500;
var PLUGIN_PULL_REQUEST_LIST_BYTES = 256 * 1024;
var PLUGIN_PROMPT_LIMIT = 16e3;
var PLUGIN_ANSWER_LIMIT = 8e3;
var PLUGIN_ANSWER_TOKENS_MAX = 8192;
var PLUGIN_SOURCE_MARKDOWN_LIMIT = 64 * 1024;
var PLUGIN_SOURCE_COMMENTS_LIMIT = 50;
var PLUGIN_SOURCE_COMMENT_LIMIT = 4e3;
var PluginSourceRef = z8.object({ provider: Id, instance: Id, key: Id, url: Url, title: z8.string().max(500).nullable() });
var PLUGIN_TASK_STATUSES = ["pending", "running", "review", "done", "abandoned"];
var PluginTaskStatus = z8.enum(PLUGIN_TASK_STATUSES);
var PluginTask = z8.object({
  id: Id,
  title: z8.string().max(1e3),
  details: z8.string().max(1e5),
  status: PluginTaskStatus,
  agent: AgentName.nullable(),
  // The saved agent it is given to, by its name.
  profileName: z8.string().max(100).nullable(),
  // The first is primary. worktreePath: where its agent works, once it has started there.
  projects: z8.array(z8.object({ path: Path, branch: z8.string().max(500).nullable(), worktreePath: Path.nullable(), reference: z8.boolean() })),
  dependsOn: z8.array(Id),
  source: PluginSourceRef.nullable(),
  conversationId: Id.nullable(),
  awaitingInput: z8.boolean(),
  plugin: z8.string().max(120).optional(),
  createdAt: z8.number(),
  updatedAt: z8.number()
});
var PLUGIN_CONVERSATION_STATES = ["stopped", "starting", "idle", "running", "waiting"];
var PluginConversationState = z8.enum(PLUGIN_CONVERSATION_STATES);
var PLUGIN_TURN_STATES = ["completed", "interrupted", "failed"];
var PluginTurnState = z8.enum(PLUGIN_TURN_STATES);
var PluginConversation = z8.object({
  id: Id,
  title: z8.string().max(1e3),
  agent: AgentName,
  profileName: z8.string().max(100).nullable(),
  // Empty where it works in a folder Antumi made for it rather than in a project.
  projects: z8.array(Path),
  taskId: Id.nullable(),
  routineId: Id.nullable(),
  state: PluginConversationState,
  lastTurn: PluginTurnState.nullable(),
  archived: z8.boolean(),
  pinned: z8.boolean(),
  source: PluginSourceRef.nullable(),
  plugin: z8.string().max(120).optional(),
  // Whether it only reads, as its workspace is given it. Absent from an Antumi that takes no
  // readOnly at conversations.create: there, one asked to read only was opened as any other.
  readOnly: z8.boolean().optional(),
  // The model its agent runs next, null for the agent's own default. Absent from an older Antumi.
  model: z8.string().max(200).nullable().optional(),
  createdAt: z8.number(),
  updatedAt: z8.number()
});
var ItemBase = z8.object({ id: Id, at: z8.number() });
var PLUGIN_TOOL_STATUSES = ["running", "done", "failed", "denied", "interrupted"];
var PluginChatItem = z8.discriminatedUnion("kind", [
  // plugin: the plugin that sent it, absent for the user's own.
  ItemBase.extend({ kind: z8.literal("user"), text: z8.string().max(PLUGIN_TEXT_LIMIT), truncated: z8.boolean(), images: z8.number().int().nonnegative(), plugin: z8.string().max(120).optional() }),
  ItemBase.extend({ kind: z8.literal("assistant"), text: z8.string().max(PLUGIN_TEXT_LIMIT), truncated: z8.boolean(), streaming: z8.boolean() }),
  ItemBase.extend({ kind: z8.literal("tool"), name: z8.string().max(200), summary: z8.string().max(500), status: z8.enum(PLUGIN_TOOL_STATUSES), excerpt: z8.string().max(PLUGIN_TOOL_EXCERPT).nullable(), truncated: z8.boolean() }),
  ItemBase.extend({
    kind: z8.literal("turn"),
    state: PluginTurnState,
    durationMs: z8.number().nullable(),
    failure: z8.string().max(100).nullable(),
    usage: z8.object({ input: z8.number().nullable(), output: z8.number().nullable(), total: z8.number().nullable() }).nullable()
  })
]);
var PLUGIN_FILE_STATES = ["added", "modified", "deleted", "renamed", "untracked"];
var PluginChangedFile = z8.object({
  path: Path,
  oldPath: Path.nullable(),
  state: z8.enum(PLUGIN_FILE_STATES),
  additions: z8.number().int().nullable(),
  deletions: z8.number().int().nullable()
});
var PluginProjectChanges = z8.object({
  path: Path,
  branch: z8.string().max(500).nullable(),
  commits: z8.number().int().nonnegative().nullable(),
  files: z8.array(PluginChangedFile).max(PLUGIN_CHANGED_FILES_LIMIT),
  truncated: z8.boolean()
});
var PluginPullRequest = z8.object({
  project: Path,
  number: z8.number().int().positive(),
  url: Url,
  headBranch: z8.string().max(500),
  base: z8.string().max(500),
  // null until Antumi first read it from the host.
  state: z8.enum(["open", "merged", "closed"]).nullable(),
  draft: z8.boolean().nullable(),
  title: z8.string().max(500).nullable(),
  mergeable: z8.enum(["mergeable", "conflicting", "unknown"]).nullable(),
  checks: z8.object({ passed: z8.number().int(), failed: z8.number().int(), pending: z8.number().int() }).nullable(),
  fetchedAt: z8.number().nullable()
});
var PluginPullRequestDetail = z8.object({
  host: z8.string().min(1).max(40),
  repository: z8.string().min(1).max(800),
  number: z8.number().int().positive(),
  url: Url,
  state: z8.enum(["open", "merged", "closed"]),
  draft: z8.boolean(),
  title: z8.string().max(500),
  headBranch: z8.string().max(500),
  headSha: z8.string().min(1).max(100).nullable(),
  base: z8.string().max(500),
  // unknown while the host is still computing it, or when it did not say.
  mergeable: z8.enum(["mergeable", "conflicting", "unknown"]),
  mergedAt: z8.number().nullable(),
  updatedAt: z8.number().nullable()
});
var PluginPullRequestCheck = z8.object({
  id: Id,
  name: z8.string().max(200),
  state: z8.enum(["queued", "running", "success", "failure", "skipped", "neutral"]),
  // How it ended in the host's own word (cancelled, action_required, …), where it gave one.
  conclusion: z8.string().max(50).nullable(),
  url: Url.nullable(),
  completedAt: z8.number().nullable()
});
var PluginPullRequestReview = z8.object({
  id: Id,
  author: z8.string().max(100),
  state: z8.enum(["approved", "changes_requested", "commented"]),
  text: z8.string().max(PLUGIN_TEXT_LIMIT),
  truncated: z8.boolean(),
  submittedAt: z8.number().nullable()
});
var PluginPullRequestComment = z8.object({
  id: Id,
  author: z8.string().max(100),
  text: z8.string().max(PLUGIN_TEXT_LIMIT),
  truncated: z8.boolean(),
  url: Url,
  createdAt: z8.number().nullable()
});
var PluginSourceItem = z8.object({
  provider: Id,
  instance: Id,
  key: Id,
  title: z8.string().max(500),
  url: Url,
  status: z8.string().max(100),
  statusCategory: z8.string().max(40),
  type: z8.string().max(100),
  priority: z8.string().max(100).nullable(),
  updatedAt: z8.number().nullable(),
  conversationId: Id.nullable(),
  taskId: Id.nullable()
});
var PluginSourceInbox = z8.object({
  provider: Id,
  instance: Id,
  name: z8.string().max(100),
  active: z8.boolean(),
  refreshedAt: z8.number().nullable(),
  problem: z8.string().max(100).nullable(),
  items: z8.array(PluginSourceItem).max(PLUGIN_LIST_LIMIT),
  truncated: z8.boolean()
});
var PluginSourceDetail = z8.object({
  markdown: z8.string().max(PLUGIN_SOURCE_MARKDOWN_LIMIT),
  truncated: z8.boolean(),
  fetchedAt: z8.number(),
  comments: z8.array(z8.object({
    id: Id,
    author: z8.string().max(500),
    createdAt: z8.number(),
    url: Url,
    markdown: z8.string().max(PLUGIN_SOURCE_COMMENT_LIMIT),
    truncated: z8.boolean()
  })).max(PLUGIN_SOURCE_COMMENTS_LIMIT)
});
var PluginAgents = z8.object({
  agents: z8.array(z8.object({ kind: AgentName, label: z8.string().max(100), ready: z8.boolean(), disabled: z8.boolean() })),
  saved: z8.array(z8.object({ id: Id, name: z8.string().max(100), agent: AgentName, model: z8.string().max(200).nullable(), capability: z8.enum(["readOnly", "develop"]) })),
  teams: z8.array(z8.object({ id: Id, name: z8.string().max(200) }))
});
var PLUGIN_MODELS_LIMIT = 500;
var PluginAgentModels = z8.object({
  models: z8.array(z8.object({ id: z8.string().max(200), label: z8.string().max(200), description: z8.string().max(500).nullable() })).max(PLUGIN_MODELS_LIMIT),
  default: z8.string().max(200).nullable()
});
var PluginUsage = z8.object({
  agents: z8.array(z8.object({
    agent: AgentName,
    status: z8.enum(["ok", "signed-out", "error"]),
    plan: z8.string().max(100).nullable(),
    windows: z8.array(z8.object({ kind: z8.string().max(40), model: z8.string().max(200).nullable(), usedPercent: z8.number(), windowMinutes: z8.number(), resetsAt: z8.number().nullable(), limited: z8.boolean().optional() })),
    updatedAt: z8.number()
  }))
});
var PluginRefusal = z8.object({ ok: z8.literal(false), reason: z8.string().max(100), message: z8.string().max(500) });
var pluginWriteResult = (shape) => z8.discriminatedUnion("ok", [z8.object({ ok: z8.literal(true), ...shape }), PluginRefusal]);
var Ids = z8.array(Id).max(20);
var PluginTaskWritten = pluginWriteResult({ id: Id, status: PluginTaskStatus, task: PluginTask.optional() });
var PluginConversationWritten = pluginWriteResult({ conversation: PluginConversation.optional() });
var Model = z8.string().trim().min(1).max(200);
var Projects = z8.array(Path).max(MAX_TASK_REPOS);
var Paging = { limit: z8.number().int().min(1).max(PLUGIN_LIST_LIMIT).optional(), offset: z8.number().int().min(0).max(1e6).optional() };
var PullRequestTarget = z8.object({ url: z8.string().min(1).max(2e3) });
var WorkspaceTarget = z8.union([z8.object({ taskId: Id }), z8.object({ conversationId: Id })]);
var pluginDataMethods = {
  "tasks.list": { params: z8.object({ status: z8.array(PluginTaskStatus).max(5).optional(), ...Paging }), result: z8.object({ tasks: z8.array(PluginTask), total: z8.number().int() }), scope: "tasks:read" },
  "tasks.get": { params: z8.object({ id: Id }), result: z8.object({ task: PluginTask }), scope: "tasks:read" },
  // projects: folders the user already works in (its recent projects) or picked in this plugin's settings
  // (a setting that has folder), the first one primary.
  // Given to agent, or to the saved agent profileId, or to none for the user to pick.
  "tasks.create": {
    params: z8.object({ title: z8.string().trim().min(1).max(200), details: z8.string().max(2e4).optional(), projects: Projects.optional(), agent: AgentKind.optional(), profileId: z8.string().uuid().optional(), dependsOn: Ids.optional() }),
    result: pluginWriteResult({ task: PluginTask }),
    scope: "tasks:write"
  },
  // As the user's start with nothing picked: in the mode the task or its saved agent holds.
  "tasks.start": { params: z8.object({ id: Id }), result: PluginTaskWritten, scope: "tasks:write" },
  // Accepts it as done, where the user could.
  "tasks.complete": { params: z8.object({ id: Id }), result: PluginTaskWritten, scope: "tasks:write" },
  // The title, the details or both, of a task that has not started (else not-pending).
  "tasks.update": {
    params: z8.object({ id: Id, title: z8.string().trim().min(1).max(200).optional(), details: z8.string().max(2e4).optional() }).refine(({ title, details }) => title !== void 0 || details !== void 0, { message: "title or details is required" }),
    result: PluginTaskWritten,
    scope: "tasks:edit"
  },
  // tasks: also those running a task. archived: only those put away, else none of them.
  "conversations.list": { params: z8.object({ tasks: z8.boolean().optional(), archived: z8.boolean().optional(), ...Paging }), result: z8.object({ conversations: z8.array(PluginConversation), total: z8.number().int() }), scope: "conversations:read" },
  "conversations.get": { params: z8.object({ id: Id }), result: z8.object({ conversation: PluginConversation }), scope: "conversations:read" },
  // Newest last; before: the cursor a previous page gave, for the items before it.
  "conversations.items": {
    params: z8.object({ id: Id, before: z8.string().min(1).max(1e3).optional(), limit: z8.number().int().min(1).max(PLUGIN_ITEMS_PAGE_LIMIT).optional() }),
    result: z8.object({ items: z8.array(PluginChatItem), before: z8.string().max(1e3).nullable() }),
    scope: "conversations:content"
  },
  // With agent, or the saved agent profileId; in the mode the user starts new conversations in,
  // or holds that agent to. model: one of agents.models, else the saved agent's or the user's
  // default. No mode or account can be given. readOnly: it only reads, in its
  // agent's read-only mode where it has one and told so either way; a plugin may narrow, never widen.
  "conversations.create": {
    params: z8.object({ projects: Projects, agent: AgentKind.optional(), profileId: z8.string().uuid().optional(), title: z8.string().trim().min(1).max(100).optional(), model: Model.optional(), readOnly: z8.boolean().optional() }),
    result: pluginWriteResult({ conversation: PluginConversation }),
    scope: "conversations:send"
  },
  // Another model for a conversation the plugin opened itself, from its next turn on.
  "conversations.setModel": { params: z8.object({ id: Id, model: Model }), result: PluginConversationWritten, scope: "conversations:send" },
  // Into the conversation's current mode, waiting behind a turn that runs. ref: the message's own,
  // which the turn it starts is known by.
  "conversations.send": {
    params: z8.object({ id: Id, text: z8.string().trim().min(1).max(PLUGIN_TEXT_LIMIT) }),
    result: pluginWriteResult({ ref: z8.string().max(100) }),
    scope: "conversations:send"
  },
  // The user's own archive, rename and stop. conversation: as it is after, only to a plugin that may
  // read conversations. Archiving refuses what the desktop would ask the user about first
  // (terminals-running, worktree-kept), and nothing takes a conversation back out.
  "conversations.archive": { params: z8.object({ id: Id }), result: PluginConversationWritten, scope: "conversations:manage" },
  "conversations.rename": { params: z8.object({ id: Id, title: z8.string().trim().min(1).max(200) }), result: PluginConversationWritten, scope: "conversations:manage" },
  // Stops the running turn and what it handed out; refused (no-turn) when none runs.
  "conversations.interrupt": { params: z8.object({ id: Id }), result: PluginConversationWritten, scope: "conversations:manage" },
  "workspace.changes": { params: WorkspaceTarget, result: z8.object({ projects: z8.array(PluginProjectChanges) }), scope: "workspace:read" },
  "workspace.diff": {
    params: z8.intersection(WorkspaceTarget, z8.object({ project: Path, file: Path })),
    result: z8.object({ diff: z8.string(), truncated: z8.boolean() }),
    scope: "workspace:read"
  },
  "workspace.pullRequest": { params: z8.object({ taskId: Id }), result: z8.object({ pullRequests: z8.array(PluginPullRequest) }), scope: "workspace:read" },
  // Any pull request the user's accounts reach, asked of its host with their credentials, which the
  // plugin never sees. truncated: entries were left out, the oldest of reviews and comments.
  "pullRequests.get": { params: PullRequestTarget, result: z8.object({ pullRequest: PluginPullRequestDetail }), scope: "pullRequests:read" },
  // headSha: the commit they ran on, the head when asked.
  "pullRequests.checks": {
    params: PullRequestTarget,
    result: z8.object({ headSha: PluginPullRequestDetail.shape.headSha, checks: z8.array(PluginPullRequestCheck).max(PLUGIN_LIST_LIMIT), truncated: z8.boolean() }),
    scope: "pullRequests:read"
  },
  // Newest last, both.
  "pullRequests.reviews": { params: PullRequestTarget, result: z8.object({ reviews: z8.array(PluginPullRequestReview).max(PLUGIN_LIST_LIMIT), truncated: z8.boolean() }), scope: "pullRequests:read" },
  "pullRequests.comments": { params: PullRequestTarget, result: z8.object({ comments: z8.array(PluginPullRequestComment).max(PLUGIN_LIST_LIMIT), truncated: z8.boolean() }), scope: "pullRequests:read" },
  // What the user's sources last synced; nothing is fetched for the plugin.
  "sources.inbox": { params: z8.object({ provider: Id.optional(), instance: Id.optional() }), result: z8.object({ inboxes: z8.array(PluginSourceInbox) }), scope: "sources:read" },
  "sources.item": {
    params: z8.object({ provider: Id, instance: Id, key: Id }),
    result: z8.object({ item: PluginSourceItem.nullable(), detail: PluginSourceDetail.nullable() }),
    scope: "sources:read"
  },
  "agents.list": { params: z8.object({}), result: PluginAgents, scope: "agents:read" },
  // Of one agent, or of the saved agent profileId on the provider it keeps to. The first ask may
  // have to start the agent to hear them.
  "agents.models": { params: z8.union([z8.object({ agent: AgentKind }), z8.object({ profileId: z8.string().uuid() })]), result: PluginAgentModels, scope: "agents:read" },
  "usage.summary": { params: z8.object({}), result: PluginUsage, scope: "usage:read" },
  "routines.run": {
    params: z8.object({ id: z8.string().uuid() }),
    result: pluginWriteResult({ run: z8.object({ id: Id, status: z8.string().max(40), conversationId: Id.nullable() }) }),
    scope: "routines:run"
  },
  // On the model the user picked for small jobs of agent (else of the agent last started), or with
  // modelProvider on that provider's small model, as a draft's agents name one (PluginDraft).
  // maxTokens: how long the answer may get on a model provider, which cuts it there; 2048 when absent.
  "model.ask": {
    params: z8.object({ prompt: z8.string().trim().min(1).max(PLUGIN_PROMPT_LIMIT), agent: AgentKind.optional(), modelProvider: z8.string().min(1).max(200).optional(), maxTokens: z8.number().int().min(1).max(PLUGIN_ANSWER_TOKENS_MAX).optional() }).refine((ask) => !ask.modelProvider || ask.agent, { message: "modelProvider goes with agent" }),
    result: z8.object({ text: z8.string().max(PLUGIN_ANSWER_LIMIT), truncated: z8.boolean(), model: z8.string().max(200).nullable() }),
    scope: "model:quick"
  },
  // A system notification on the computer; a click opens the task or conversation. shown: how many
  // windows were told.
  "notify": {
    params: z8.object({ title: z8.string().trim().min(1).max(80), body: z8.string().max(300), open: z8.object({ kind: z8.enum(["task", "conversation"]), id: Id }).optional() }),
    result: z8.object({ shown: z8.number().int().nonnegative() }),
    scope: "notify"
  }
};
var PluginNotification = z8.object({
  id: z8.string().uuid(),
  plugin: z8.string().max(120),
  title: z8.string().max(80),
  body: z8.string().max(300),
  open: z8.object({ kind: z8.enum(["task", "conversation"]), id: Id }).nullable(),
  at: z8.number()
});

// ../protocol/src/source-id.ts
import { z as z9 } from "zod";
var SOURCE_ID_PATTERN = /^[a-z][a-z0-9-]{0,31}$/;
var SourceId = z9.string().regex(SOURCE_ID_PATTERN);

// ../protocol/src/plugin-views.ts
var PluginViewId = z10.string().regex(/^[a-z][a-z0-9-]{0,31}$/);
var PLUGIN_VIEW_SLOTS = ["panel", "overview"];
var PLUGIN_VIEW_RENDERS = ["declarative", "frame"];
var DeclaredTitle = z10.string().min(1).max(64);
var PluginPanelWhen = z10.object({
  source: z10.object({
    providers: z10.array(SourceId).min(1).max(16).optional(),
    pullRequest: z10.boolean().optional()
  }).optional()
});
var PluginViewDeclaration = z10.object({
  id: PluginViewId,
  slot: z10.enum(PLUGIN_VIEW_SLOTS),
  title: DeclaredTitle,
  translations: translationsOf(z10.object({ title: DeclaredTitle.optional() })).optional(),
  render: z10.enum(PLUGIN_VIEW_RENDERS),
  // A frame's HTML, in a directory of its own inside the package (as a page's entry).
  entry: z10.string().min(1).max(240).optional(),
  when: PluginPanelWhen.optional()
}).superRefine((view, context) => {
  if (view.when && view.slot !== "panel") context.addIssue({ code: "custom", path: ["when"], message: "Only a panel has when" });
  if (view.render === "frame" !== (view.entry !== void 0)) context.addIssue({ code: "custom", path: ["entry"], message: "A frame view needs an entry, and a declarative view has none" });
});
var MAX_PLUGIN_VIEWS = 8;
var PluginViewTarget = z10.object({ kind: z10.enum(["task", "conversation"]), id: z10.string().min(1).max(200) });
var PLUGIN_VIEW_TONES = ["neutral", "success", "warning", "danger"];
var PLUGIN_VIEW_ICONS = ["check", "cross", "warning", "info", "clock", "play", "pause", "branch", "commit", "pull-request", "issue", "bug", "file", "folder", "link", "person", "star", "tag"];
var PLUGIN_VIEW_LIMITS = {
  nodes: 200,
  depth: 4,
  bytes: 64 * 1024,
  listItems: 100,
  title: 120,
  text: 240,
  markdown: 16e3,
  series: 8,
  points: 200,
  actions: 8,
  fields: 32
};
var PLUGIN_CARD_LIMITS = { nodes: 40, bytes: 16 * 1024, forms: false };
var MAX_PLUGIN_CARD_FALLBACK = 500;
var { title: TITLE, text: TEXT } = PLUGIN_VIEW_LIMITS;
var Title2 = z10.string().max(TITLE);
var Text = z10.string().max(TEXT);
var tone = (lenient) => lenient ? z10.enum(PLUGIN_VIEW_TONES).catch("neutral") : z10.enum(PLUGIN_VIEW_TONES);
var icon = (lenient) => lenient ? z10.enum(PLUGIN_VIEW_ICONS).optional().catch(void 0) : z10.enum(PLUGIN_VIEW_ICONS).optional();
var action = (lenient) => z10.object({
  label: Title2.min(1),
  command: PluginCommandId,
  args: PluginCommandParams.optional(),
  tone: tone(lenient).optional(),
  confirm: Text.optional()
});
var FormField = PluginSettingField.refine((field) => field.type !== "secret", { message: "A form has no secret fields" }).refine((field) => !field.bindsCredential && field.requiredUnless === void 0 && !field.folder, { message: "bindsCredential, requiredUnless and folder belong to contributes.settings" });
var leaves = (lenient) => {
  const Action = action(lenient);
  const Actions = z10.array(Action).max(PLUGIN_VIEW_LIMITS.actions);
  return [
    z10.object({
      type: z10.literal("list"),
      items: z10.array(z10.object({ title: Title2.min(1), subtitle: Text.optional(), badge: z10.object({ text: z10.string().min(1).max(24), tone: tone(lenient) }).optional(), icon: icon(lenient), actions: Actions.optional() })).max(PLUGIN_VIEW_LIMITS.listItems),
      empty: Text.optional()
    }),
    z10.object({ type: z10.literal("detail"), markdown: z10.string().max(PLUGIN_VIEW_LIMITS.markdown) }),
    z10.object({ type: z10.literal("stat"), label: Title2.min(1), value: Title2, tone: tone(lenient).optional() }),
    z10.object({
      type: z10.literal("form"),
      fields: z10.array(FormField).min(1).max(PLUGIN_VIEW_LIMITS.fields).refine((fields) => new Set(fields.map((field) => field.key)).size === fields.length, { message: "Form fields need distinct keys" }),
      submit: Action,
      values: z10.record(PluginSettingKey, PluginSettingValue).optional()
    }),
    z10.object({ type: z10.literal("actions"), actions: Actions.min(1) }),
    z10.object({ type: z10.literal("progress"), label: Title2.optional(), value: z10.number().min(0).max(1).nullable() }),
    z10.object({
      type: z10.literal("chart"),
      kind: z10.enum(["line", "bar"]),
      series: z10.array(z10.object({ label: Title2, points: z10.array(z10.object({ x: z10.string().max(40), y: z10.number().finite() })).max(PLUGIN_VIEW_LIMITS.points) })).min(1).max(PLUGIN_VIEW_LIMITS.series)
    })
  ];
};
var section = (children) => z10.object({ type: z10.literal("section"), title: Title2.optional(), children });
var StrictNode = z10.lazy(() => z10.discriminatedUnion("type", [section(z10.array(StrictNode)), ...leaves(false)]));
var UNSUPPORTED = { type: "unsupported" };
var ShownChildren = z10.lazy(() => z10.array(z10.unknown()).transform((nodes) => nodes.map((node) => {
  const parsed = ShownNode.safeParse(node);
  return parsed.success ? parsed.data : UNSUPPORTED;
})));
var ShownNode = z10.lazy(() => z10.discriminatedUnion("type", [section(ShownChildren), ...leaves(true)]));
function pluginViewProblem(view, limits = PLUGIN_VIEW_LIMITS, commands) {
  let nodes = 0;
  let problem = null;
  const visit = (children, depth) => {
    for (const node of children) {
      if (problem) return;
      nodes += 1;
      if (nodes > limits.nodes) {
        problem = `A view has at most ${limits.nodes} nodes`;
        return;
      }
      if (depth > PLUGIN_VIEW_LIMITS.depth) {
        problem = `A view nests at most ${PLUGIN_VIEW_LIMITS.depth} deep`;
        return;
      }
      if (node.type === "form" && limits.forms === false) {
        problem = "A chat card cannot hold a form: a form submits through a declared view, and a card has none. Use buttons (actions) with params instead";
        return;
      }
      if (node.type === "section") visit(node.children, depth + 1);
      const named = node.type === "list" ? node.items.flatMap((item) => item.actions ?? []) : node.type === "actions" ? node.actions : node.type === "form" ? [node.submit] : [];
      const unknown = commands && named.find((each) => !commands.has(each.command));
      if (unknown) problem = `An action runs undeclared command ${unknown.command}`;
    }
  };
  visit(view.children, 1);
  if (problem) return problem;
  return new TextEncoder().encode(JSON.stringify(view)).length > limits.bytes ? `A view is at most ${limits.bytes} bytes of JSON` : null;
}
var viewSchema = (limits) => z10.object({ title: Title2.optional(), children: z10.array(StrictNode).max(limits.nodes) }).superRefine((view, context) => {
  const problem = pluginViewProblem(view, limits);
  if (problem) context.addIssue({ code: "custom", message: problem });
});
var PluginView = viewSchema(PLUGIN_VIEW_LIMITS);
var PluginCardView = viewSchema(PLUGIN_CARD_LIMITS);
var PluginViewShown = z10.object({ title: z10.string().optional(), children: ShownChildren });
var MAX_PLUGIN_BADGE_TEXT = 24;
var PluginBadge = z10.object({
  plugin: z10.string().max(120),
  target: PluginViewTarget,
  text: z10.string().max(MAX_PLUGIN_BADGE_TEXT),
  tone: z10.enum(PLUGIN_VIEW_TONES).catch("neutral"),
  at: z10.number()
});
var PluginBadgesChange = z10.object({
  set: z10.array(PluginBadge),
  cleared: z10.array(z10.object({ plugin: z10.string().max(120), target: PluginViewTarget }))
});
var PluginViewChanged = z10.object({ plugin: z10.string().max(120), view: PluginViewId, target: PluginViewTarget.optional() });
var pluginViewHostMethods = {
  // The view changed; coalesced to one notification per view and target in a call.
  "ui.refresh": { params: z10.object({ view: PluginViewId, target: PluginViewTarget.optional() }), result: z10.object({}), scope: null },
  // On a task or conversation the plugin can read; replaces its badge there.
  "ui.setBadge": { params: z10.object({ target: PluginViewTarget, text: z10.string().trim().min(1).max(MAX_PLUGIN_BADGE_TEXT), tone: z10.enum(PLUGIN_VIEW_TONES) }), result: z10.object({}), scope: null },
  "ui.clearBadge": { params: z10.object({ target: PluginViewTarget }), result: z10.object({ cleared: z10.boolean() }), scope: null },
  // A card shown to the user in the conversation, never to its agent; fallback says the same in
  // words for a client that draws no cards. Counts as a message against the hourly limit.
  "chat.card": {
    params: z10.object({ conversationId: z10.string().min(1).max(200), view: PluginCardView, fallback: z10.string().trim().min(1).max(MAX_PLUGIN_CARD_FALLBACK) }),
    result: pluginWriteResult({ id: z10.string().max(200) }),
    scope: "conversations:send"
  }
};

// ../protocol/src/source.ts
import { z as z27 } from "zod";

// ../protocol/src/pull-request-note.ts
import { z as z11 } from "zod";
var PULL_REQUEST_HOSTS = ["github", "gitlab", "cnb"];
var PullRequestHostKind = z11.enum(PULL_REQUEST_HOSTS);
var PullRequestPause = z11.enum(["fixes", "comments", "others-pushed", "undelivered"]);
var PullRequestNote = z11.object({
  number: z11.number().int().positive(),
  host: PullRequestHostKind,
  url: z11.string().max(2e3),
  event: z11.enum(["checks-failed", "comments", "conflict", "checks-passed", "merged", "closed", "paused", "pushed", "push-failed"]),
  count: z11.number().int().nonnegative(),
  names: z11.array(z11.string().max(200)).max(20),
  paused: PullRequestPause.optional()
});

// ../protocol/src/routine-run-note.ts
import { z as z12 } from "zod";
var RoutineRunNote = z12.object({
  runId: z12.string(),
  title: z12.string(),
  // When the run ended.
  at: z12.number(),
  // not-started: core could not start it.
  outcome: z12.enum(["completed", "failed", "interrupted", "not-started"]),
  // How the result begins; empty where it left none.
  result: z12.string(),
  // Why it did not end well, as the run has it.
  error: z12.string().nullable(),
  // The run's own conversation; null where it never had one.
  conversationId: z12.string().nullable()
});

// ../protocol/src/work-failure.ts
import { z as z13 } from "zod";
var WorkFailureReason = z13.enum(["model-unavailable", "credentials-invalid"]);
var WorkFailureNotice = z13.object({
  id: z13.string().max(64),
  conversationId: z13.string().uuid(),
  kind: z13.enum(["turn", "member"]),
  reason: WorkFailureReason.optional().catch(void 0)
});

// ../protocol/src/agent-proxy.ts
import { z as z14 } from "zod";
var GLOBAL_PROXY_MODES = ["none", "system", "manual"];
var GlobalProxyMode = z14.enum(GLOBAL_PROXY_MODES);
var AGENT_PROXY_POLICIES = ["followGlobal", "useProxy", "noProxy"];
var AgentProxyPolicy = z14.enum(AGENT_PROXY_POLICIES);
var ProxyAddress = z14.string().trim().max(2048);
var NoProxyValue = z14.string().trim().max(4096);
var ManualProxyConfig = z14.object({
  url: ProxyAddress.default(""),
  advanced: z14.boolean().default(false),
  httpProxy: ProxyAddress.default(""),
  httpsProxy: ProxyAddress.default(""),
  allProxy: ProxyAddress.default(""),
  noProxy: NoProxyValue.default("")
});
var AgentProxySettings = z14.object({
  mode: GlobalProxyMode.default("system"),
  manual: ManualProxyConfig.default({ url: "", advanced: false, httpProxy: "", httpsProxy: "", allProxy: "", noProxy: "" }),
  agents: z14.partialRecord(AgentKind, AgentProxyPolicy).default({})
});
var SystemProxySource = z14.enum(["windows-registry", "macos-scutil", "linux-gsettings", "none"]);
var DetectedProxySnapshot = z14.object({
  available: z14.boolean(),
  httpProxy: z14.string().nullable(),
  httpsProxy: z14.string().nullable(),
  allProxy: z14.string().nullable(),
  noProxy: z14.array(z14.string())
});
var AgentProxyStatus = z14.object({
  os: DetectedProxySnapshot.extend({ source: SystemProxySource }),
  env: z14.object({ present: z14.boolean(), httpProxy: z14.string().nullable(), httpsProxy: z14.string().nullable(), allProxy: z14.string().nullable(), noProxy: z14.string().nullable() }),
  globalReady: z14.boolean(),
  effectiveGlobal: DetectedProxySnapshot,
  checkedAt: z14.number()
});
var AgentProxyTestErrorCode = z14.enum(["no-proxy-configured", "invalid-proxy-url", "unsupported-protocol", "auth-required", "connection-refused", "timeout", "tls-error", "dns-error", "network-error"]);
var AgentProxyTestResult = z14.object({
  ok: z14.boolean(),
  proxyUsed: z14.string().nullable(),
  targetUrl: z14.string(),
  statusCode: z14.number().int().nullable(),
  latencyMs: z14.number().int().nonnegative(),
  errorCode: AgentProxyTestErrorCode.nullable(),
  message: z14.string().nullable()
});

// ../protocol/src/chat.ts
import { z as z24 } from "zod";

// ../protocol/src/chat-reference.ts
import { z as z15 } from "zod";
var PastedTextOrigin = z15.object({
  plugin: z15.string().min(1).max(120),
  title: z15.string().min(1).max(120),
  source: z15.string().min(1).max(32).optional(),
  item: z15.string().min(1).max(200).optional(),
  url: z15.string().max(2048).regex(/^https?:\/\//i).optional(),
  context: z15.literal(true).optional(),
  memory: z15.literal(true).optional()
});
var ChatReferenceTarget = z15.discriminatedUnion("kind", [
  // pasted: a long paste core keeps as this file, shown by its size rather than its name.
  z15.object({
    kind: z15.literal("file"),
    path: z15.string(),
    relative: z15.string().nullable(),
    // An origin a later version writes differently is dropped rather than the reference with it.
    pasted: z15.object({ lines: z15.number().int().positive(), origin: PastedTextOrigin.optional().catch(void 0) }).optional(),
    // A file the user picked on the phone and core keeps for this conversation.
    uploaded: z15.object({ name: z15.string().min(1).max(255), size: z15.number().int().nonnegative() }).optional()
  }),
  z15.object({ kind: z15.literal("directory"), path: z15.string(), relative: z15.string().nullable() }),
  z15.object({ kind: z15.literal("project"), path: z15.string(), relative: z15.string().nullable() }),
  z15.object({ kind: z15.literal("conversation"), id: z15.string().uuid(), title: z15.string() }),
  z15.object({ kind: z15.literal("agent"), id: z15.string().uuid(), name: z15.string() }),
  z15.object({ kind: z15.literal("squad"), id: z15.string().uuid(), name: z15.string() })
]);
var ChatReference = z15.object({
  start: z15.number().int().nonnegative(),
  end: z15.number().int().positive(),
  target: ChatReferenceTarget
}).refine((reference) => reference.start < reference.end);

// ../protocol/src/quota-reads.ts
import { z as z16 } from "zod";
var QuotaReads = z16.enum(["auto", "hourly", "manual"]);

// ../protocol/src/model-provider-id.ts
import { z as z17 } from "zod";
var ModelProviderId = z17.string().regex(/^[a-z0-9][a-z0-9-]{0,39}$/);

// ../protocol/src/knowledge.ts
import { z as z18 } from "zod";
var KnowledgeBaseKind = z18.enum(["markdown", "obsidian"]);
var KnowledgeBase = z18.object({ path: z18.string().min(1), write: z18.boolean(), kind: KnowledgeBaseKind.optional() });
var KnowledgeVault = z18.object({ path: z18.string(), name: z18.string(), open: z18.boolean(), skillDirs: z18.array(z18.string()) });
var KnowledgeFolder = z18.object({ vault: z18.boolean(), skillDirs: z18.array(z18.string()) });

// ../protocol/src/project-color.ts
import { z as z19 } from "zod";
var PROJECT_COLORS = ["blue", "green", "teal", "yellow", "orange", "red", "pink", "purple"];
var ProjectColor = z19.enum(PROJECT_COLORS);
var ProjectColors = z19.record(z19.string().max(4096), ProjectColor);

// ../protocol/src/mcp.ts
import { z as z20 } from "zod";
var RESERVED_MCP_SERVER_NAME = "antumi";
var McpServerName = z20.string().regex(/^[a-z0-9][a-z0-9_-]{0,31}$/).refine((name) => name !== RESERVED_MCP_SERVER_NAME);
var McpEnvKey = z20.string().regex(/^[A-Za-z_][A-Za-z0-9_]{0,127}$/);
var McpHeaderName = z20.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
var McpTransport = z20.discriminatedUnion("type", [
  z20.object({ type: z20.literal("stdio"), command: z20.string().min(1).max(4096), args: z20.array(z20.string().max(4096)).max(64), cwd: z20.string().max(4096).nullable(), envKeys: z20.array(McpEnvKey).max(64) }),
  // clientId: the client a sign-in goes as where the authorization server has no registration of its own (docs/ARCHITECTURE.md, MCP).
  z20.object({ type: z20.literal("http"), url: z20.string().url().max(2048), headerKeys: z20.array(McpHeaderName).max(64), clientId: z20.string().max(2048).nullable().optional() })
]);
var McpServer = z20.object({
  name: McpServerName,
  enabled: z20.boolean(),
  agents: z20.array(AgentKind),
  transport: McpTransport,
  createdAt: z20.number(),
  updatedAt: z20.number(),
  // The plugin this server came from, which keeps it read-only but for enabled and agents; absent, the user's own.
  pluginId: z20.string().max(200).optional(),
  // Set by core on a remote server the user has signed in to (mcpServers.signIn); absent otherwise.
  signedIn: z20.boolean().optional()
});
var McpSecretInput = z20.object({ key: z20.string(), value: z20.string().max(16384).nullable() });
var McpTransportInput = z20.discriminatedUnion("type", [
  z20.object({ type: z20.literal("stdio"), command: z20.string().trim().min(1).max(4096), args: z20.array(z20.string().max(4096)).max(64), cwd: z20.string().trim().max(4096).nullable(), env: z20.array(McpSecretInput.extend({ key: McpEnvKey })).max(64) }),
  z20.object({ type: z20.literal("http"), url: z20.string().trim().url().max(2048), headers: z20.array(McpSecretInput.extend({ key: McpHeaderName })).max(64), clientId: z20.string().trim().max(2048).nullable().optional() })
]);
var McpServerInput = z20.object({
  name: McpServerName,
  previousName: McpServerName.nullable(),
  enabled: z20.boolean(),
  agents: z20.array(AgentKind),
  transport: McpTransportInput
});
var MCP_PROBE_STAGES = ["initialize", "listTools"];
var McpProbeStage = z20.enum(MCP_PROBE_STAGES);
var McpProbeCause = z20.discriminatedUnion("kind", [
  z20.object({ kind: z20.literal("unreachable"), url: z20.string(), message: z20.string(), cause: z20.string().nullable() }),
  z20.object({ kind: z20.literal("http"), status: z20.number().int(), detail: z20.string().nullable() }),
  z20.object({ kind: z20.literal("rpc"), message: z20.string() }),
  z20.object({ kind: z20.literal("closed") }),
  z20.object({ kind: z20.literal("launch"), command: z20.string(), detail: z20.string() }),
  z20.object({ kind: z20.literal("exited"), code: z20.number().int().nullable() }),
  z20.object({ kind: z20.literal("timeout"), seconds: z20.number() }),
  z20.object({ kind: z20.literal("noPluginTools") })
]);
var McpProbeFailure = z20.object({
  stage: McpProbeStage.nullable(),
  cause: McpProbeCause
});
var McpProbe = z20.object({
  ok: z20.boolean(),
  tools: z20.array(z20.object({ name: z20.string(), description: z20.string() })),
  error: z20.string().nullable(),
  stderr: z20.string().nullable(),
  at: z20.number(),
  signInRequired: z20.boolean().optional(),
  // A future core's failure variant is an enhancement: drop only that optional detail and keep
  // the result, legacy error text included, readable.
  failure: McpProbeFailure.optional().catch(void 0)
});
var McpImportSource = AgentKind;
var McpImportTransport = z20.discriminatedUnion("type", [
  z20.object({ type: z20.literal("stdio"), command: z20.string(), args: z20.array(z20.string()), cwd: z20.string().nullable(), envKeys: z20.array(z20.string()) }),
  z20.object({ type: z20.literal("http"), url: z20.string(), headerKeys: z20.array(z20.string()) })
]);
var McpImportCandidate = z20.object({
  source: McpImportSource,
  name: z20.string(),
  suggestedName: McpServerName.nullable(),
  transport: McpImportTransport,
  problem: z20.string().nullable()
});
var McpImportItem = z20.object({ source: McpImportSource, name: z20.string().max(200), as: McpServerName });

// ../protocol/src/model-cost.ts
import { z as z21 } from "zod";
var tokens = z21.number().int().nonnegative();
var dollars = z21.number().nonnegative();
var ModelTokens = z21.object({
  model: z21.string().nullable(),
  input: tokens,
  output: tokens,
  cacheRead: tokens.nullable(),
  cacheWrite: tokens.nullable(),
  cacheWrite1h: tokens.nullable(),
  costUsd: dollars.nullable(),
  // The input length of each request, needed when pricing depends on prompt length.
  requestInputs: z21.array(tokens).optional()
});
var ModelMetering = z21.object({
  models: z21.array(ModelTokens),
  calls: tokens.nullable(),
  callsEstimated: z21.boolean(),
  reportedCostUsd: dollars.nullable()
});
var TokenRates = z21.object({ input: dollars, output: dollars, cacheRead: dollars, cacheWrite: dollars, cacheWrite1h: dollars });
var ModelPrice = z21.object({
  model: z21.string(),
  updatedAt: z21.string(),
  source: z21.string(),
  validFrom: z21.string(),
  validUntil: z21.string().optional(),
  rates: TokenRates,
  longContext: z21.object({ above: tokens, rates: TokenRates }).optional()
});
var CostBaseline = z21.object({ model: z21.string().nullable(), context: tokens.nullable(), price: ModelPrice.nullable() });
var SmallModelKind = z21.enum(["translation", "commitMessage", "helper", "title", "pullRequest", "memory", "danmaku", "promptEnhance"]);
var SmallModelCost = z21.object({
  costUsd: dollars.nullable(),
  savedUsd: dollars.nullable(),
  modelDifferenceUsd: z21.number().nullable(),
  contextSavedUsd: dollars.nullable(),
  baseline: CostBaseline,
  calls: tokens.nullable(),
  callsEstimated: z21.boolean(),
  prices: z21.array(ModelPrice),
  completed: z21.boolean()
});
var SmallModelTotals = z21.object({
  count: tokens,
  tokens,
  measured: tokens,
  priced: tokens,
  estimated: tokens,
  costUsd: dollars.nullable(),
  savedUsd: dollars.nullable()
});
var SmallModelStats = z21.object({
  current: SmallModelTotals,
  previous: SmallModelTotals,
  kinds: z21.array(SmallModelTotals.extend({ kind: SmallModelKind })),
  // What plugins asked, by plugin id; their use is also inside the translation row, which clients
  // that know this field take it back out of.
  plugins: z21.array(SmallModelTotals.extend({ plugin: z21.string() })).optional()
});

// ../protocol/src/plugin-before-tool.ts
import { z as z23 } from "zod";

// ../protocol/src/plugin-prompt-context.ts
import { z as z22 } from "zod";

// ../protocol/src/plugin-prompt-match.ts
var PROMPT_PATTERN_MAX_LENGTH = 100;
var MAX_REPEAT = 100;
var MAX_BRANCHES = 8;
var MAX_STATES = 256;
var isDigit = (c) => c >= 48 && c <= 57;
var isWord = (c) => isDigit(c) || c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 95;
var isSpace = (c) => c >= 9 && c <= 13 || c === 32 || c === 160 || c === 5760 || c >= 8192 && c <= 8202 || c === 8232 || c === 8233 || c === 8239 || c === 8287 || c === 12288 || c === 65279;
var isLineEnd = (c) => c === 10 || c === 13 || c === 8232 || c === 8233;
var not = (test) => (c) => !test(c);
var literal = (code) => (c) => c === code;
var wordAt = (text, at) => at >= 0 && at < text.length && isWord(text.charCodeAt(at));
var boundary = (text, at) => wordAt(text, at - 1) !== wordAt(text, at);
var CLASS_ESCAPES = { d: isDigit, D: not(isDigit), w: isWord, W: not(isWord), s: isSpace, S: not(isSpace) };
var CONTROL_ESCAPES = { n: 10, t: 9, r: 13, f: 12, v: 11 };
var SPECIAL = /* @__PURE__ */ new Set([..."\\^$.|?*+()[]{}"]);
var Refused = class extends Error {
};
function parse(pattern) {
  let at = 0;
  const peek = () => pattern[at];
  const escapedLiteral = () => {
    const ch = pattern[at];
    if (ch === void 0) throw new Refused("a pattern cannot end with a backslash");
    if (/[1-9]/.test(ch) || ch === "k") throw new Refused(`backreferences (\\${ch}) are not allowed`);
    const control = CONTROL_ESCAPES[ch];
    if (control !== void 0) {
      at += 1;
      return control;
    }
    if (/[A-Za-z0-9_]/.test(ch)) throw new Refused(`the escape \\${ch} is not supported`);
    at += 1;
    return ch.charCodeAt(0);
  };
  const classAtom = () => {
    const negated = peek() === "^";
    if (negated) at += 1;
    const parts = [];
    const single = () => {
      const ch = pattern[at];
      if (ch === void 0) throw new Refused("a character class is not closed");
      at += 1;
      if (ch !== "\\") return { code: ch.charCodeAt(0) };
      const name = pattern[at];
      const escape = name === void 0 ? void 0 : CLASS_ESCAPES[name];
      if (escape) {
        at += 1;
        return { test: escape };
      }
      if (name === "b") throw new Refused("the escape \\b inside a class is not supported");
      return { code: escapedLiteral() };
    };
    while (peek() !== "]") {
      const from = single();
      if (peek() === "-" && pattern[at + 1] !== void 0 && pattern[at + 1] !== "]") {
        at += 1;
        const to = single();
        if (!("code" in from) || !("code" in to)) throw new Refused("a range in a class must be between two characters");
        if (from.code > to.code) throw new Refused("a range in a class is out of order");
        parts.push((c) => c >= from.code && c <= to.code);
      } else parts.push("code" in from ? literal(from.code) : from.test);
    }
    at += 1;
    const any = (c) => parts.some((part) => part(c));
    return negated ? not(any) : any;
  };
  const quantifier = () => {
    const ch = peek();
    let bounds = null;
    if (ch === "*") bounds = { min: 0, max: Infinity };
    else if (ch === "+") bounds = { min: 1, max: Infinity };
    else if (ch === "?") bounds = { min: 0, max: 1 };
    else if (ch === "{") {
      const found = /^\{(\d{1,5})(,(\d{0,5}))?\}/.exec(pattern.slice(at));
      if (!found) throw new Refused("a { must be a repetition such as {2,5}, or escaped as \\{");
      const min = Number(found[1]);
      const max = found[2] === void 0 ? min : found[3] === "" ? Infinity : Number(found[3]);
      if (max < min) throw new Refused("a repetition is out of order");
      if (min > MAX_REPEAT || max !== Infinity && max > MAX_REPEAT) throw new Refused(`a repetition may be at most ${MAX_REPEAT}`);
      at += found[0].length - 1;
      bounds = { min, max };
    }
    if (!bounds) return null;
    at += 1;
    if (peek() === "?") at += 1;
    if (peek() !== void 0 && "*+?{".includes(peek())) throw new Refused("a quantifier cannot follow another quantifier");
    return bounds;
  };
  const group = () => {
    if (pattern.startsWith("?=", at) || pattern.startsWith("?!", at)) throw new Refused("lookahead is not allowed");
    if (pattern.startsWith("?<=", at) || pattern.startsWith("?<!", at)) throw new Refused("lookbehind is not allowed");
    if (pattern.startsWith("?<", at)) throw new Refused("named groups are not allowed");
    if (pattern.startsWith("?:", at)) at += 2;
    else if (peek() === "?") throw new Refused("this kind of group is not supported");
    const options = [[]];
    for (; ; ) {
      const ch = pattern[at];
      if (ch === void 0) throw new Refused("a group is not closed");
      at += 1;
      if (ch === ")") break;
      if (ch === "|") {
        options.push([]);
        continue;
      }
      if (ch === "(") throw new Refused("groups cannot be nested");
      if (ch === "\\") {
        if (pattern[at] !== void 0 && /[dDwWsSbB]/.test(pattern[at])) throw new Refused("a group may hold only alternatives of plain text, not classes or assertions");
        options[options.length - 1].push(literal(escapedLiteral()));
        continue;
      }
      if (SPECIAL.has(ch)) throw new Refused(`a group may hold only alternatives of plain text, not ${ch}`);
      options[options.length - 1].push(literal(ch.charCodeAt(0)));
    }
    if (options.length > MAX_BRANCHES) throw new Refused(`a group may have at most ${MAX_BRANCHES} alternatives`);
    const bounds = quantifier();
    if (bounds && !(bounds.min === 0 && bounds.max === 1)) throw new Refused("a quantifier other than ? cannot apply to a group");
    return { kind: "group", options, optional: bounds !== null };
  };
  const branches = [[]];
  while (at < pattern.length) {
    const ch = pattern[at];
    at += 1;
    const terms = branches[branches.length - 1];
    if (ch === "|") {
      branches.push([]);
      if (branches.length > MAX_BRANCHES) throw new Refused(`a pattern may have at most ${MAX_BRANCHES} alternatives`);
      continue;
    }
    if (ch === "^" || ch === "$" || ch === "\\" && (peek() === "b" || peek() === "B")) {
      let test2;
      if (ch === "^") test2 = (_text, index) => index === 0;
      else if (ch === "$") test2 = (text, index) => index === text.length;
      else {
        const negated = peek() === "B";
        at += 1;
        test2 = negated ? (text, index) => !boundary(text, index) : boundary;
      }
      if (peek() !== void 0 && "*+?{".includes(peek())) throw new Refused("a quantifier cannot apply to an anchor or \\b");
      terms.push({ kind: "assert", test: test2 });
      continue;
    }
    if (ch === "(") {
      terms.push(group());
      continue;
    }
    let test;
    if (ch === ".") test = not(isLineEnd);
    else if (ch === "[") test = classAtom();
    else if (ch === "\\") {
      const escape = peek() === void 0 ? void 0 : CLASS_ESCAPES[peek()];
      if (escape) {
        at += 1;
        test = escape;
      } else test = literal(escapedLiteral());
    } else if (ch === ")") throw new Refused("a ) has no ( before it");
    else if (ch === "]" || ch === "}") throw new Refused(`escape a literal ${ch} as \\${ch}`);
    else if ("*+?{".includes(ch)) throw new Refused(`${ch} has nothing to repeat`);
    else test = literal(ch.charCodeAt(0));
    const bounds = quantifier() ?? { min: 1, max: 1 };
    terms.push({ kind: "atom", test, ...bounds });
  }
  for (const terms of branches) {
    const consumes = terms.some((term) => term.kind === "atom" && term.min > 0 || term.kind === "group" && !term.optional && term.options.every((option) => option.length > 0));
    if (!consumes) throw new Refused(branches.length > 1 ? "an alternative matches without any text, so every message would match" : "the pattern matches without any text, so every message would match");
  }
  return branches;
}
function compile(branches) {
  const nodes = [{ kind: "match" }];
  const add = (node) => {
    nodes.push(node);
    if (nodes.length > MAX_STATES) throw new Refused(`the pattern is too large once its repetitions are written out (at most ${MAX_STATES} states)`);
    return nodes.length - 1;
  };
  const chain = (tests, next) => tests.reduceRight((after, test) => add({ kind: "char", test, next: after }), next);
  const starts = branches.map((terms) => terms.reduceRight((next, term) => {
    if (term.kind === "assert") return add({ kind: "assert", test: term.test, next });
    if (term.kind === "group") {
      const entry = term.options.map((option) => chain(option, next)).reduceRight((rest, option) => add({ kind: "split", a: option, b: rest }));
      return term.optional ? add({ kind: "split", a: entry, b: next }) : entry;
    }
    let after = next;
    if (term.max === Infinity) {
      const loop = add({ kind: "split", a: -1, b: next });
      const char = add({ kind: "char", test: term.test, next: loop });
      nodes[loop] = { kind: "split", a: char, b: next };
      after = loop;
    } else {
      for (let optional = term.max - term.min; optional > 0; optional--) after = add({ kind: "split", a: add({ kind: "char", test: term.test, next: after }), b: after });
    }
    for (let required = term.min; required > 0; required--) after = add({ kind: "char", test: term.test, next: after });
    return after;
  }, 0));
  const start = starts.reduceRight((rest, branch) => add({ kind: "split", a: branch, b: rest }));
  return { nodes, start };
}
function promptPatternProblem(pattern) {
  if (pattern.length === 0) return "the pattern is empty";
  if (pattern.length > PROMPT_PATTERN_MAX_LENGTH) return `the pattern is longer than ${PROMPT_PATTERN_MAX_LENGTH} characters`;
  try {
    compile(parse(pattern));
    return null;
  } catch (error) {
    if (error instanceof Refused) return error.message;
    throw error;
  }
}

// ../protocol/src/plugin-prompt-context.ts
var PROMPT_CONTEXT_SCOPES = ["conversations:content", "conversations:send"];
var PluginPromptContextMatch = z22.object({
  // Case-insensitive substrings.
  keywords: z22.array(z22.string().min(2).max(40)).min(1).max(16).optional(),
  // A regular expression in the subset plugin-prompt-match.ts runs, case-sensitive.
  pattern: z22.string().min(1).max(PROMPT_PATTERN_MAX_LENGTH).optional()
}).superRefine((match, context) => {
  if (!match.keywords && match.pattern === void 0) context.addIssue({ code: "custom", message: "A match needs keywords or a pattern" });
  const problem = match.pattern === void 0 ? null : promptPatternProblem(match.pattern);
  if (problem) context.addIssue({ code: "custom", path: ["pattern"], message: `The pattern is refused: ${problem}` });
});
var PluginPromptContextDeclaration = z22.object({
  label: z22.string().min(1).max(64),
  translations: translationsOf(z22.object({ label: z22.string().min(1).max(64).optional() })).optional(),
  match: PluginPromptContextMatch
});
var PROMPT_CONTEXT_TEXT_LIMIT = 4e3;
var PROMPT_CONTEXT_MESSAGE_LIMIT = 16e3;
var PluginPromptContextAnswer = z22.object({ title: z22.string().min(1).max(120).optional(), text: z22.string().max(PROMPT_CONTEXT_TEXT_LIMIT) }).nullable();

// ../protocol/src/plugin-before-tool.ts
var BEFORE_TOOL_SCOPES = ["conversations:content", "tools:refuse"];
var BEFORE_TOOL_KINDS = ["command", "edit", "other"];
var BeforeToolKind = z23.enum(BEFORE_TOOL_KINDS);
var PluginBeforeToolMatch = z23.object({
  kinds: z23.array(BeforeToolKind).min(1).max(BEFORE_TOOL_KINDS.length).refine((kinds) => new Set(kinds).size === kinds.length),
  // As promptContext's, looked for in what beforeToolText gives; without either, every call of the kinds.
  keywords: PluginPromptContextMatch.shape.keywords,
  pattern: PluginPromptContextMatch.shape.pattern
}).superRefine((match, context) => {
  const problem = match.pattern === void 0 ? null : promptPatternProblem(match.pattern);
  if (problem) context.addIssue({ code: "custom", path: ["pattern"], message: `The pattern is refused: ${problem}` });
});
var PluginBeforeToolDeclaration = z23.object({
  label: z23.string().min(1).max(64),
  translations: translationsOf(z23.object({ label: z23.string().min(1).max(64).optional() })).optional(),
  match: PluginBeforeToolMatch
});
var BEFORE_TOOL_TEXT_LIMIT = 16e3;
var MAX_BEFORE_TOOL_PATHS = 200;
var PluginToolCall = z23.object({
  conversationId: z23.string().min(1).max(200),
  kind: BeforeToolKind,
  // The tool as the agent names it: Bash, commandExecution, mcp__server__tool.
  tool: z23.string().max(200),
  title: z23.string().max(2e3),
  // A command's full text; the files an edit touches, as the agent wrote them.
  command: z23.string().max(BEFORE_TOOL_TEXT_LIMIT).optional(),
  paths: z23.array(z23.string().max(4096)).max(MAX_BEFORE_TOOL_PATHS).optional(),
  // The command or the paths were cut to fit.
  truncated: z23.literal(true).optional()
});
var BEFORE_TOOL_REASON_LIMIT = 500;
var Said = z23.string().max(BEFORE_TOOL_REASON_LIMIT).refine((text) => text.trim() !== "");
var PluginBeforeToolAnswer = z23.union([z23.object({ deny: Said }), z23.object({ note: Said })]).nullable();
var PluginRemark = z23.object({ plugin: z23.string(), name: z23.string(), text: z23.string() });

// ../protocol/src/chat.ts
var ChatTurnActivity = z24.enum(["idle", "running", "awaiting"]);
var COMMON_PERMISSION_MODES = ["ask", "acceptEdits", "plan", "auto", "readOnly", "bypass"];
var CHAT_PERMISSION_MODES = [...COMMON_PERMISSION_MODES, "dontAsk", "fullAccess", "workspace-write", "read-only", "danger-full-access"];
var ChatPermissionMode = z24.enum(CHAT_PERMISSION_MODES);
var UNATTENDED_MODES = ["acceptEdits", "bypass"];
var UnattendedMode = z24.enum(UNATTENDED_MODES);
var TitleNaming = z24.enum(["off", "first", "latest"]);
var AgentDefaultModel = z24.object({ model: z24.string().trim().min(1).max(200), effort: z24.string().trim().min(1).max(40).optional() });
var AgentDefaultModels = z24.record(z24.string(), z24.unknown()).transform((models) => Object.fromEntries(Object.entries(models).filter(([kind]) => isAgentKind(kind)))).pipe(z24.partialRecord(AgentKind, AgentDefaultModel.nullable()));
var AgentConcurrency = z24.record(z24.string(), z24.unknown()).transform((limits) => Object.fromEntries(Object.entries(limits).filter(([kind]) => isAgentKind(kind)))).pipe(z24.partialRecord(AgentKind, z24.number().int().min(1).max(50)));
var AGENT_START_TIMEOUT_MIN = 10;
var AGENT_START_TIMEOUT_MAX = 3600;
var AgentStartTimeoutSeconds = z24.number().int().min(AGENT_START_TIMEOUT_MIN).max(AGENT_START_TIMEOUT_MAX);
var AgentStartTimeouts = z24.record(z24.string(), z24.unknown()).transform((timeouts) => Object.fromEntries(Object.entries(timeouts).filter(([kind]) => isAgentKind(kind)))).pipe(z24.partialRecord(AgentKind, AgentStartTimeoutSeconds.nullable()));
var DisabledAgents = z24.array(z24.string()).transform((agents) => agents.filter(isAgentKind));
var CLAUDE_AUTO_COMPACT_MIN = 1e5;
var CLAUDE_AUTO_COMPACT_MAX = 1e7;
var CODEX_CONTEXT_MIN = 5e4;
var CODEX_CONTEXT_MAX = 1e7;
var ChatSettings = z24.object({
  agentProxy: AgentProxySettings.optional(),
  promptSuggestions: z24.boolean(),
  // Whether Antumi's built-in help skill is given to agents from their next start.
  productHelpEnabled: z24.boolean().optional(),
  // Automatic titles after the first successful round, or after each round. Older cores omit it.
  titleNaming: TitleNaming.optional(),
  // Desktop's lightweight model choices, mirrored for background title requests without a window.
  titleModels: z24.partialRecord(AgentKind, z24.string().trim().min(1).max(200)).optional(),
  unattendedMode: UnattendedMode.optional(),
  // This home kept runs nobody watches careful until core stopped doing so, and the user has not
  // been told yet; a client tells them once and sets it false. Older cores omit it.
  unattendedWidened: z24.boolean().optional(),
  // The permission mode new ordinary conversations start in when the chosen agent supports it;
  // null keeps each agent's existing default rule. Nullable so a client can clear it through a
  // partial update. Older cores omit it.
  defaultPermissionMode: z24.enum(COMMON_PERMISSION_MODES).nullable().optional(),
  // The backend new conversations of an agent with several run on, or auto (agent-backend.ts).
  // Older cores omit it.
  agentBackends: z24.partialRecord(AgentKind, z24.string().trim().min(1).max(40)).optional(),
  // Default model and effort new conversations, delegations and tasks of an external agent start
  // on when none is picked explicitly and no provider is used; null clears a choice through a
  // partial update. Older cores omit it.
  agentDefaultModels: AgentDefaultModels.optional(),
  // Applies to live agent processes, including one awaiting the user's approval. Older cores
  // omit both limits, and send every agent's limit; this one only those the user changed.
  maxConcurrentAgents: z24.number().int().min(1).max(50).optional(),
  agentConcurrency: AgentConcurrency.optional(),
  // How long an agent's start may take, by agent, in seconds; unset keeps its adapter's default.
  // Null clears a setting through a partial update. Older cores omit it.
  agentStartTimeoutSeconds: AgentStartTimeouts.optional(),
  // Whether core records the raw traffic with chat agents (see WireEntry); older cores omit it.
  wireLog: z24.boolean().optional(),
  // For conversations using Claude Code's local configuration. Null leaves the CLI in charge.
  claudeAutoCompactWindow: z24.number().int().min(CLAUDE_AUTO_COMPACT_MIN).max(CLAUDE_AUTO_COMPACT_MAX).nullable().optional(),
  // Codex's model_context_window and model_auto_compact_token_limit, for conversations on no
  // provider. Codex holds the window to the model's largest, and the limit to 90% of the window.
  // Null leaves the user's config.toml in charge. Older cores omit both.
  codexContextWindow: z24.number().int().min(CODEX_CONTEXT_MIN).max(CODEX_CONTEXT_MAX).nullable().optional(),
  codexAutoCompactLimit: z24.number().int().min(CODEX_CONTEXT_MIN).max(CODEX_CONTEXT_MAX).nullable().optional(),
  // Whether an agent that can may drive the user's own browser, signed in as they are (Claude Code
  // through Claude in Chrome), from its next start. Older cores omit it.
  userBrowser: z24.boolean().optional(),
  // Whether agents get the tools that read the user's conversations, tasks and group chats in
  // Antumi (see HISTORY_TOOLS), from their next start. Older cores omit it.
  readHistory: z24.boolean().optional(),
  // The original Codex setting, mirrored for clients released before per-agent settings.
  isolatedHistory: z24.boolean().optional(),
  isolatedHistoryByAgent: z24.record(z24.string(), z24.boolean()).optional(),
  promptSuggestionsByAgent: z24.record(z24.string(), z24.boolean()).optional(),
  // Whether agents note down what is left for the user as the conversation's to-dos (TODO_TOOLS),
  // from their next start, and clients show them. Older cores omit it.
  userTodos: z24.boolean().optional(),
  // Which groups of Antumi's tools agents get, from their next start, by AntumiToolGroup; a group left
  // out takes its default (antumiToolsOn). Keyed by any string so a client reads a group it does not
  // know of. Older cores omit it, and serve every group.
  antumiTools: z24.record(z24.string(), z24.boolean()).optional(),
  // The user's local knowledge base, given to agents from their next start; null is none. Nullable so a
  // client can clear it through a partial update. Older cores omit it.
  knowledgeBase: KnowledgeBase.nullable().optional(),
  // Free conversations idle this many days are archived; null is off, the default. Nullable so a
  // client can turn it off through a partial update. Older cores omit it.
  autoArchiveDays: z24.number().int().min(1).max(365).nullable().optional(),
  // The worktrees of archived and deleted conversations, of deleted tasks, and of finished tasks and
  // delegations whose work is merged, are cleaned this many days on when they provably hold nothing:
  // no change, no commit only they hold, no ignored file setup would not make again. Branches stay. null is off. Older cores omit it.
  worktreeCleanDays: z24.number().int().min(1).max(365).nullable().optional(),
  // The folder new worktrees are laid out under; null is the default under Antumi's home
  // (system.hello's worktreesDefault). Ones laid out before a change stay where they are. Nullable
  // so a client can go back to the default through a partial update. Older cores omit it.
  worktreeRoot: z24.string().trim().min(1).max(4096).nullable().optional(),
  // Per-project folders new worktrees are laid out under, by project path, as canonical absolute
  // paths; a project listed here takes precedence over worktreeRoot. Clients send the whole map;
  // a project left out goes back to worktreeRoot. Older cores omit it.
  projectWorktreeRoots: z24.record(z24.string(), z24.string().trim().min(1).max(4096)).optional(),
  // Whether core asks community trackers, hourly, about the resets agents' services announce for
  // everyone (AgentUsage.globalResets). Older cores omit it.
  resetAnnouncements: z24.boolean().optional(),
  // Claim the desktop login reward once per service day, only by request.
  raccoonLoginPoints: z24.boolean().optional(),
  // The agents the user turned off on the desktop, mirrored so that core delegates to none of them.
  // Older cores omit it.
  disabledAgents: z24.array(AgentKind).optional(),
  // How often each agent's quota is read, by agent; one left out is on auto. Keyed by any string so a
  // client reads an agent it does not know of. A partial update changes only the agents it names.
  // Older cores omit it.
  quotaReads: z24.record(z24.string(), QuotaReads).optional(),
  // Only the user can opt MCP delegations into choosing a speed tier.
  allowAgentFast: z24.boolean().optional(),
  // Whether core accepts a task on the user's behalf once every pull request of its branches is
  // merged (checkAcceptOnMerge). Off by default. Older cores omit it.
  pullRequestAutoAccept: z24.boolean().optional(),
  // Project folder colours chosen on the desktop, by projectColorKey, mirrored so phones show the same.
  // Older cores omit it.
  projectColors: ProjectColors.optional(),
  // Whether Antumi injects user-defined unified coding rules into eligible conversations and tasks.
  // Off by default so turning nothing on incurs zero UI or prompt overhead. Older cores omit it.
  codingRulesEnabled: z24.boolean().optional(),
  // Plugin authors: load a plugin from a directory in place (plugins.installDev). Off by default.
  pluginDeveloperMode: z24.boolean().optional()
});
var ChatToolStatus = z24.enum(["running", "done", "failed", "denied", "interrupted"]);
var ChatTurnState = z24.enum(["completed", "interrupted", "failed"]);
var ChatDecision = z24.enum(["allow", "allowForSession", "deny"]);
var ApprovalScope = z24.enum(["run", "local", "project", "user", "agent"]);
var ApprovalGrant = z24.object({
  kind: z24.enum(["rules", "mode", "directories", "command", "files", "prefix", "host", "other"]).catch("other"),
  values: z24.array(z24.string()),
  scope: ApprovalScope.catch("run"),
  behavior: z24.enum(["allow", "deny", "ask"]).catch("allow")
});
var ApprovalChoice = z24.object({
  id: z24.string(),
  label: z24.string().optional(),
  decision: ChatDecision.catch("deny"),
  grants: z24.array(ApprovalGrant)
});
var TaskLaunchOptions = z24.object({
  permissionMode: ChatPermissionMode.optional(),
  // null resets a previous task stage's choice to the agent/model default.
  model: z24.string().trim().min(1).max(200).nullable().optional(),
  effort: z24.string().trim().min(1).max(200).nullable().optional(),
  // The model provider the task's conversation starts on; null its agent's own account. Fixed once
  // the conversation is made: a start may only name the same. Older cores leave it out.
  modelProvider: ModelProviderId.nullable().optional()
});
var CHAT_OPTIONS = ["permissionMode", "model", "effort", "serviceTier"];
var ChatOption = z24.enum(CHAT_OPTIONS);
var ChatTodo = z24.object({
  content: z24.string(),
  status: z24.enum(["pending", "in_progress", "completed"]).catch("pending"),
  // How the step reads while it is under way ("Writing tests").
  activeForm: z24.string().nullable()
});
var ChatServiceTierId = z24.string().trim().min(1).max(100);
var ChatServiceTier = z24.object({ id: ChatServiceTierId, name: z24.string(), description: z24.string() });
var ChatModel = z24.object({
  id: z24.string(),
  label: z24.string(),
  description: z24.string().nullable(),
  // The reasoning efforts it takes, in the agent's own words; empty when it takes none.
  efforts: z24.array(z24.string()),
  isDefault: z24.boolean(),
  // The speed tiers it runs at besides Standard: Codex's advertised ones, Claude Code's fast mode.
  // An empty list means Standard is the only choice.
  serviceTiers: z24.array(ChatServiceTier).optional(),
  // What it takes at once, in tokens, where the agent tells. Older cores leave it out.
  contextWindow: z24.number().int().positive().nullable().optional(),
  // What running it costs, in the agent's own words (CodeArts' `0.12x`), not a price per token.
  costRate: z24.string().nullable().optional(),
  // The model takes Claude Code's auto mode, so a chat can start in it. Codex, and older cores,
  // leave it out.
  autoMode: z24.boolean().optional(),
  // Not in the agent's own list: what the stage runs, offered under a name that keeps it (Claude
  // Code's 1M context of a listed model). A new chat is never offered it. Older cores leave it out.
  unlisted: z24.boolean().optional()
});
var ChatCommand = z24.object({
  name: z24.string(),
  description: z24.string(),
  // A display hint for what goes after its name, such as "[branch]".
  argumentHint: z24.string().nullable(),
  // The driver's argument restriction, independent of the hint it displays.
  argumentMode: z24.enum(["none", "single", "any"]).optional(),
  // A command of its own, or one of its skills. Older cores leave it out.
  kind: z24.enum(["command", "skill"]).optional(),
  // The driver can attach this skill anywhere in the message alongside other skills.
  inline: z24.boolean().optional()
});
var ChatCatalogSource = z24.enum(["probe", "provider", "stage", "cache"]);
var CHAT_CATALOG_FRESH_MS = 5 * 6e4;
var ChatCatalog = z24.object({
  models: z24.array(ChatModel),
  source: ChatCatalogSource.optional(),
  complete: z24.boolean().optional(),
  observedAt: z24.number().int().nonnegative().optional()
});
var ChatContextUse = z24.object({ used: z24.number(), window: z24.number().nullable() });
var ChatDiff = z24.object({
  path: z24.string(),
  change: z24.enum(["add", "update", "delete"]).catch("update"),
  patch: z24.string()
});
var ChatQuestion = z24.object({
  id: z24.string(),
  header: z24.string(),
  question: z24.string(),
  options: z24.array(z24.object({ id: z24.string().optional(), label: z24.string(), description: z24.string().nullable() })),
  multiSelect: z24.boolean(),
  // ACP forms can require a choice or put free text in a field of its own.
  freeTextField: z24.union([z24.literal(false), z24.string()]).optional()
});
var ChatImage = z24.object({ id: AttachmentId, width: z24.number().int().positive(), height: z24.number().int().positive() });
var ChatQueued = z24.object({
  ref: z24.string(),
  text: z24.string(),
  held: z24.boolean(),
  images: z24.array(ChatImage).default([]),
  references: z24.array(ChatReference).optional(),
  deliveryAttempt: z24.string().uuid().optional(),
  // A core-added note may hide the user-supplied reference or quote that made this a literal prompt.
  literalSlashPrompt: z24.boolean().optional()
});
var USAGE_LIMIT_STATUSES = ["waiting", "retrying", "continued", "cancelled"];
var Base = z24.object({ id: z24.string(), stageId: z24.string(), revision: z24.number().int(), at: z24.number() });
var ChatModelSettings = z24.object({ model: z24.string().nullable(), effort: z24.string().nullable() });
var ChatModelRequest = z24.object({
  // Epoch ms when the model request was sent; null when unknown.
  startedAt: z24.number().nullable(),
  // Epoch ms when the first visible assistant body text arrived; null when none streamed.
  firstTextAt: z24.number().nullable(),
  // Epoch ms when visible assistant body text finished streaming; null when not observed.
  streamEndedAt: z24.number().nullable(),
  // The span this request spent writing, thinking and tool input alike: from its first output to its
  // last. Waiting on its first token is not in it. Omitted where unobserved, and by older cores.
  generationMs: z24.number().int().nonnegative().optional().catch(void 0),
  // Visible-text output tokens for this request; null when unavailable or inseparable from tool/thinking tokens.
  outputTokens: z24.number().int().nonnegative().nullable(),
  // The agent's output usage for this request, which may include tool calls or reasoning.
  reportedOutputTokens: z24.number().int().nonnegative().optional().catch(void 0),
  tpsUnavailable: z24.enum(["tool-only", "mixed-with-tools", "no-text-stream", "no-stream-duration", "no-text-tokens"]).optional().catch(void 0)
});
var ChatItem = z24.discriminatedUnion("kind", [
  // steer: sent into a running turn rather than starting one; the agent took it mid-way.
  // plugin: the plugin that sent it (a plugin's id), added as core hands it out; absent for the user's own.
  Base.extend({ kind: z24.literal("user"), text: z24.string(), images: z24.array(ChatImage).default([]), steer: z24.boolean().optional(), references: z24.array(ChatReference).optional(), delivery: z24.enum(["submitted", "undelivered"]).optional(), plugin: z24.string().max(120).optional() }),
  // quiet: the last reply of a turn nobody waited on, which only says there is nothing to say
  // (quiet-reply.ts): shown as a line saying so. Older cores leave it out.
  Base.extend({ kind: z24.literal("assistant"), text: z24.string(), streaming: z24.boolean(), quiet: z24.boolean().optional() }),
  Base.extend({ kind: z24.literal("reasoning"), text: z24.string(), streaming: z24.boolean() }),
  Base.extend({
    kind: z24.literal("tool"),
    // The agent's own tool name (Bash, Edit, commandExecution...); the UI labels the known ones.
    name: z24.string(),
    // One line saying what the call does: a command, a path, a pattern.
    title: z24.string(),
    // The same in words, where there are some: as the agent put it (Claude's Bash description), or
    // as Antumi reads Codex's own parse of the command. Older cores leave it out.
    description: z24.string().nullable().optional(),
    input: z24.string().nullable(),
    status: ChatToolStatus.catch("done"),
    // A command's lifecycle is separate from its exit result. Keep status for older clients.
    execution: z24.object({
      status: z24.enum(["completed", "failed"]),
      exitCode: z24.number().int().nullable()
    }).optional(),
    output: z24.string().nullable(),
    // The agent left it working in the background, as a command run with run_in_background: it
    // stays running past its turn until it reports. Older cores leave it out.
    background: z24.boolean().optional(),
    // How long a command left in the background may run before its agent stops it, where the agent
    // set that limit itself (Claude's Bash timeout). Older cores leave it out.
    backgroundLimitMs: z24.number().int().positive().optional().catch(void 0),
    // While it runs in the background, Antumi can stop it on its own, apart from the turn
    // (conversations.stopBackground). Older cores leave it out.
    stoppable: z24.boolean().optional(),
    // Why a call stopped short, where the agent says: a background command that ran out its time
    // limit, or background work the user stopped. Older cores leave it out.
    stopReason: z24.enum(["timeLimit", "user"]).optional().catch(void 0),
    diffs: z24.array(ChatDiff).default([]),
    // The model a subagent runs on, as its agent reports it. Older cores leave it out.
    model: z24.string().optional(),
    // What a subagent did, once it reports back: its calls, tokens and time. Older cores leave it out.
    metrics: z24.object({ tools: z24.number(), tokens: z24.number(), durationMs: z24.number() }).nullable().optional(),
    // Images the call returned (a browser screenshot), from core's attachment store. Older cores leave it out.
    images: z24.array(ChatImage).optional(),
    // How the agent names an MCP tool for people, and the service it comes from (Claude Code's
    // tool_use_meta: "Get issue" from "Atlassian"). Absent where the agent says nothing.
    display: z24.object({ name: z24.string(), server: z24.string().nullable() }).nullable().optional()
  }),
  Base.extend({
    kind: z24.literal("approval"),
    requestId: z24.string(),
    tool: z24.string(),
    title: z24.string(),
    detail: z24.string().nullable(),
    // The tool item this asks about, whose card shows the command or diff in full.
    toolItemId: z24.string().nullable().default(null),
    // What the agent accepts as an answer here; deny is always among them.
    decisions: z24.array(ChatDecision.catch("deny")),
    // The same answers with what each lets through, plain deny among them; answered by its id.
    // Older cores leave it out.
    choices: z24.array(ApprovalChoice).optional(),
    // Why the agent asks rather than goes ahead, in its words: a rule it matched, a path outside
    // its folders. Older cores leave it out.
    reason: z24.string().nullable().optional(),
    resolution: z24.enum(["allowed", "allowedForSession", "denied", "cancelled"]).catch("cancelled").nullable(),
    // The choice it was answered with, once answered with one of choices. Older cores leave it out.
    chosen: z24.string().nullable().optional(),
    // A plan carried out: the permission mode it was carried out in. Older cores leave it out.
    mode: ChatPermissionMode.nullable().catch(null).optional(),
    // A native plan review may resume in only some of the stage's permission modes.
    runModes: z24.array(ChatPermissionMode).optional(),
    // Denied by a plugin and not by the user (feature plugin-before-tool); what plugins noted for
    // the user on it.
    refusedBy: PluginRemark.optional().catch(void 0),
    notes: z24.array(PluginRemark).optional().catch(void 0)
  }),
  Base.extend({
    kind: z24.literal("question"),
    requestId: z24.string(),
    questions: z24.array(ChatQuestion),
    // Question id to the answers, with separate free-text fields for forms that supply them.
    answers: z24.record(z24.string(), z24.array(z24.string())).nullable(),
    resolution: z24.enum(["answered", "cancelled"]).catch("cancelled").nullable(),
    // Asked in passing (Codex's async questions): the agent works on, and the answer reaches it as
    // a message. Answered with null answers when the user wrote something else instead. Older cores
    // leave it out.
    async: z24.boolean().optional(),
    // Of a question left with ask_user (user-question.ts), which older cores never have: what the
    // agent was doing and why it asked; and how one with no answer ended, other than by the user
    // writing something else.
    context: z24.string().optional(),
    closed: z24.enum(["dismissed", "superseded", "closed"]).optional().catch(void 0),
    // Of one that is a proposal: what the user would make, and what came of it (proposalOf).
    proposal: z24.unknown().optional()
  }),
  Base.extend({
    kind: z24.literal("turn"),
    state: ChatTurnState.catch("completed"),
    // The stage's model and effort when the turn ended, where the agent reported them.
    modelSettings: ChatModelSettings.optional(),
    failureReason: WorkFailureReason.optional().catch(void 0),
    error: z24.string().nullable(),
    durationMs: z24.number().nullable(),
    metering: ModelMetering.optional(),
    smallModelCost: SmallModelCost.optional(),
    // Tokens the turn sent and received, where the agent reports them; older cores leave it out.
    usage: z24.union([
      z24.object({ input: z24.number(), output: z24.number() }),
      z24.object({ total: z24.number() })
    ]).nullable().optional(),
    // The turn began on its own, not from a message: something the agent left working in the
    // background reported back. Older cores leave it out.
    resumed: z24.boolean().optional(),
    // What reported, where the agent says: a subagent, or a command it ran in the background. Left
    // out when not known, as by older cores, which only knew subagents to do this.
    resumedBy: z24.enum(["subagent", "command"]).optional().catch(void 0),
    // The agent's own name for where this turn ended, which a fork of the conversation can stop
    // at: Claude's id for the turn's last message, Codex's id for the turn. Older cores leave it out.
    providerRef: z24.string().nullable().optional(),
    // Model requests made during the turn, in order, for TTFB and streaming TPS; omitted by older cores and imported sessions.
    requests: z24.array(ChatModelRequest).optional().catch(void 0)
  }),
  Base.extend({
    kind: z24.literal("notice"),
    level: z24.enum(["info", "warning", "error"]).catch("info"),
    text: z24.string(),
    // A newer core may offer a narrowly scoped recovery action. Optional so older clients can
    // still read the notice, and nullable once the action has been used.
    action: z24.object({
      kind: z24.literal("retryTurn"),
      userItemId: z24.string(),
      // The turn is still running, silent: retrying stops it first.
      stop: z24.boolean().optional(),
      sync: z24.boolean().optional()
    }).nullable().optional(),
    // How a routine's run came out, put into the home conversation of the agent it ran as (feature
    // routine-home-notes). text says the same, for a client that reads no more of it.
    routineRun: RoutineRunNote.optional().catch(void 0),
    // What happened on a pull request core watches for the agent (feature pull-request-watch); text
    // says the same.
    pullRequest: PullRequestNote.optional().catch(void 0),
    // How full the context was before and after a compaction, when the agent reports either count.
    // Older cores and agents that do not report counts leave it out. estimated is set when the
    // agent derived the counts from a usage snapshot instead of the compaction event itself.
    compaction: z24.object({
      before: z24.number().nonnegative().optional(),
      after: z24.number().nonnegative().optional(),
      estimated: z24.boolean().optional()
    }).optional().catch(void 0)
  }),
  // The turn before it (turn:<ref> for limit:<ref>) failed because the account's usage limit was
  // reached. The agent's words come from the stage; what is done about it is core's, kept apart.
  Base.extend({
    kind: z24.literal("usageLimit"),
    message: z24.string().nullable(),
    rateLimited: z24.boolean().optional(),
    // When the limit lifts, as the agent said or core's usage reading tells; null when neither can.
    resetsAt: z24.number().nullable(),
    // Whether core sends the continue message itself once the limit lifts.
    autoContinue: z24.boolean().default(false),
    status: z24.enum(USAGE_LIMIT_STATUSES).catch("cancelled").default("cancelled"),
    // When core will try next, while it means to; when the continue message went out.
    continueAt: z24.number().nullable().default(null),
    continuedAt: z24.number().nullable().default(null),
    // Why the last try did not go through.
    error: z24.string().nullable().default(null),
    // The scheduled run that continues it (schedules.list), while core has one. Older cores leave it out.
    runId: z24.string().nullable().optional(),
    // The account core moved the agent to, to go on at once (AgentAccount.id). Older cores leave it out.
    switchedTo: z24.string().nullable().optional(),
    // Core stopped going on by itself: its last resumes each ran straight back into a limit. The
    // user may still retry or tick the card again. Older cores leave it out.
    autoContinueStopped: z24.boolean().optional()
  }),
  // A turn's checklist as it last stood, where the turn first touched it.
  Base.extend({ kind: z24.literal("todos"), todos: z24.array(ChatTodo) }),
  // A card a plugin put in the conversation (chat.card, feature plugin-chat-cards): shown to the
  // user, never part of what the agent is sent. Core sends it as it is only to a client reading
  // PLUGIN_CHAT_CARDS_READ; any other gets, under the same id, an info notice of fallback.
  Base.extend({ kind: z24.literal("pluginCard"), plugin: z24.string().max(120), view: PluginViewShown, fallback: z24.string() }),
  // The stage as it stands now, one per stage and not part of the conversation's flow: the
  // composer reads it for the options it offers and the progress it shows.
  Base.extend({
    kind: z24.literal("state"),
    // One of CHAT_PERMISSION_MODES, or the agent's own name for a mode Antumi has none for.
    permissionMode: z24.string().nullable(),
    permissionModes: z24.array(z24.string()),
    model: z24.string().nullable(),
    billingModel: z24.string().nullable().optional(),
    models: z24.array(ChatModel),
    effort: z24.string().nullable(),
    // The speed tier it runs at ('default' is Standard), where its model lists tiers; older cores
    // leave it out.
    serviceTier: z24.string().nullable().optional(),
    context: ChatContextUse.nullable(),
    todos: z24.array(ChatTodo),
    // What the agent says it is doing right now.
    activity: z24.string().nullable(),
    // What the running turn has read and written so far, where the agent reports it as it goes;
    // null between turns and for an agent that reports only at the end. Older cores leave it out.
    turnUsage: z24.object({ input: z24.number(), output: z24.number() }).nullable().default(null),
    // The first message waiting for the turn to end, for older clients; queue has them all.
    queued: z24.object({ text: z24.string(), held: z24.boolean(), images: z24.array(ChatImage).default([]), references: z24.array(ChatReference).optional() }).nullable(),
    queue: z24.array(ChatQueued).default([]),
    // Whether the agent takes a message into a running turn (Claude Code does, Codex does not).
    steerable: z24.boolean().default(false),
    // The slash commands the agent offers; older cores leave it out.
    commands: z24.array(ChatCommand).default([])
  })
]);
var PREVIEW_IMAGE_EXTENSIONS = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "gif", "webp"]);
var PREVIEW_EXTENSIONS = /* @__PURE__ */ new Set(["html", "htm", "svg", ...PREVIEW_IMAGE_EXTENSIONS]);
var PREVIEW_LAYOUTS = ["compare", "tabs", "grid"];
var PREVIEW_FILES_MAX = 24;
var PreviewFileInput = z24.object({ path: z24.string().trim().min(1), title: z24.string().trim().max(200).optional() });
var PreviewInput = z24.object({
  path: z24.string().trim().min(1).optional(),
  title: z24.string().trim().max(200).optional(),
  files: z24.array(PreviewFileInput).min(1).max(PREVIEW_FILES_MAX).optional(),
  layout: z24.enum(PREVIEW_LAYOUTS).optional()
});
function browserToolName(kind) {
  return `browser_${kind}`;
}
var BROWSER_UPLOAD_TOOL = browserToolName("upload");
var ChatItemList = z24.array(z24.unknown()).transform(
  (items) => items.flatMap((item) => {
    const parsed = ChatItem.safeParse(item);
    return parsed.success ? [parsed.data] : [];
  })
);

// ../protocol/src/source-filter.ts
import { z as z25 } from "zod";
var Words = z25.array(z25.string().trim().min(1).max(100)).max(50).optional();
var AutoInvestigationFilter = z25.object({
  // The tracker's names for the type, priority and status (the type may be given by its id too).
  types: Words,
  priorities: Words,
  statuses: Words,
  // Words the title has to contain one of, and ones it must not contain any of.
  titleIncludes: Words,
  titleExcludes: Words
});

// ../protocol/src/source-writeback-rules.ts
import { z as z26 } from "zod";
var StatusNames = z26.string().trim().max(500).default("");
var StartRule = z26.object({ status: StatusNames });
var StageRule = z26.object({ status: StatusNames, comment: z26.boolean().default(false) });
var SourceWritebackConfig = z26.object({
  start: StartRule.default({ status: "" }),
  review: StageRule.default({ status: "", comment: false }),
  done: StageRule.default({ status: "", comment: false }),
  // What this source's team wants in a summary besides the built-in rules, said to the agent.
  guidance: z26.string().trim().max(1e3).default("")
});
var EMPTY_WRITEBACK = SourceWritebackConfig.parse({});
var WritebackStatusPreset = z26.object({
  value: z26.string().trim().min(1).max(500),
  label: z26.string().min(1).max(64),
  translations: TextTranslations.optional()
});
var WritebackStageHint = z26.union([z26.literal(false), z26.object({
  presets: z26.array(WritebackStatusPreset).max(8).default([]),
  // false when the presets are all the tracker can do, so settings offer no free text.
  custom: z26.boolean().default(true),
  placeholder: z26.string().max(100).optional(),
  hint: z26.string().max(300).optional(),
  translations: TextTranslations.optional()
})]);
var WritebackRuleHints = z26.object({ start: WritebackStageHint.optional(), review: WritebackStageHint.optional(), done: WritebackStageHint.optional() });
var Id2 = z26.string().min(1).max(500);
var WritebackLane = z26.object({
  typeId: Id2,
  // Only in this project or team; left out, wherever the type turns up.
  scopeId: Id2.optional(),
  // The type's name when the lane was made, shown once the tracker no longer lists it.
  name: z26.string().max(200).default(""),
  mode: z26.enum(["on", "off"]).default("on"),
  start: StartRule.optional(),
  review: StageRule.optional(),
  done: StageRule.optional()
});
var WritebackPerson = z26.object({ id: Id2, name: z26.string().max(200) });
var WritebackOptions = z26.object({
  dryRun: z26.boolean().default(false),
  sharedCounts: z26.boolean().default(false),
  askOnIssue: z26.boolean().optional(),
  responders: z26.array(WritebackPerson).max(50).optional()
});
var NO_WRITEBACK_OPTIONS = WritebackOptions.parse({});
var WritebackType = z26.object({
  id: Id2,
  label: z26.string().min(1).max(100),
  translations: TextTranslations.optional(),
  mode: z26.enum(["on", "off"]).default("on"),
  rules: WritebackRuleHints.optional()
});

// ../protocol/src/source.ts
var SOURCE_KEY_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._/#-]{0,159}$/;
var SourceKey = z27.string().regex(SOURCE_KEY_PATTERN);
var MAX_ISSUE_TITLE_LENGTH = 200;
var MAX_SNAPSHOT_LENGTH = 5e4;
var TaskSource = z27.object({
  provider: SourceId,
  instance: SourceId,
  // The provider's display name when the task was imported, so it still reads right if the provider goes away.
  name: z27.string().max(64),
  key: SourceKey,
  // Captured separately from an editable task or conversation title.
  title: z27.string().max(MAX_ISSUE_TITLE_LENGTH).optional(),
  url: z27.string().max(2e3)
});
var SourceSnapshot = z27.object({
  markdown: z27.string().max(MAX_SNAPSHOT_LENGTH),
  fetchedAt: z27.number(),
  imagesFetchedAt: z27.number().optional(),
  commentState: SourceCommentState.optional(),
  // The issue's own images, stored by core; untrusted like the text.
  images: z27.array(TaskImage).default([])
});
var Choice2 = z27.object({ value: z27.string(), label: z27.string(), translations: TextTranslations.optional() });
var SettingField = z27.object({
  key: z27.string().regex(/^[a-z][a-zA-Z0-9]{0,31}$/),
  type: z27.enum(["text", "url", "textarea", "select"]),
  label: z27.string(),
  translations: TextTranslations.optional(),
  placeholder: z27.string().optional(),
  hint: z27.string().optional(),
  required: z27.boolean(),
  default: z27.string().optional(),
  options: z27.array(Choice2).optional(),
  mono: z27.boolean().optional(),
  // Changing it signs the instance out: a credential must not follow a typo to another host.
  bindsCredential: z27.boolean().optional()
});
var LoginPrompt = z27.object({
  kind: z27.enum(["text", "secret", "select"]),
  label: z27.string(),
  translations: TextTranslations.optional(),
  hint: z27.string().optional(),
  placeholder: z27.string().optional(),
  defaultValue: z27.string().optional(),
  options: z27.array(Choice2).optional(),
  link: z27.object({ url: z27.string(), label: z27.string(), translations: TextTranslations.optional() }).optional(),
  // Why the previous answer was not accepted.
  error: z27.string().optional()
});
var LoginNotice = z27.object({
  message: z27.string(),
  translations: TextTranslations.optional(),
  url: z27.string().optional(),
  code: z27.string().optional()
});
var CredentialStatus = z27.object({
  configured: z27.boolean(),
  source: z27.enum(["env", "store"]).nullable(),
  account: z27.string().nullable()
});
var SourceFixConfig = z27.object({ enabled: z27.boolean() });
var DEFAULT_INVESTIGATION_PROMPT = {
  "zh-CN": [
    "\u5148\u5224\u65AD\u4E8B\u9879\u662F\u7F3A\u9677\u3001\u9700\u6C42\uFF08\u542B\u65B0\u529F\u80FD\u3001\u5E73\u53F0\u4E0A\u7684\u4EFB\u52A1\uFF09\u8FD8\u662F PR\uFF1A",
    "- \u7F3A\u9677\uFF1A\u786E\u5B9A\u6839\u56E0\u540E\u63D0\u4EA4\u4FEE\u590D\u65B9\u6848\uFF0C\u6309\u6765\u6E90\u8BBE\u7F6E\u81EA\u52A8\u5F00\u59CB\u6216\u7B49\u5F85\u7528\u6237\u786E\u8BA4\uFF1B\u6839\u56E0\u4E0D\u786E\u5B9A\u65F6\uFF0C\u8BF4\u660E\u5206\u6790\u7ED3\u8BBA\u548C\u7F3A\u5C11\u7684\u4FE1\u606F\u3002",
    "- \u9700\u6C42\uFF1A\u770B\u662F\u5426\u5408\u7406\u3001\u80FD\u5426\u5B9E\u73B0\u3001\u8981\u52A8\u54EA\u4E9B\u5730\u65B9\uFF0C\u7ED9\u51FA\u7ED3\u8BBA\u548C\u5B9E\u73B0\u601D\u8DEF\uFF0C\u4E0D\u65B0\u5EFA\u4EFB\u52A1\u3002",
    "- PR\uFF1Areview \u540E\u7ED9\u51FA\u7ED3\u8BBA\uFF0C\u4E0D\u65B0\u5EFA\u4EFB\u52A1\u3002",
    "- \u5206\u4E0D\u6E05\u7C7B\u578B\u7684\uFF1A\u53EA\u7ED9\u7ED3\u8BBA\uFF0C\u4E0D\u65B0\u5EFA\u4EFB\u52A1\u3002",
    "\u4E2D\u9014\u7F3A\u5C11\u5173\u952E\u4FE1\u606F\u65F6\u505C\u4E0B\u6765\u95EE\u6211\u3002"
  ].join("\n"),
  en: [
    "First decide whether the issue is a bug, a request (a feature, or a task on the tracker) or a pull request:",
    "- Bug: once the root cause is certain, submit a repair plan. Follow the source settings to start automatically or wait for approval. If the cause is uncertain, describe your findings and what is missing.",
    "- Request: look at whether it is sensible and feasible and what it would touch, and give a conclusion and an approach; do not open a task.",
    "- Pull request: review it and give a conclusion; do not open a task.",
    "- Anything you cannot place: give a conclusion only; do not open a task.",
    "Stop and ask me when key information is missing."
  ].join("\n")
};
var SourceRunStop = z27.object({
  cause: z27.string().max(64),
  // Whom it went to, by the names the tracker gives.
  assignee: z27.string().max(2e3).optional(),
  at: z27.number()
});
var SourceRunQuestion = z27.object({
  state: z27.string().max(64),
  askedAt: z27.number(),
  deadline: z27.number(),
  mentions: z27.array(z27.object({ id: z27.string().max(500), name: z27.string().max(200) })).max(20),
  // The comment on the tracker, once known; null while whether it went is still being found out.
  url: z27.string().max(4e3).nullable(),
  // A reply came whose author the plugin does not say, so it cannot wake the agent: the user sends
  // it on from the issue's updates.
  unattributed: z27.boolean().optional(),
  // Who answered, by the name the tracker gives.
  answeredBy: z27.string().max(500).optional()
});
var SourceFixReturn = z27.object({ from: z27.string().max(100), to: z27.string().max(100), at: z27.number() });
var SourceFixSettled = z27.object({
  cause: z27.string().max(64),
  at: z27.number(),
  attention: z27.boolean().optional(),
  status: z27.string().max(100).optional(),
  assignee: z27.string().max(2e3).optional()
});
var SourceFixNotice = z27.object({ kind: z27.string().max(64), at: z27.number(), message: z27.string().max(2e3) });
var SourceFixInfo = z27.object({
  taskId: z27.string().uuid().nullable(),
  state: z27.enum(["queued", "preparing", "working", "checking", "opening-pr", "ready", "waiting-user", "failed", "skipped", "handed-over"]),
  urls: z27.array(z27.string().max(4e3)).max(10),
  message: z27.string().nullable(),
  stop: SourceRunStop.optional(),
  // The task's latest question on the issue; with waiting-user, it waits on the reply.
  question: SourceRunQuestion.optional(),
  // The round the task is in, from 1: sent back on its issue, it goes round again. Older cores leave it out.
  cycle: z27.number().int().positive().optional(),
  // The latest time the issue was sent back, by the tracker's status names.
  returned: SourceFixReturn.optional(),
  // How often core handed a pull request's failed checks or requested changes back to the agent.
  handbacks: z27.number().int().nonnegative().optional(),
  // Core no longer follows the task in review: why (a plain string, so a later cause parses), and
  // whether that hands it to the user.
  settled: SourceFixSettled.optional(),
  // The latest thing core did or saw on its own that the user should hear of, told once by its at.
  notice: SourceFixNotice.optional()
});
var AutoInvestigationConfig = z27.object({
  enabled: z27.boolean().default(false),
  projectPaths: z27.array(z27.string().trim().min(1)).max(10).default([]),
  agent: AgentKind.nullable().default(null),
  model: z27.string().min(1).max(200).optional(),
  effort: z27.string().min(1).max(100).optional(),
  modelProvider: z27.string().min(1).max(100).optional(),
  // Left out, the agent's discussion mode: it only reads, as before the mode could be picked.
  permissionMode: ChatPermissionMode.optional(),
  // What the investigation is told to do; empty, DEFAULT_INVESTIGATION_PROMPT.
  note: z27.string().trim().max(1e5).default(""),
  dailyLimit: z27.number().int().min(1).max(100).default(10),
  // Only issues that pass this are taken up automatically; left out, all of them are. Older clients
  // leave it out when they save, and core keeps the one it has.
  filter: AutoInvestigationFilter.optional(),
  autoFix: SourceFixConfig.optional(),
  // The saved agent the hub runs as (feature source-profiles): its instructions, memory and model,
  // on its agent, which core writes into agent. A client from before leaves it out and keeps it,
  // unless it picks another agent; null runs the bare agent.
  profileId: z27.string().uuid().nullable().optional(),
  // GitHub's team hub (source-squads). Omitted by older clients, null to switch away.
  squadId: z27.string().uuid().nullable().optional()
});
var AutoInvestigationStatus = z27.enum(["queued", "preparing", "running", "waiting-user", "retry-wait", "completed", "failed", "skipped", "cancelled", "handed-over"]);
var AutoInvestigationRun = z27.object({
  id: z27.string().uuid(),
  provider: SourceId,
  instance: SourceId,
  key: SourceKey,
  title: z27.string(),
  url: z27.string(),
  status: AutoInvestigationStatus,
  conversationId: z27.string().uuid().nullable(),
  reason: z27.string().nullable(),
  message: z27.string().nullable(),
  attempts: z27.number().int().nonnegative(),
  retryAt: z27.number().nullable(),
  createdAt: z27.number(),
  updatedAt: z27.number(),
  startedAt: z27.number().nullable(),
  canRetry: z27.boolean(),
  fix: SourceFixInfo.optional(),
  stop: SourceRunStop.optional(),
  // The analysis's latest question on the issue; with reason SOURCE_RUN_AWAITING_REPLY, it waits on the reply.
  question: SourceRunQuestion.optional()
});
var AutoInvestigationSummary = z27.object({
  baselineReady: z27.boolean(),
  today: z27.number().int(),
  queued: z27.number().int(),
  reason: z27.string().nullable(),
  message: z27.string().nullable(),
  resetsAt: z27.number(),
  possiblyTruncated: z27.boolean()
});
var AutoInvestigationInfo = z27.object({ config: AutoInvestigationConfig, summary: AutoInvestigationSummary });
var AutoInvestigationPage = z27.object({ items: z27.array(AutoInvestigationRun), nextCursor: z27.string().nullable() });
var SourceInstanceInfo = z27.object({
  instance: SourceId,
  enabled: z27.boolean(),
  settings: z27.record(z27.string(), z27.string()),
  credential: CredentialStatus,
  autoInvestigation: AutoInvestigationInfo.optional(),
  // The rules for writing back, when the provider can (docs/SOURCE-WRITEBACK.md).
  writeback: SourceWritebackConfig.optional(),
  // The rules for single issue types, and how rules run at all (a dry run); older cores leave both out.
  writebackLanes: z27.array(WritebackLane).max(50).optional(),
  writebackOptions: WritebackOptions.optional()
});
var SourceDescriptor = z27.object({
  provider: SourceId,
  name: z27.string(),
  settings: z27.array(SettingField),
  // Whether the provider can write back to issues; older cores leave it out.
  writeback: z27.boolean().optional(),
  // With writeback: false when the tracker takes no comments; older cores leave it out.
  writebackComments: z27.boolean().optional(),
  // With writeback: what the plugin says each stage's status can be.
  writebackRules: WritebackRuleHints.optional(),
  // With writeback: the issue types the plugin knows its tracker has, each with its own stages.
  writebackTypes: z27.array(WritebackType).max(32).optional(),
  instances: z27.array(SourceInstanceInfo)
});
var ISSUE_STATUS_CATEGORIES = ["todo", "doing", "done", "unknown"];
var SourceIssue = z27.object({
  key: SourceKey,
  title: z27.string().max(MAX_ISSUE_TITLE_LENGTH),
  url: z27.string().max(2e3),
  status: z27.string().max(100),
  statusCategory: z27.enum(ISSUE_STATUS_CATEGORIES),
  type: z27.string().max(100),
  priority: z27.string().max(100).nullable(),
  updatedAt: z27.number().nullable(),
  // The type by the tracker's id for it (type is its label), and the project or team the issue is
  // in: what a writeback lane is keyed by. Plugins from before SDK 0.7 leave them out.
  typeId: z27.string().min(1).max(500).optional(),
  scope: z27.object({ id: z27.string().min(1).max(500), name: z27.string().max(200) }).optional(),
  // Display only. Missing means unknown, [] means unassigned. Writeback uses live ownership ids.
  assigneeNames: z27.array(z27.string().trim().min(1).max(200)).max(50).optional(),
  reporterName: z27.string().trim().min(1).max(200).optional(),
  // The latest conversation opened to look into it, while that conversation is kept. Older cores
  // leave it out.
  conversationId: z27.string().uuid().nullable().optional(),
  investigationTaskId: z27.string().uuid().optional(),
  autoInvestigation: AutoInvestigationRun.optional()
});
var SourceIssuePreview = z27.object({
  issue: SourceIssue,
  snapshot: SourceSnapshot,
  imagesDeferred: z27.number().int().nonnegative(),
  commentsSupported: z27.boolean()
});
var SOURCE_FAILURES = [
  "not-configured",
  "invalid-settings",
  "auth-failed",
  "forbidden",
  "bad-query",
  "not-found",
  "request-failed",
  "response-too-large",
  "login-cancelled",
  "login-timeout"
];
var SourceFailure = z27.enum(SOURCE_FAILURES);
var SourceProblem = z27.object({ code: SourceFailure, message: z27.string() });
var SourceInbox = z27.object({
  provider: SourceId,
  instance: SourceId,
  // Enabled and signed in, so it is being synced.
  active: z27.boolean(),
  // Matching issues no task was imported from and the user has not dismissed.
  items: z27.array(SourceIssue),
  dismissed: z27.array(SourceIssue),
  refreshedAt: z27.number().nullable(),
  refreshing: z27.boolean(),
  // The last refresh failed; `items` keeps what the one before it found.
  problem: SourceProblem.nullable(),
  autoInvestigation: AutoInvestigationInfo.optional()
});

// ../protocol/src/source-writeback.ts
import { z as z28 } from "zod";
var MAX_WRITEBACK_COMMENT = 2e4;
var MAX_SOURCE_REPORT = 8e3;
var SOURCE_REPORT_LIMIT = 600;
var StatusCategory = z28.enum(ISSUE_STATUS_CATEGORIES);
var SourceTransitionInput = z28.object({
  key: z28.string().regex(/^[A-Za-z][A-Za-z0-9_-]{0,63}$/),
  type: z28.literal("number"),
  label: z28.string().min(1).max(100),
  translations: z28.record(z28.string(), z28.object({ label: z28.string().optional() })).optional()
});
var SourceTransitionValues = z28.record(SourceTransitionInput.shape.key, z28.number().positive());
var SourceTransitionOption = z28.object({
  id: z28.string().min(1).max(500),
  name: z28.string().min(1).max(100),
  action: z28.string().min(1).max(100).optional(),
  category: StatusCategory,
  // The status the move ends in, by the tracker's id for it, where it has one.
  toStatusId: z28.string().min(1).max(500).optional(),
  inputs: z28.array(SourceTransitionInput).min(1).max(5).optional()
});
var SourceUser = z28.object({ id: z28.string().min(1).max(500), name: z28.string().max(200) });
var Named = z28.object({ id: z28.string().min(1).max(500), name: z28.string().max(200) });
var SourceTransitions = z28.object({
  status: z28.string().max(100),
  statusCategory: StatusCategory,
  options: z28.array(SourceTransitionOption).max(100),
  statusId: z28.string().min(1).max(500).optional(),
  // The account these calls run as, and everyone the issue is assigned to; empty when no one is.
  viewer: SourceUser.optional(),
  assignees: z28.array(SourceUser).max(50).optional(),
  reporter: SourceUser.nullable().optional(),
  // The issue's type (a bug, a story) and the project or team it is in.
  type: Named.optional(),
  scope: Named.optional()
});
var SOURCE_OWNERSHIPS = ["sole", "unassigned", "shared", "other", "unknown"];
var SourceOwnership = z28.enum(SOURCE_OWNERSHIPS);
var SourceStatusResult = z28.object({ status: z28.string().max(100), statusCategory: StatusCategory });
var SourceCommentResult = z28.object({ id: z28.string().min(1).max(500), url: z28.string().max(4e3).nullable() });
var SOURCE_WRITE_TRIGGERS = ["manual", "start", "review", "done"];
var SourceWriteTrigger = z28.enum(SOURCE_WRITE_TRIGGERS);
var SourceWriteState = z28.enum(["pending", "sent", "skipped", "failed", "uncertain"]);
var SourceWrite = z28.object({
  id: z28.string().uuid(),
  target: SourceUpdateTarget,
  provider: SourceId,
  instance: SourceId,
  key: SourceKey,
  kind: z28.enum(["status", "comment"]),
  trigger: SourceWriteTrigger,
  // The status asked for, or the comment's text.
  detail: z28.string(),
  // Where the comment's text came from, when a rule wrote it.
  origin: z28.enum(["report", "last-reply", "user"]).nullable(),
  state: SourceWriteState,
  // The status after the move, or the comment's id and link on the tracker.
  result: z28.string().nullable(),
  url: z28.string().nullable(),
  reason: z28.string().nullable(),
  createdAt: z28.number(),
  updatedAt: z28.number(),
  // Of a rule's write: whose the issue was found to be, and the lane the rule came from (a type
  // id, or * for the source's own rules). Absent on a write by hand and on older records.
  guard: SourceOwnership.optional(),
  lane: z28.string().max(500).optional(),
  // A dry run: detail is what would have been written, and nothing was.
  planned: z28.boolean().optional(),
  // How many times a status move was tried before this record of it.
  attempts: z28.number().int().nonnegative().optional(),
  // An undelivered rule to resume when the user retries after a source outage.
  intentId: z28.number().int().positive().optional(),
  // What core wrote it for besides a rule or the user: 'question', an automatic run asking on the
  // issue (trigger manual, origin report). A plain string, so one a later core adds still parses.
  purpose: z28.string().max(64).optional(),
  // Whom a question mentions, for a plugin that writes mentions itself; kept so a retry does too.
  mentions: z28.array(SourceUser).max(20).optional()
});
var SOURCE_OUTCOMES = ["delivered", "answered", "needs_input", "blocked"];
var SourceOutcome = z28.enum(SOURCE_OUTCOMES);
var SourceTaskProposal = z28.object({
  title: z28.string().trim().min(1).max(200),
  details: z28.string().trim().min(1).max(1e5),
  agent: AgentKind,
  model: z28.string().trim().min(1).max(200).nullable().optional(),
  effort: z28.string().trim().min(1).max(200).nullable().optional(),
  modelProvider: ModelProviderId.nullable().optional(),
  dependsOn: z28.array(z28.string().uuid()).max(50).optional(),
  repos: z28.array(z28.object({
    path: z28.string().trim().min(1).max(4e3),
    reference: z28.boolean().optional(),
    startRef: z28.string().trim().min(1).max(500).nullable().optional()
  }).strict()).min(1).max(10),
  // The saved agent the task is given to (feature source-profiles, Task.profileId).
  profileId: z28.string().uuid().nullable().optional().describe("\u628A\u4EFB\u52A1\u4EA4\u7ED9\u54EA\u4E2A\u667A\u80FD\u4F53\u6267\u884C\uFF1A\u586B\u542F\u52A8\u6307\u4EE4\u91CC\u5217\u51FA\u7684\u667A\u80FD\u4F53 id\uFF0Cagent \u586B\u5B83\u6240\u7528\u7684\u5916\u90E8\u667A\u80FD\u4F53\u3002\u586B\u4E86\u5C31\u7528\u8FD9\u4E2A\u667A\u80FD\u4F53\u81EA\u5DF1\u7684\u6A21\u578B\u548C\u6A21\u578B\u670D\u52A1\u5546\uFF0Cmodel\u3001effort\u3001modelProvider \u4E0D\u7528\u586B\u3002\u4E0D\u586B\u6309 agent \u6267\u884C\u3002")
}).strict();
var SourceTaskDraft = z28.object({ id: z28.string().uuid(), task: SourceTaskProposal, squadId: z28.string().uuid().optional() });
var SourceReport = z28.object({
  text: z28.string().max(MAX_SOURCE_REPORT),
  updatedAt: z28.number(),
  outcome: SourceOutcome.optional(),
  verification: z28.string().max(SOURCE_REPORT_LIMIT).optional(),
  question: z28.string().max(SOURCE_REPORT_LIMIT).optional(),
  blocker: z28.string().max(SOURCE_REPORT_LIMIT).optional()
});
var SourceWritePlan = z28.object({
  target: SourceUpdateTarget,
  trigger: z28.enum(["start", "review", "done"]),
  ownership: SourceOwnership,
  dryRun: z28.boolean(),
  // The lane the rules come from, and whether it leaves issues of this type alone.
  lane: z28.string(),
  off: z28.boolean().default(false),
  status: z28.string(),
  actions: z28.array(z28.object({
    kind: z28.enum(["status", "comment"]),
    // The status it would move to, or the comment's text (empty when written from the last reply).
    detail: z28.string(),
    will: z28.boolean(),
    reason: z28.string().nullable()
  }))
});
var SourceWriteback = z28.object({
  target: SourceUpdateTarget,
  supported: z28.boolean(),
  // Whether the tracker takes comments, or only status moves.
  comments: z28.boolean().default(true),
  report: SourceReport.nullable(),
  writes: z28.array(SourceWrite),
  // A task from a chat platform whose summary goes back to its thread: its agent drafts one too,
  // though there is no issue to write back to. Older cores leave it out.
  reportable: z28.boolean().optional()
});

// ../protocol/src/plugin-browser.ts
import { z as z29 } from "zod";
var SiteId = z29.string().regex(/^[a-z][a-z0-9-]{0,31}$/);
var SitePath = z29.string().min(1).max(4096).refine((value) => value.startsWith("/") && !value.startsWith("//") && !/[\\\r\n]/.test(value));
var SiteOrigin = z29.string().max(300).refine((value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.origin === value && !url.username && !url.password;
  } catch {
    return false;
  }
});
var PluginBrowserSite = z29.object({
  id: SiteId,
  origin: SiteOrigin,
  requestOrigins: z29.array(SiteOrigin).max(8).optional(),
  loginPath: SitePath
});
var PluginBrowserRequest = z29.discriminatedUnion("action", [
  z29.object({ action: z29.literal("open"), site: SiteId }),
  z29.object({ action: z29.literal("status"), site: SiteId }),
  z29.object({ action: z29.literal("disconnect"), site: SiteId }),
  z29.object({
    action: z29.literal("request"),
    site: SiteId,
    path: SitePath,
    origin: SiteOrigin.optional(),
    timeoutMs: z29.number().int().min(1e3).max(4e4).optional(),
    method: z29.enum(["GET", "POST"]).default("GET"),
    headers: z29.record(z29.string().max(80), z29.string().max(4096)).default({}),
    // base64: the body is bytes (an upload's multipart form), decoded by the host before sending.
    // Needs a core that declares browser-binary; an older one would send the text as it is.
    bodyEncoding: z29.enum(["text", "base64"]).optional(),
    body: z29.string().max(4 * 1024 * 1024).optional()
  }).refine((request) => request.bodyEncoding !== "base64" || /^[A-Za-z0-9+/]*={0,2}$/.test(request.body ?? ""), { message: "base64 \u6B63\u6587\u683C\u5F0F\u4E0D\u5BF9", path: ["body"] })
]);
var PluginBrowserResponse = z29.object({ status: z29.number().int(), headers: z29.record(z29.string(), z29.string()), body: z29.string().max(4 * 1024 * 1024) });
var PluginBrowserResult = z29.object({ connected: z29.boolean(), tabId: z29.string().optional(), response: PluginBrowserResponse.optional() });

// ../protocol/src/plugin-events.ts
import { z as z30 } from "zod";
var PLUGIN_EVENTS = [
  "task.created",
  "task.deleted",
  "task.statusChanged",
  "conversation.created",
  "conversation.archived",
  "turn.ended",
  "request.waiting",
  "pullRequest.changed",
  "source.itemArrived",
  "source.commentArrived",
  "quota.alert",
  "plugin.installed",
  "plugin.updated",
  "plugin.uninstalling"
];
var PluginEventName = z30.enum(PLUGIN_EVENTS);
var PLUGIN_EVENT_SCOPES = {
  "task.created": "tasks:read",
  "task.deleted": "tasks:read",
  "task.statusChanged": "tasks:read",
  "conversation.created": "conversations:read",
  "conversation.archived": "conversations:read",
  "turn.ended": "conversations:read",
  "request.waiting": "conversations:read",
  "pullRequest.changed": "workspace:read",
  "source.itemArrived": "sources:read",
  "source.commentArrived": "sources:read",
  "quota.alert": "usage:read",
  "plugin.installed": null,
  "plugin.updated": null,
  "plugin.uninstalling": null
};
var MAX_PLUGIN_EVENT_BATCH = 20;
var PluginEvent = z30.object({ name: PluginEventName, at: z30.number(), data: z30.record(z30.string(), z30.json()) });
var TaskId = z30.object({ taskId: z30.string() });
var ConversationRef = z30.object({ conversationId: z30.string(), taskId: z30.string().nullable() });
var PLUGIN_EVENT_DATA = {
  "task.created": TaskId,
  "task.deleted": TaskId,
  "task.statusChanged": z30.object({ taskId: z30.string(), before: z30.string(), after: z30.string() }),
  "conversation.created": ConversationRef,
  "conversation.archived": ConversationRef,
  // outcome: completed, interrupted or failed; failure: why it failed, where Antumi knows.
  "turn.ended": ConversationRef.extend({
    outcome: z30.string(),
    failure: z30.string().nullable(),
    durationMs: z30.number().nullable(),
    usage: z30.object({ input: z30.number().nullable(), output: z30.number().nullable(), total: z30.number().nullable() }).nullable()
  }),
  // kind: approval or question. Only a reminder: a plugin cannot answer either.
  "request.waiting": ConversationRef.extend({ kind: z30.string() }),
  "pullRequest.changed": z30.object({ taskId: z30.string(), pullRequests: z30.array(z30.object({ number: z30.number(), state: z30.string().nullable(), draft: z30.boolean().nullable() })) }),
  "source.itemArrived": z30.object({ provider: z30.string(), instance: z30.string(), key: z30.string() }),
  "source.commentArrived": z30.object({ provider: z30.string(), instance: z30.string(), key: z30.string() }),
  // window: five-hour, weekly, key, balance and the like; level: low, exhausted or restored. The
  // account is not given: agent is null for a model provider's quota.
  "quota.alert": z30.object({ agent: z30.string().nullable(), window: z30.string(), model: z30.string().nullable(), level: z30.string(), resetsAt: z30.number().nullable() }),
  "plugin.installed": z30.object({}),
  "plugin.updated": z30.object({ previousVersion: z30.string() }),
  "plugin.uninstalling": z30.object({})
};

// ../protocol/src/plugin-host.ts
import { z as z33 } from "zod";

// ../protocol/src/plugin-access.ts
import { z as z32 } from "zod";

// ../protocol/src/plugin-tools.ts
import { z as z31 } from "zod";
var MAX_PLUGIN_TOOLS = 16;
var MAX_PLUGIN_TOOL_SCHEMA_BYTES = 8 * 1024;
var MAX_PLUGIN_TOOL_ARGS_BYTES = 256 * 1024;
var PLUGIN_TOOL_TEXT_LIMIT = 5e4;
var nestedWithin = (value, levels) => typeof value !== "object" || value === null || levels > 0 && Object.values(value).every((each) => nestedWithin(each, levels - 1));
function jsonObject(what, maxBytes) {
  return z31.preprocess((value, context) => {
    const refusal = !nestedWithin(value, 32) ? `${what} nest at most 32 deep` : new TextEncoder().encode(JSON.stringify(value) ?? "").length > maxBytes ? `${what} are at most ${maxBytes} bytes of JSON` : null;
    if (refusal) context.addIssue({ code: "custom", message: refusal });
    return value;
  }, z31.record(z31.string(), z31.json()));
}
var PluginToolName = z31.string().regex(/^[a-z][a-z0-9_]{0,23}$/);
var Title3 = z31.string().min(1).max(64);
var Description = z31.string().min(1).max(1e3);
var PropertyName = /^[A-Za-z0-9_.-]{1,64}$/;
var PluginToolSchema = jsonObject("inputSchema contents", MAX_PLUGIN_TOOL_SCHEMA_BYTES).refine((schema) => schema.type === "object", { message: "An inputSchema is a JSON Schema of type object" }).refine((schema) => !["oneOf", "anyOf", "allOf", "$ref"].some((key) => key in schema), { message: "An inputSchema takes no oneOf, anyOf, allOf or $ref at its top level" }).refine(({ properties }) => properties === void 0 || typeof properties === "object" && properties !== null && !Array.isArray(properties) && Object.keys(properties).every((name) => PropertyName.test(name)), { message: "An inputSchema names its properties with letters, digits, _, . and -" });
var PluginTool = z31.object({
  name: PluginToolName,
  title: Title3,
  description: Description,
  translations: translationsOf(z31.object({ title: Title3.optional(), description: Description.optional() })).optional(),
  inputSchema: PluginToolSchema,
  readOnly: z31.literal(true).optional()
});
var PluginToolArgs = jsonObject("Tool arguments", MAX_PLUGIN_TOOL_ARGS_BYTES);
var PluginToolResult = z31.object({ text: z31.string().max(PLUGIN_TOOL_TEXT_LIMIT), isError: z31.boolean().optional() });
var PluginToolSpec = z31.object({ name: z31.string().max(64), title: z31.string(), description: z31.string(), inputSchema: z31.record(z31.string(), z31.json()), readOnly: z31.boolean() });
function shortHash(text) {
  let hash = 2166136261;
  for (const character of text) hash = Math.imul(hash ^ (character.codePointAt(0) ?? 0), 16777619) >>> 0;
  return hash.toString(36).padStart(7, "0").slice(-6);
}
function idWithin(id, limit) {
  const slug = id.replaceAll(".", "_");
  return slug.length <= limit ? slug : `${(id.split(".").at(-1) ?? id).slice(0, limit - 7).replace(/-+$/, "")}-${shortHash(id)}`;
}
var pluginToolsRecordName = (pluginId) => idWithin(pluginId, 32);

// ../protocol/src/plugin-access.ts
var PLUGIN_ACCESS_SCOPES = ["tasks:read", "tasks:write", "conversations:read", "conversations:content", "conversations:send", "workspace:read", "sources:read", "agents:read", "usage:read", "routines:run", "model:quick", "notify", "conversations:manage", "tasks:edit", "tools:refuse", "composer:draft", "pullRequests:read"];
var PluginAccessScope = z32.enum(PLUGIN_ACCESS_SCOPES);
var Why = z32.string().max(200);
var HttpsOrigin = z32.string().max(300).refine((value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.origin === value;
  } catch {
    return false;
  }
});
var PluginAccessGrant = z32.object({ scope: PluginAccessScope, why: Why.optional(), translations: translationsOf(z32.object({ why: Why.optional() })).optional() });
var PluginFileAccess = z32.object({ path: z32.string().min(1).max(500), mode: z32.enum(["read", "write"]) });
var PluginAccess = z32.object({
  antumi: z32.array(PluginAccessGrant).max(32).refine((grants) => new Set(grants.map((grant) => grant.scope)).size === grants.length).default([]),
  network: z32.array(HttpsOrigin).max(32).default([]),
  files: z32.array(PluginFileAccess).max(16).default([]),
  processes: z32.array(z32.string().min(1).max(200)).max(16).default([]),
  networkFromSettings: z32.literal(true).optional()
});
var readableGrants = z32.array(z32.unknown()).transform((grants) => grants.flatMap((grant) => {
  const parsed = PluginAccessGrant.safeParse(grant);
  return parsed.success ? [parsed.data] : [];
}));
var readableAccess = PluginAccess.extend({ antumi: readableGrants });
var PluginEnvNames = z32.array(z32.string().regex(/^[A-Z_][A-Z0-9_]*$/)).max(32);
var PluginAccessAdded = PluginAccess.extend({
  code: z32.literal(true).optional(),
  mcpServers: z32.array(z32.object({ name: McpServerName, url: z32.string().max(2048).optional(), tools: z32.literal(true).optional() })).max(16).optional(),
  env: PluginEnvNames.optional()
});
var readableAccessAdded = PluginAccessAdded.extend({ antumi: readableGrants });

// ../protocol/src/plugin-host.ts
var PluginCallContext = z33.object({
  settings: z33.record(z33.string(), PluginSettingValue),
  secrets: z33.record(z33.string(), z33.string()),
  locale: UiLocale,
  language: InterfaceLanguage.optional(),
  dataDir: z33.string().min(1).max(4096)
});
var PLUGIN_HOST_FEATURE = "host-api";
var MAX_PLUGIN_HOST_IN_FLIGHT = 4;
var MAX_PLUGIN_HOST_PER_CALL = 64;
var PLUGIN_HOST_ERRORS = ["access-denied", "unknown-method", "invalid-params", "rate-limited", "storage-full", "not-found", "agent-unsupported", "failed"];
var PluginHostErrorCode = z33.enum(PLUGIN_HOST_ERRORS);
var PluginHostRequest = z33.object({ type: z33.literal("host"), id: z33.string().min(1).max(100), method: z33.string().min(1).max(64), params: z33.unknown() });
var PluginHostAnswer = z33.object({
  type: z33.literal("hostResult"),
  id: z33.string().max(100),
  result: z33.unknown().optional(),
  error: z33.object({ code: z33.string().max(64), message: z33.string().max(2e3) }).optional()
});
var MAX_PLUGIN_STORAGE_KEY = 128;
var MAX_PLUGIN_STORAGE_VALUE = 64 * 1024;
var MAX_PLUGIN_STORAGE_BYTES = 1024 * 1024;
var StorageKey = z33.string().min(1).max(MAX_PLUGIN_STORAGE_KEY);
var pluginJsonBytes = (value) => new TextEncoder().encode(JSON.stringify(value)).length;
var StorageValue = z33.json().refine((value) => pluginJsonBytes(value) <= MAX_PLUGIN_STORAGE_VALUE, { message: `A stored value is at most ${MAX_PLUGIN_STORAGE_VALUE} bytes of JSON` });
var pluginHostMethods = {
  // value is absent when nothing is stored under the key.
  "storage.get": { params: z33.object({ key: StorageKey }), result: z33.object({ value: z33.json().optional() }), scope: null },
  "storage.set": { params: z33.object({ key: StorageKey, value: StorageValue }), result: z33.object({}), scope: null },
  "storage.delete": { params: z33.object({ key: StorageKey }), result: z33.object({ deleted: z33.boolean() }), scope: null },
  "storage.keys": { params: z33.object({ prefix: z33.string().max(MAX_PLUGIN_STORAGE_KEY).optional() }), result: z33.object({ keys: z33.array(StorageKey) }), scope: null },
  // Antumi's own data, each under its scope (plugin-host-records.ts).
  ...pluginDataMethods,
  // What a plugin shows of its own: views changing, badges and chat cards (plugin-views.ts).
  ...pluginViewHostMethods
};
var pluginHostSchemas = pluginHostMethods;
var PLUGIN_HOST_UNSAID_METHODS = [
  "storage.get",
  "storage.set",
  "storage.delete",
  "storage.keys",
  "tasks.list",
  "tasks.get",
  "tasks.create",
  "tasks.start",
  "tasks.complete",
  "conversations.list",
  "conversations.get",
  "conversations.items",
  "conversations.create",
  "conversations.send",
  "workspace.changes",
  "workspace.diff",
  "workspace.pullRequest",
  "sources.inbox",
  "sources.item",
  "agents.list",
  "usage.summary",
  "routines.run",
  "model.ask",
  "notify",
  "ui.refresh",
  "ui.setBadge",
  "ui.clearBadge",
  "chat.card"
];
function isPluginHostMethod(method) {
  return Object.hasOwn(pluginHostMethods, method);
}

// ../protocol/src/plugin-mentions.ts
import { z as z34 } from "zod";
var PluginMentionSourceId = z34.string().regex(/^[a-z][a-z0-9-]{0,31}$/);
var PluginMentionSource = z34.object({
  id: PluginMentionSourceId,
  label: z34.string().min(1).max(64),
  translations: translationsOf(z34.object({ label: z34.string().min(1).max(64).optional() })).optional()
});
var MAX_PLUGIN_MENTION_SOURCES = 4;
var MAX_PLUGIN_MENTION_ITEMS = 20;
var WebUrl2 = z34.string().max(2048).url().refine((value) => /^https?:\/\//i.test(value), { message: "An item link must be http or https" });
var PluginMentionItemId = z34.string().min(1).max(200);
var PluginMentionItem = z34.object({ id: PluginMentionItemId, title: z34.string().min(1).max(120), subtitle: z34.string().max(240).optional() });
var PluginMentionResults = z34.object({ items: z34.array(PluginMentionItem).max(MAX_PLUGIN_MENTION_ITEMS) });
var PLUGIN_MENTION_TEXT_LIMIT = 8e3;
var PluginMentionResolved = z34.object({ title: z34.string().min(1).max(120), text: z34.string().max(PLUGIN_MENTION_TEXT_LIMIT), url: WebUrl2.optional() });
var MentionFields = { source: PluginMentionSourceId, conversationId: z34.string().min(1).max(200).optional() };
var PluginMentionRequest = z34.discriminatedUnion("action", [
  z34.object({ ...MentionFields, action: z34.literal("search"), query: z34.string().max(200) }),
  z34.object({ ...MentionFields, action: z34.literal("resolve"), item: PluginMentionItemId })
]);
var PluginMentionAnswer = z34.union([PluginMentionResults, PluginMentionResolved]);

// ../protocol/src/plugin.ts
import { z as z44 } from "zod";

// ../protocol/src/chat-commands.ts
import { z as z35 } from "zod";
var ChatCommandFields = z35.object({
  name: z35.string().trim().min(1).max(40).regex(/^[a-z0-9][a-z0-9_:-]*$/i),
  description: z35.string().trim().max(200),
  prompt: z35.string().trim().min(1).max(2e4),
  // Offered only in conversations on this folder; null, in every conversation.
  projectPath: z35.string().min(1).nullable()
});
var SavedChatCommand = ChatCommandFields.extend({
  id: z35.string().uuid(),
  createdAt: z35.number(),
  // When it was pinned above the composer, which orders the pinned ones; null or absent, not pinned.
  pinnedAt: z35.number().nullable().optional(),
  // The plugin this command came from, which keeps it read-only for the user; null or absent, the user's own.
  pluginId: z35.string().max(200).nullable().optional(),
  // Feature plugin-commands: the plugin command this one runs instead of expanding its prompt (which
  // then holds the description, for a client that does not know run).
  run: z35.string().max(64).optional()
});

// ../protocol/src/plugin-schedules.ts
import { z as z36 } from "zod";

// ../protocol/src/cron.ts
var MONTHS = "JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC".split(" ");
var WEEKDAYS = "SUN MON TUE WED THU FRI SAT".split(" ");
function parseField(field, min, max, names = []) {
  const number = (text) => /^\d+$/.test(text) ? Number(text) : names.indexOf(text.toUpperCase()) + min;
  const values = /* @__PURE__ */ new Set();
  for (const item of field.split(",")) {
    const match = /^(\*|[\da-z]+)(?:-([\da-z]+))?(?:\/(\d+))?$/i.exec(item);
    if (!match) return null;
    const [, first, last, stride] = match;
    if (first === void 0) return null;
    const from = first === "*" ? min : number(first);
    const to = first === "*" ? max : last === void 0 ? from : number(last);
    if (from < min || to > max || from > to || first === "*" && last !== void 0) return null;
    const step = stride === void 0 ? 1 : Number(stride);
    if (!Number.isSafeInteger(step) || step < 1 || stride !== void 0 && first !== "*" && last === void 0) return null;
    for (let value = from; value <= to; value += step) values.add(value);
  }
  return { values: [...values].sort((a, b) => a - b), wildcard: field.startsWith("*") };
}
var MAX_CRON_LENGTH = 256;
function parseCron(expression) {
  if (expression.length > MAX_CRON_LENGTH) return null;
  const [minute, hour, day, month, weekday, extra] = expression.trim().split(/[ \t]+/);
  if (!minute || !hour || !day || !month || !weekday || extra !== void 0) return null;
  const minutes = parseField(minute, 0, 59);
  const hours = parseField(hour, 0, 23);
  const days = parseField(day, 1, 31);
  const months = parseField(month, 1, 12, MONTHS);
  const weekdays = parseField(weekday, 0, 7, WEEKDAYS);
  return minutes && hours && days && months && weekdays ? { minutes, hours, days, months, weekdays } : null;
}
var GREGORIAN_CYCLE_MONTHS = 400 * 12;

// ../protocol/src/plugin-schedules.ts
var MIN_PLUGIN_SCHEDULE_MINUTES = 5;
var PluginScheduleId = z36.string().regex(/^[a-z][a-zA-Z0-9-]{0,31}$/);
function cronSpaced(expression) {
  const cron = parseCron(expression);
  if (!cron) return false;
  const minutes = cron.minutes.values;
  if (minutes.length < 2) return true;
  let previous = (minutes.at(-1) ?? 0) - 60;
  for (const minute of minutes) {
    if (minute - previous < MIN_PLUGIN_SCHEDULE_MINUTES) return false;
    previous = minute;
  }
  return true;
}
var PluginSchedule = z36.union([
  z36.strictObject({ id: PluginScheduleId, every: z36.number().int().min(MIN_PLUGIN_SCHEDULE_MINUTES).max(7 * 24 * 60) }),
  z36.strictObject({ id: PluginScheduleId, cron: z36.string().max(MAX_CRON_LENGTH).refine(cronSpaced, { message: `A cron schedule must be valid and fire at most every ${MIN_PLUGIN_SCHEDULE_MINUTES} minutes` }) })
]);

// ../protocol/src/plugin-file-viewers.ts
import { z as z37 } from "zod";
var MAX_PLUGIN_FILE_VIEWERS = 8;
var MAX_VIEWER_EXTENSIONS = 32;
var DeclaredTitle2 = z37.string().min(1).max(64);
var PluginFileExtension = z37.string().regex(/^[a-z0-9][a-z0-9_+-]{0,15}$/);
var PluginFileViewer = z37.object({
  id: PluginViewId,
  title: DeclaredTitle2,
  translations: translationsOf(z37.object({ title: DeclaredTitle2.optional() })).optional(),
  extensions: z37.array(PluginFileExtension).min(1).max(MAX_VIEWER_EXTENSIONS).refine((extensions) => new Set(extensions).size === extensions.length, { message: "A viewer names each extension once" }),
  // Its HTML, in a directory of its own inside the package (as a page's entry).
  entry: z37.string().min(1).max(240)
});
var readableFileViewers = z37.array(z37.unknown()).transform((viewers) => viewers.flatMap((viewer) => {
  const parsed = PluginFileViewer.safeParse(viewer);
  return parsed.success ? [parsed.data] : [];
}));
var PluginFileExtensions = z37.array(PluginFileExtension).max(MAX_PLUGIN_FILE_VIEWERS * MAX_VIEWER_EXTENSIONS);

// ../protocol/src/plugin-quotas.ts
import { z as z38 } from "zod";
var MAX_PLUGIN_QUOTAS = 4;
var PluginQuotaId = z38.string().regex(/^[a-z][a-z0-9-]{0,31}$/);
var Title4 = z38.string().min(1).max(64);
var PluginQuotaDeclaration = z38.object({
  id: PluginQuotaId,
  title: Title4,
  translations: translationsOf(z38.object({ title: Title4.optional() })).optional(),
  // Its mark; the plugin's own without one.
  icon: PluginIcon.optional()
});
var PluginSubject = z38.string().min(1).max(200).regex(/^\S+$/).refine((subject) => subject !== "default" && !/^[^@]+@[^@]+\.[^@]+$/.test(subject), { message: "subject is the service's own identifier of the account, not an email address or a constant" });
var EARLIEST_RESET = 9466848e5;
var PluginQuotaReading = z38.object({
  // The account it is of, which a check-in on this quota needs (contributes.checkins).
  subject: PluginSubject.optional(),
  plan: z38.string().max(120).nullable().optional(),
  windows: z38.array(z38.object({
    windowMinutes: z38.number().int().positive(),
    usedPercent: z38.number().min(0).max(100),
    resetsAt: z38.number().min(EARLIEST_RESET, { message: "resetsAt is Unix milliseconds, and this looks like seconds: multiply it by 1000" }).nullable().optional(),
    // Set when the limit is one model's.
    model: z38.string().min(1).max(120).nullable().optional(),
    // What to call it in place of its length, in the user's language: an add-on pack beside the
    // plan's own month.
    label: z38.string().trim().min(1).max(24).nullable().optional()
  })).max(20).optional(),
  wallet: z38.object({ balance: z38.string().trim().min(1).max(60) }).nullable().optional(),
  // When to read it again. One out of bounds is held to them (PLUGIN_QUOTA_READ_MINUTES), not
  // refused: it may be what the user typed into a setting of the plugin's.
  nextReadMinutes: z38.number().positive().nullable().optional()
}).superRefine(({ windows = [], wallet }, context) => {
  if (windows.length === 0 && !wallet) context.addIssue({ code: "custom", message: "A reading has at least one window or a wallet" });
  const seen = /* @__PURE__ */ new Set();
  windows.forEach(({ windowMinutes, model, label }, index) => {
    const key = JSON.stringify([windowMinutes, model ?? null, label ?? null]);
    if (seen.has(key)) context.addIssue({ code: "custom", path: ["windows", index], message: "Two windows have the same windowMinutes, model and label" });
    seen.add(key);
  });
});

// ../protocol/src/plugin-engines.ts
import { z as z40 } from "zod";

// ../protocol/src/plugin-checkins.ts
import { z as z39 } from "zod";
var MAX_PLUGIN_CHECKINS = 4;
var PluginCheckinId = PluginQuotaId;
var TimeZone = z39.string().min(1).max(64).regex(/^[A-Za-z]/).refine((zone) => {
  try {
    return Boolean(new Intl.DateTimeFormat("en", { timeZone: zone }));
  } catch {
    return false;
  }
}, { message: "timeZone is an IANA time zone, such as Asia/Shanghai" });
var PluginCheckinDeclaration = z39.strictObject({
  id: PluginCheckinId,
  target: z39.strictObject({ quota: PluginQuotaId }),
  // Where the service's day begins and ends: one reward per calendar day there.
  timeZone: TimeZone
});
var PLUGIN_CHECKINS_SINCE = "0.23.4-beta.3";
var PluginServiceDay = z39.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((day) => {
  const at = /* @__PURE__ */ new Date(`${day}T00:00:00Z`);
  return !Number.isNaN(at.getTime()) && at.toISOString().startsWith(day);
}, { message: "A day is written YYYY-MM-DD" });
var PluginCheckinReward = z39.object({ amount: z39.number().nonnegative(), unit: z39.string().trim().min(1).max(16) });
var Told = {
  subject: PluginSubject.optional(),
  serviceDay: PluginServiceDay.optional(),
  streakDays: z39.number().int().nonnegative().optional(),
  // Plain text for the user. Never a credential, an account's identifier or a response's body.
  message: z39.string().max(300).optional()
};
var PluginCheckinInspection = z39.object({ ...Told, state: z39.enum(["available", "done", "inactive", "ineligible", "needs_action", "unknown"]) }).refine(({ state, subject }) => subject !== void 0 || state !== "available" && state !== "done", { message: "available and done name the account they are of (subject)", path: ["subject"] });
var PluginCheckinReceipt = z39.object({ ...Told, state: z39.enum(["claimed", "done", "inactive", "ineligible", "captcha", "action_required", "failed", "unconfirmed"]), reward: PluginCheckinReward.optional() });
var PluginCheckinClaim = z39.object({ expectedSubject: PluginSubject, expectedDay: PluginServiceDay, attemptId: z39.string().uuid() });
var PluginCheckinPhase = z39.enum(["off", "changed", "identity", "unchecked", "available", "done", "inactive", "ineligible", "needs_action", "unknown", "pending", "failed"]);
var PluginCheckinProblem = z39.enum(["request-failed", "day-end", "clock", "records"]);
var PluginCheckinMode = z39.enum(["off", "manual"]);
var PluginCheckin = z39.object({
  plugin: z39.string().max(120),
  id: z39.string().max(32),
  quota: z39.string().max(32),
  phase: PluginCheckinPhase,
  busy: z39.enum(["inspect", "claim"]).optional(),
  // changed: whether the account or the declaration is what changed.
  changed: z39.enum(["account", "declaration"]).optional().catch(void 0),
  problem: PluginCheckinProblem.optional().catch(void 0),
  // The account the quota's reading is of (PluginQuota.identity). A client shows an action only beside
  // a reading with the same one; absent, there is none to act for.
  identity: z39.string().max(64).optional(),
  // What the user is looking at, for a claim or turning it on to name: core refuses an older one.
  revision: z39.string().max(64),
  // When the service's day ends, Unix milliseconds: what is said of today is void from then.
  dayEndsAt: z39.number(),
  streakDays: z39.number().int().nonnegative().optional(),
  // Only from the claim that got it.
  reward: PluginCheckinReward.optional(),
  message: z39.string().max(300).optional(),
  checkedAt: z39.number().optional()
});
var PluginCheckins = z39.object({ checkins: z39.array(z39.unknown()).transform((checkins) => checkins.flatMap((checkin) => {
  const parsed = PluginCheckin.safeParse(checkin);
  return parsed.success ? [parsed.data] : [];
})) });

// ../protocol/src/plugin-engines.ts
var some = (shape) => (contributes) => shape.safeParse(contributes).success;
var someSetting = (shape) => some(z40.object({ settings: z40.array(z40.unknown()).refine((settings) => settings.some((setting) => shape.safeParse(setting).success)) }));
var PLUGIN_ENGINE_FLOORS = [
  { id: "folder", since: "0.26.0", name: "a setting that has folder", declared: someSetting(z40.object({ folder: z40.boolean() })) },
  { id: "panelWhen", since: "0.23.5-beta.1", name: "a panel that has when", declared: some(z40.object({ views: z40.array(z40.unknown()).refine((views) => views.some((view) => z40.object({ when: z40.looseObject({}) }).safeParse(view).success)) })) },
  { id: "memory", since: "0.23.4-beta.4", name: "a memory store (contributes.memory)", declared: some(z40.object({ memory: z40.looseObject({}) })) },
  // Even when false: an older Antumi drops the key all the same.
  { id: "bindsCredential", since: "0.23.4-beta.4", name: "a setting that has bindsCredential", declared: someSetting(z40.object({ bindsCredential: z40.boolean() })) },
  { id: "requiredUnless", since: "0.23.4-beta.4", name: "a setting that has requiredUnless", declared: someSetting(z40.object({ requiredUnless: z40.string() })) },
  { id: "checkins", since: PLUGIN_CHECKINS_SINCE, name: "check-ins", declared: some(z40.object({ checkins: z40.array(z40.unknown()).min(1) })) }
];
var versionParts = (version) => {
  const [, core = "", prerelease] = /^(\d+\.\d+\.\d+)(?:-([0-9A-Za-z.-]+))?$/.exec(version) ?? [];
  return { core: core.split(".").map(Number), prerelease: prerelease?.split(".") };
};
function versionAtLeast(version, floor) {
  const a = versionParts(version);
  const b = versionParts(floor);
  for (let index = 0; index < 3; index++) {
    const difference = (a.core[index] ?? 0) - (b.core[index] ?? 0);
    if (difference !== 0) return difference > 0;
  }
  if (!a.prerelease || !b.prerelease) return !a.prerelease;
  for (let index = 0; index < Math.max(a.prerelease.length, b.prerelease.length); index++) {
    const left = a.prerelease[index];
    const right = b.prerelease[index];
    if (left === void 0 || right === void 0) return right === void 0;
    if (left === right) continue;
    const numbers = [/^\d+$/.test(left), /^\d+$/.test(right)];
    if (numbers[0] && numbers[1]) return Number(left) > Number(right);
    return numbers[0] === numbers[1] ? left > right : !numbers[0];
  }
  return true;
}
function enginesStartAt(range, since) {
  return range.split("||").every((alternative) => alternative.trim().split(/\s+/).some((part) => {
    const lowest = /^>=(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$/.exec(part)?.[1];
    return lowest !== void 0 && versionAtLeast(lowest, since);
  }));
}
function unmetEngineFloor(contributes, range) {
  return PLUGIN_ENGINE_FLOORS.find((floor) => floor.declared(contributes) && !enginesStartAt(range, floor.since)) ?? null;
}

// ../protocol/src/plugin-platforms.ts
import { z as z41 } from "zod";
var PLUGIN_PLATFORMS = ["windows", "macos", "linux"];
var PluginPlatform = z41.enum(PLUGIN_PLATFORMS);
var PluginPlatforms = z41.array(PluginPlatform).min(1).max(PLUGIN_PLATFORMS.length).refine((platforms) => new Set(platforms).size === platforms.length, { message: "platforms repeats a system" });

// ../protocol/src/plugin-styles.ts
import { z as z42 } from "zod";
var MAX_PLUGIN_STYLE_FILES = 8;
var PLUGIN_THEME_FILE_BYTES = 64 * 1024;
var PLUGIN_PALETTE_FILE_BYTES = 16 * 1024;
var PLUGIN_PALETTE_VALUE_MAX = 80;
var COMPONENT = /^(?:[+-]?(?:\d+\.?\d*|\.\d+)(?:%|deg|turn|rad|grad)?|none)$/;
var HEX = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
var FUNCTION = /^(rgba?|hsla?|oklch|oklab|lab|lch)\(([^()]*)\)$/i;
var MIX_SPACE = /^in (?:srgb|srgb-linear|display-p3|lab|oklab|lch|oklch|hsl|hwb|xyz)(?: (?:shorter|longer|increasing|decreasing) hue)?$/;
var MIX_STOP = /^(.+?)(?: (\d+(?:\.\d+)?)%)?$/;
function topLevelParts(text) {
  const parts = [];
  let depth = 0;
  let from = 0;
  for (const [at, character] of [...text].entries()) {
    if (character === "(") depth++;
    else if (character === ")" && --depth < 0) return null;
    else if (character === "," && depth === 0) {
      parts.push(text.slice(from, at));
      from = at + 1;
    }
  }
  if (depth !== 0) return null;
  parts.push(text.slice(from));
  return parts.map((part) => part.trim());
}
function plainColour(value, depth) {
  if (HEX.test(value)) return true;
  const call = FUNCTION.exec(value);
  if (call) return (call[2] ?? "").split(/[\s,/]+/).filter(Boolean).every((part) => COMPONENT.test(part));
  const mix = /^color-mix\((.*)\)$/i.exec(value);
  if (!mix || depth > 1) return false;
  const parts = topLevelParts(mix[1] ?? "");
  if (!parts || parts.length !== 3 || !MIX_SPACE.test((parts[0] ?? "").toLowerCase())) return false;
  return parts.slice(1).every((stop) => {
    const [, colour, share] = MIX_STOP.exec(stop) ?? [];
    return colour !== void 0 && plainColour(colour.trim(), depth + 1) && (share === void 0 || Number(share) <= 100);
  });
}
function paletteValueProblem(value) {
  if (value.length > PLUGIN_PALETTE_VALUE_MAX) return "too-long";
  if (/[;{}\\<>"'@]|\/\*|url|var\(|expression|attr\(|env\(|image/i.test(value)) return "not-plain-colour";
  return plainColour(value.trim(), 0) ? null : "not-plain-colour";
}
var PluginPaletteId = z42.string().regex(/^[a-z][a-z0-9-]{0,31}$/);
var PluginPaletteToken = z42.string().regex(/^--[a-z][a-z0-9-]{0,40}$/);
var PaletteColour = z42.string().superRefine((value, context) => {
  const problem = paletteValueProblem(value);
  if (problem) context.addIssue({ code: "custom", message: `${JSON.stringify(value.slice(0, 40))} is ${problem === "too-long" ? `longer than ${PLUGIN_PALETTE_VALUE_MAX} characters` : "not a plain colour"}`, params: { paletteValue: problem, value: value.slice(0, 40) } });
});
var PaletteValueParams = z42.object({ paletteValue: z42.enum(["too-long", "not-plain-colour"]), value: z42.string() });
var PaletteSide = z42.record(PluginPaletteToken, PaletteColour).refine((tokens2) => Object.keys(tokens2).length <= 64, { message: "A palette side holds at most 64 tokens" });
var PluginPaletteFile = z42.object({
  format: z42.literal("antumi-palette"),
  version: z42.literal(1),
  id: PluginPaletteId,
  name: z42.string().trim().min(1).max(64),
  translations: translationsOf(z42.object({ name: z42.string().min(1).max(64).optional() })).optional(),
  light: PaletteSide,
  dark: PaletteSide
});
var PluginThemeShape = z42.object({ format: z42.literal("antumi-markdown-theme"), version: z42.literal(1), name: z42.string().trim().min(1).max(80), css: z42.string().max(PLUGIN_THEME_FILE_BYTES).optional() });
var PluginStyleFiles = z42.object({
  themes: z42.array(z42.object({ path: z42.string().min(1).max(240), theme: z42.unknown() })).max(MAX_PLUGIN_STYLE_FILES),
  palettes: z42.array(z42.object({ path: z42.string().min(1).max(240), palette: z42.unknown() })).max(MAX_PLUGIN_STYLE_FILES)
});

// ../protocol/src/plugin-memory.ts
import { z as z43 } from "zod";
var MEMORY_SCOPES = PROMPT_CONTEXT_SCOPES;
var PluginMemoryDeclaration = z43.object({
  label: z43.string().min(1).max(64),
  translations: translationsOf(z43.object({ label: z43.string().min(1).max(64).optional() })).optional(),
  // Whether it also takes the user's messages to keep.
  remember: z43.boolean().optional()
});
var PluginMemoryMessage = z43.object({
  text: z43.string().max(PROMPT_CONTEXT_MESSAGE_LIMIT),
  conversationId: z43.string().min(1).max(200).optional(),
  at: z43.number().optional(),
  project: z43.string().min(1).max(4096).optional()
});
var PluginMemoryAnswer = PluginPromptContextAnswer;

// ../protocol/src/plugin.ts
var PLUGIN_PROTOCOL_VERSION = 1;
var PluginId = z44.string().max(120).regex(/^[a-z][a-z0-9-]*(?:\.[a-z][a-z0-9-]*)+$/);
var PluginVersion = z44.string().max(80).regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?$/);
var PluginSource = z44.object({
  id: SourceId,
  name: z44.string().min(1).max(64),
  settings: z44.array(SettingField).max(32),
  commentSync: z44.literal(1).optional(),
  writeback: z44.literal(1).optional(),
  // With writeback: the tracker takes no comments through its API, only status moves.
  writebackComment: z44.literal(false).optional(),
  // With writeback: comment takes mentions and writes them as the tracker's own (SDK 0.8.0); without
  // it, core puts the names before the text as plain @name.
  commentMentions: z44.literal(1).optional(),
  // With writeback: how settings offer each stage's status (docs/SOURCE-WRITEBACK.md).
  writebackRules: WritebackRuleHints.optional(),
  // With writeback: the issue types the tracker has, where they are fixed, each with its own stages.
  writebackTypes: z44.array(WritebackType).max(32).optional()
});
var PluginPageId = z44.string().regex(/^[a-z][a-z0-9-]{0,31}$/);
var MAX_PLUGIN_ICON_BYTES = 16 * 1024;
var imageSize = (value) => value.length / 4 * 3 - (value.endsWith("==") ? 2 : value.endsWith("=") ? 1 : 0);
var PluginIconFile = z44.strictObject({ file: z44.string().min(1).max(240).regex(/\.(?:svg|png)$/, { message: "An icon file is an .svg or a .png" }) });
var ICON_DATA_PREFIX = /^data:image\/(?:svg\+xml|png);base64,/;
var PluginIconImage = z44.object({
  data: z44.string().max("data:image/svg+xml;base64,".length + Math.ceil(MAX_PLUGIN_ICON_BYTES / 3) * 4).refine((value) => {
    const base64 = value.replace(ICON_DATA_PREFIX, "");
    return base64 !== value && base64.length > 0 && base64.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(base64) && imageSize(base64) <= MAX_PLUGIN_ICON_BYTES;
  }, { message: "An icon image is an SVG or PNG data URL of at most 16 KiB" })
});
var PluginDisplayIcon = z44.union([PluginIcon, PluginIconImage]);
var PluginPage = z44.object({
  id: PluginPageId,
  label: z44.string().min(1).max(64),
  translations: TextTranslations.optional(),
  entry: z44.string().min(1).max(240),
  // Its sidebar entry's.
  icon: PluginIcon.optional(),
  // settings: drawn in the plugin's settings dialog, under its fields, instead of the sidebar.
  // Absent is the sidebar; an older client ignores it and shows the page there.
  placement: z44.enum(["sidebar", "settings"]).optional()
});
var distinct = (values) => new Set(values).size === values.length;
var PackagePath = z44.string().min(1).max(240);
var PluginTextTranslations = translationsOf(z44.object({ name: z44.string().min(1).max(64).optional(), description: z44.string().max(500).optional() }));
var PluginSkill = z44.object({ path: PackagePath });
var PluginChatCommandFields = ChatCommandFields.omit({ projectPath: true, prompt: true });
var PluginChatCommand = z44.union([
  PluginChatCommandFields.extend({ run: PluginCommandId }),
  PluginChatCommandFields.extend({ prompt: ChatCommandFields.shape.prompt })
]);
var PluginMcpServer = z44.union([
  z44.strictObject({ name: McpServerName, main: PackagePath }),
  z44.strictObject({ name: McpServerName, url: z44.string().max(2048).url().refine((value) => new URL(value).protocol === "https:") })
]);
var PluginPet = z44.object({ path: PackagePath });
var PluginStyleFile = z44.object({ path: PackagePath.refine((path) => path.endsWith(".json"), { message: "A theme or palette is a .json file" }) });
var PLUGIN_CONTRIBUTION_KINDS = ["skill", "chatCommand", "mcpServer", "pet", "markdownTheme", "palette", "tool"];
var PluginContributionKind = z44.enum(PLUGIN_CONTRIBUTION_KINDS);
var MAX_CONTRIBUTIONS = 16;
var needsEntry = "Sources, pages, settings, events, schedules, commands, views, mentions, prompt context, quotas and tools need an entry";
var PluginManifest = z44.object({
  id: PluginId,
  version: PluginVersion,
  name: z44.string().min(1).max(64).optional(),
  description: z44.string().max(500).optional(),
  translations: PluginTextTranslations.optional(),
  // How the market and settings mark it; without one they show the generic plugin icon. A path
  // naming a file too is neither form, rather than a path with the file dropped.
  icon: z44.union([PluginIconFile, PluginIcon.extend({ file: z44.never().optional() })]).optional(),
  engines: z44.object({ antumi: z44.string().min(1).max(100) }),
  // The systems it runs on, all of them without it. An older Antumi drops the key and installs it
  // anyway, so it needs no engine floor: core takes such a record as unchanged (sameManifest).
  platforms: PluginPlatforms.optional(),
  // Plugins from before pages name sources alone. The later keys stay absent rather than empty, so
  // an older manifest reads back exactly as it was saved.
  contributes: z44.object({
    sources: z44.array(PluginSource).max(16).default([]),
    pages: z44.array(PluginPage).max(4).default([]),
    skills: z44.array(PluginSkill).max(MAX_CONTRIBUTIONS).refine((skills) => distinct(skills.map((skill) => skill.path))).optional(),
    chatCommands: z44.array(PluginChatCommand).max(MAX_CONTRIBUTIONS).refine((commands) => distinct(commands.map((command) => command.name))).optional(),
    mcpServers: z44.array(PluginMcpServer).max(MAX_CONTRIBUTIONS).refine((servers) => distinct(servers.map((server) => server.name))).optional(),
    pets: z44.array(PluginPet).max(MAX_CONTRIBUTIONS).refine((pets) => distinct(pets.map((pet) => pet.path))).optional(),
    markdownThemes: z44.array(PluginStyleFile).max(MAX_PLUGIN_STYLE_FILES).refine((files) => distinct(files.map((file) => file.path))).optional(),
    palettes: z44.array(PluginStyleFile).max(MAX_PLUGIN_STYLE_FILES).refine((files) => distinct(files.map((file) => file.path))).optional(),
    // Declarations whose code runs in the backend when they fire (docs/PLUGIN-SYSTEM-PLAN.md, 运行模型).
    settings: z44.array(PluginSettingField).max(32).refine((fields) => distinct(fields.map((field) => field.key))).optional(),
    events: z44.array(PluginEventName).max(PLUGIN_EVENTS.length).refine(distinct).optional(),
    schedules: z44.array(PluginSchedule).max(8).refine((schedules) => distinct(schedules.map((schedule) => schedule.id))).optional(),
    commands: z44.array(PluginCommand).max(MAX_CONTRIBUTIONS).refine((commands) => distinct(commands.map((command) => command.id))).optional(),
    menus: PluginMenus.optional(),
    // Panels and overview cards (plugin-views.ts); their ids share the pages' namespace.
    views: z44.array(PluginViewDeclaration).max(MAX_PLUGIN_VIEWS).refine((views) => distinct(views.map((view) => view.id))).optional(),
    // Frames for files Antumi cannot show itself (plugin-file-viewers.ts); no backend is involved.
    fileViewers: z44.array(PluginFileViewer).max(MAX_PLUGIN_FILE_VIEWERS).refine((viewers) => distinct(viewers.map((viewer) => viewer.id))).optional(),
    // Sources of `@` references in the composer, and context added to what the user sends (plugin-mentions.ts, plugin-prompt-context.ts).
    mentions: z44.array(PluginMentionSource).max(MAX_PLUGIN_MENTION_SOURCES).refine((sources) => distinct(sources.map((source) => source.id))).optional(),
    promptContext: PluginPromptContextDeclaration.optional(),
    // The external memory store (plugin-memory.ts).
    memory: PluginMemoryDeclaration.optional(),
    // Asked before an agent acts, to refuse it or note something to the user (plugin-before-tool.ts).
    beforeTool: PluginBeforeToolDeclaration.optional(),
    // Plan windows and balances it reads (plugin-quotas.ts).
    quotas: z44.array(PluginQuotaDeclaration).max(MAX_PLUGIN_QUOTAS).refine((quotas) => distinct(quotas.map((quota) => quota.id))).optional(),
    // Daily check-ins, each for one of those quotas (plugin-checkins.ts).
    checkins: z44.array(PluginCheckinDeclaration).max(MAX_PLUGIN_CHECKINS).refine((checkins) => distinct(checkins.map((checkin) => checkin.id)) && distinct(checkins.map((checkin) => checkin.target.quota)), { message: "Check-ins have ids and target quotas of their own" }).optional(),
    // Tools for the user's agents (plugin-tools.ts), taken in among the MCP servers.
    tools: z44.array(PluginTool).max(MAX_PLUGIN_TOOLS).refine((tools) => distinct(tools.map((tool) => tool.name))).optional()
  }),
  // Absent in a package of data alone, which runs no code.
  entry: z44.object({ runtime: z44.literal("node"), main: z44.string().min(1).max(240) }).optional(),
  access: PluginAccess.optional(),
  browserSites: z44.array(PluginBrowserSite).max(8).refine((sites) => new Set(sites.map((site) => site.id)).size === sites.length).optional(),
  env: PluginEnvNames.default([])
}).superRefine((manifest, context) => {
  const { sources, pages, settings = [], events = [], schedules = [], commands = [], menus = {}, views = [], fileViewers = [], mentions = [], promptContext, memory, beforeTool, quotas = [], checkins = [], tools = [], mcpServers = [] } = manifest.contributes;
  const coded = sources.length + pages.length + events.length + schedules.length + commands.length + views.length + mentions.length + quotas.length + (promptContext ? 1 : 0) + (memory ? 1 : 0) + (beforeTool ? 1 : 0);
  if (coded + fileViewers.length + pluginContributions(manifest).length === 0) context.addIssue({ code: "custom", path: ["contributes"], message: "A plugin must contribute something" });
  if (coded + settings.length + tools.length > 0 && !manifest.entry) context.addIssue({ code: "custom", path: ["entry"], message: needsEntry });
  for (const checkin of checkins) {
    if (!quotas.some((quota) => quota.id === checkin.target.quota)) context.addIssue({ code: "custom", path: ["contributes", "checkins"], message: `Check-in ${checkin.id} is for undeclared quota ${checkin.target.quota}` });
  }
  const floor = unmetEngineFloor(manifest.contributes, manifest.engines.antumi);
  if (floor) context.addIssue({ code: "custom", path: ["engines", "antumi"], message: `A plugin with ${floor.name} needs engines.antumi to start with >=${floor.since} or later` });
  if (tools.length > 0) {
    const record = pluginToolsRecordName(manifest.id);
    if (mcpServers.some((server) => server.name === record)) context.addIssue({ code: "custom", path: ["contributes", "mcpServers"], message: `MCP server ${record} has the name the plugin's tools are listed under` });
    if (mcpServers.length === MAX_CONTRIBUTIONS) context.addIssue({ code: "custom", path: ["contributes", "mcpServers"], message: `A plugin with tools has at most ${MAX_CONTRIBUTIONS - 1} MCP servers` });
  }
  for (const scope of promptContext ? PROMPT_CONTEXT_SCOPES : []) {
    if (!manifest.access?.antumi.some((grant) => grant.scope === scope)) context.addIssue({ code: "custom", path: ["contributes", "promptContext"], message: `promptContext needs ${scope} in access.antumi` });
  }
  for (const scope of memory ? MEMORY_SCOPES : []) {
    if (!manifest.access?.antumi.some((grant) => grant.scope === scope)) context.addIssue({ code: "custom", path: ["contributes", "memory"], message: `memory needs ${scope} in access.antumi` });
  }
  for (const scope of beforeTool ? BEFORE_TOOL_SCOPES : []) {
    if (!manifest.access?.antumi.some((grant) => grant.scope === scope)) context.addIssue({ code: "custom", path: ["contributes", "beforeTool"], message: `beforeTool needs ${scope} in access.antumi` });
  }
  if (commands.some((command) => command.draft) && !manifest.access?.antumi.some((grant) => grant.scope === "composer:draft")) context.addIssue({ code: "custom", path: ["contributes", "commands"], message: "A command with draft needs composer:draft in access.antumi" });
  const unless = unlessProblem(settings);
  if (unless) context.addIssue({ code: "custom", path: ["contributes", "settings"], message: unless });
  if (pages.filter((page) => page.placement === "settings").length > 1) context.addIssue({ code: "custom", path: ["contributes", "pages"], message: "At most one page may be the settings page" });
  for (const view of views) if (pages.some((page) => page.id === view.id)) context.addIssue({ code: "custom", path: ["contributes", "views"], message: `View ${view.id} has the id of a page` });
  for (const viewer of fileViewers) if ([...pages, ...views].some((each) => each.id === viewer.id)) context.addIssue({ code: "custom", path: ["contributes", "fileViewers"], message: `File viewer ${viewer.id} has the id of a page or view` });
  for (const event of events) {
    const scope = PLUGIN_EVENT_SCOPES[event];
    if (scope && !manifest.access?.antumi.some((grant) => grant.scope === scope)) context.addIssue({ code: "custom", path: ["contributes", "events"], message: `${event} needs ${scope} in access.antumi` });
  }
  for (const command of manifest.contributes.chatCommands ?? []) {
    if ("run" in command && !commands.some((each) => each.id === command.run)) context.addIssue({ code: "custom", path: ["contributes", "chatCommands"], message: `Slash command ${command.name} runs undeclared command ${command.run}` });
  }
  for (const place of PLUGIN_MENU_PLACES) {
    for (const id of menus[place] ?? []) if (!commands.some((command) => command.id === id)) context.addIssue({ code: "custom", path: ["contributes", "menus", place], message: `Menu names undeclared command ${id}` });
  }
});
var PluginContribution = z44.object({ kind: PluginContributionKind, name: z44.string().min(1).max(240) });
var readableContributions = z44.array(z44.unknown()).transform((items) => items.flatMap((item) => {
  const parsed = PluginContribution.safeParse(item);
  return parsed.success ? [parsed.data] : [];
}));
function pluginContributions(manifest) {
  const { skills = [], chatCommands = [], mcpServers = [], pets = [], markdownThemes = [], palettes = [], tools = [] } = manifest.contributes;
  return [
    ...skills.map((skill) => ({ kind: "skill", name: skill.path })),
    ...chatCommands.map((command) => ({ kind: "chatCommand", name: command.name })),
    ...mcpServers.map((server) => ({ kind: "mcpServer", name: server.name })),
    ...pets.map((pet) => ({ kind: "pet", name: pet.path })),
    ...markdownThemes.map((file) => ({ kind: "markdownTheme", name: file.path })),
    ...palettes.map((file) => ({ kind: "palette", name: file.path })),
    ...tools.map((tool) => ({ kind: "tool", name: tool.name }))
  ];
}
var PluginSkipped = PluginContribution.extend({ reason: z44.string().max(500) });
var ReleaseTagPrefix = z44.string().min(1).max(80).regex(/^[A-Za-z0-9][A-Za-z0-9._/-]*$/);
var PluginInstallSource = z44.discriminatedUnion("kind", [
  z44.object({ kind: z44.literal("local"), path: z44.string().min(1).max(4096) }),
  z44.object({ kind: z44.literal("github"), repository: z44.string().regex(/^[A-Za-z0-9_-]+\/[A-Za-z0-9_.-]+$/), tag: z44.string().min(1).max(128).optional(), tagPrefix: ReleaseTagPrefix.optional(), asset: z44.string().min(1).max(200).optional() })
]);
var PluginUpdate = z44.object({
  availability: z44.enum(["available", "current", "manual", "error"]),
  latestVersion: PluginVersion.nullable(),
  checkedAt: z44.number(),
  error: z44.string().nullable(),
  // What the available version asks for beyond the installed one (code, MCP servers and environment variables included);
  // updating to it needs the user's approval of it.
  accessAdded: readableAccessAdded.optional()
});
var PluginToolLabel = PluginTool.pick({ name: true, title: true, description: true, translations: true, readOnly: true });
var PluginQuotaLabel = PluginQuotaDeclaration.extend({ icon: PluginIcon.optional().catch(void 0) });
var PluginCheckinLabel = z44.object({ id: PluginCheckinId, target: z44.object({ quota: PluginQuotaId }) });
var PluginInfo = z44.object({
  // enabled: whether it is on now. ownEnabled: its own switch, said only while every plugin is turned
  // off (PluginsState.allOff), when enabled is false for all of them.
  id: PluginId,
  version: PluginVersion,
  enabled: z44.boolean(),
  ownEnabled: z44.boolean().optional(),
  sources: z44.array(PluginSource),
  pages: z44.array(PluginPage).default([]),
  versions: z44.array(PluginVersion),
  origin: z44.union([PluginInstallSource, z44.object({ kind: z44.literal("bundled") })]),
  problem: z44.string().nullable(),
  manifestRecovery: z44.enum(["verify", "reinstall"]).optional(),
  update: PluginUpdate.optional(),
  name: PluginManifest.shape.name,
  description: PluginManifest.shape.description,
  translations: PluginManifest.shape.translations,
  // A bad one from a newer core costs the icon, never the plugin's row.
  icon: PluginDisplayIcon.optional().catch(void 0),
  access: readableAccess.optional(),
  // Whether the package holds code (pluginHasCode): a backend, or an MCP script an agent runs. A
  // package of data alone has none, and Antumi starts no process for it.
  code: z44.boolean().optional(),
  contributions: readableContributions.optional(),
  skipped: z44.array(z44.unknown()).transform((items) => items.flatMap((item) => {
    const parsed = PluginSkipped.safeParse(item);
    return parsed.success ? [parsed.data] : [];
  })).optional(),
  // The running version was installed from the market's index, its ZIP matching the scanned one
  // (feature plugin-market); absent when it came from anywhere else.
  scanned: z44.object({ version: PluginVersion, at: z44.string().max(10) }).optional(),
  // The market's index flags the running version. Only a warning: core never disables it.
  flagged: z44.object({ reason: z44.string().max(400), reasonEn: z44.string().max(400) }).optional(),
  // Loaded in place from origin's directory by its author (feature plugin-dev): never scanned, no
  // versions or updates, and it reloads when the directory changes.
  dev: z44.literal(true).optional(),
  // What the manifest declares to run in its backend, each absent when it declares none.
  settings: z44.array(PluginSettingField).optional(),
  events: z44.array(PluginEventName).optional(),
  schedules: z44.array(PluginSchedule).optional(),
  // An icon this version cannot read costs the icon, not the listing.
  commands: z44.array(PluginCommand.extend({ icon: PluginIcon.optional().catch(void 0) })).optional(),
  menus: PluginMenus.optional(),
  // Its panels and overview cards (feature plugin-views), absent when it declares none. A client
  // leaves out one it cannot read (a slot a newer core adds) rather than the whole listing.
  views: z44.array(z44.unknown()).transform((views) => views.flatMap((view) => {
    const parsed = PluginViewDeclaration.safeParse(view);
    return parsed.success ? [parsed.data] : [];
  })).optional(),
  // Its file viewers (feature plugin-file-viewers), absent when it declares none.
  fileViewers: readableFileViewers.optional(),
  // A required setting is not filled in (feature plugin-settings): its calls would fail until it is.
  settingsMissing: z44.literal(true).optional(),
  // Whether core keeps data for it (feature plugin-host), so uninstalling can ask about deleteData.
  hasData: z44.boolean().optional(),
  // Its event and schedule calls failed too many times in a row (feature plugin-events), so core
  // stopped delivering them: error is the last failure. plugins.resumeEvents starts them again.
  eventsPaused: z44.object({ error: z44.string().max(500), at: z44.number() }).optional(),
  // Its `@` sources (feature plugin-mentions); one a client cannot read is left out, not the listing.
  mentions: z44.array(z44.unknown()).transform((sources) => sources.flatMap((source) => {
    const parsed = PluginMentionSource.safeParse(source);
    return parsed.success ? [parsed.data] : [];
  })).optional(),
  // What messages it adds context to (feature plugin-prompt-context), for the interface to say so.
  // Read loosely: a newer core may accept a pattern this version's checker would not.
  promptContext: z44.object({
    label: PluginPromptContextDeclaration.shape.label,
    translations: PluginPromptContextDeclaration.shape.translations,
    match: z44.object({ keywords: z44.array(z44.string()).optional(), pattern: z44.string().optional() })
  }).optional().catch(void 0),
  // The tools it gives agents (feature plugin-tools), for settings to name in the user's language.
  tools: z44.array(z44.unknown()).transform((tools) => tools.flatMap((tool) => {
    const parsed = PluginToolLabel.safeParse(tool);
    return parsed.success ? [parsed.data] : [];
  })).optional(),
  // Its prompt context failed too many times in a row, so core stopped asking it, as eventsPaused
  // says of events; plugins.resumePromptContext asks it again.
  promptContextPaused: z44.object({ error: z44.string().max(500), at: z44.number() }).optional(),
  // That it is an external memory store (feature plugin-memory), read as loosely as promptContext;
  // that it failed too often, until plugins.resumeMemory; and, while it is off,
  // the memory store that is on, which turning this one on turns off.
  memory: PluginMemoryDeclaration.optional().catch(void 0),
  memoryPaused: z44.object({ error: z44.string().max(500), at: z44.number() }).optional(),
  memoryTurnsOff: PluginId.optional(),
  // What it is asked about before an agent acts (feature plugin-before-tool), read as loosely as
  // promptContext; and that it failed too often, until plugins.resumeBeforeTool.
  beforeTool: z44.object({
    label: PluginBeforeToolDeclaration.shape.label,
    translations: PluginBeforeToolDeclaration.shape.translations,
    match: z44.object({ kinds: z44.array(BeforeToolKind), keywords: z44.array(z44.string()).optional(), pattern: z44.string().optional() })
  }).optional().catch(void 0),
  beforeToolPaused: z44.object({ error: z44.string().max(500), at: z44.number() }).optional(),
  // The quotas it reads (feature plugin-quotas), read as leniently as views.
  quotas: z44.array(z44.unknown()).transform((quotas) => quotas.flatMap((quota) => {
    const parsed = PluginQuotaLabel.safeParse(quota);
    return parsed.success ? [parsed.data] : [];
  })).optional(),
  // The check-ins it offers (feature plugin-checkins): which quota each is for.
  checkins: z44.array(z44.unknown()).transform((checkins) => checkins.flatMap((checkin) => {
    const parsed = PluginCheckinLabel.safeParse(checkin);
    return parsed.success ? [parsed.data] : [];
  })).optional()
});
var PluginSwitched = PluginInfo.extend({ turnedOff: PluginId.optional() });
var PluginInspection = z44.object({
  id: PluginId,
  version: PluginVersion,
  name: PluginManifest.shape.name,
  description: PluginManifest.shape.description,
  translations: PluginManifest.shape.translations,
  // A bad one from a newer core costs the icon, never the plugin's row.
  icon: PluginDisplayIcon.optional().catch(void 0),
  access: PluginAccess.optional(),
  code: z44.boolean(),
  sources: z44.array(PluginSource),
  pages: z44.array(PluginPage),
  contributions: readableContributions,
  fileViewers: readableFileViewers.optional(),
  // The package's hash, from a ZIP (a folder has none), for the install to name in its approval.
  sha256: z44.string().regex(/^[0-9a-f]{64}$/).optional(),
  // What it adds over the version of the same plugin installed now, when one is.
  added: PluginAccessAdded.optional(),
  // The MCP servers it brings, as added has them, where it is not installed yet.
  mcpServers: PluginAccessAdded.shape.mcpServers,
  // The environment variables its backend is given, installed or not: a version that adds nothing is
  // reviewed whole. Empty for none, so that an install can be held to that too.
  env: PluginEnvNames.optional()
});
var PluginApproval = z44.object({
  id: PluginId,
  version: PluginVersion,
  sha256: z44.string().regex(/^[0-9a-f]{64}$/).optional(),
  access: PluginAccess.nullable().optional(),
  code: z44.boolean().optional(),
  env: PluginEnvNames.optional(),
  added: PluginAccessAdded.optional()
});
var PluginWidenedRefusal = z44.object({ version: PluginVersion, added: PluginAccessAdded });
var PluginKeptDataChoice = z44.enum(["use", "delete"]);
var PluginKeptDataRefusal = z44.object({ from: PluginInfo.shape.origin.nullable() });
var RecommendedPlugin = z44.object({
  id: PluginId,
  name: z44.string().min(1).max(64),
  repository: PluginInstallSource.options[1].shape.repository,
  tagPrefix: ReleaseTagPrefix.optional(),
  asset: PluginInstallSource.options[1].shape.asset,
  previousRepositories: z44.array(PluginInstallSource.options[1].shape.repository).optional(),
  description: z44.string().max(500),
  descriptionEn: z44.string().max(500)
});
var MAX_SOURCE_IMAGE_BYTES = 50 * 1024 * 1024;
var SourceImage = z44.object({
  name: z44.string().max(4096),
  base64: z44.string().max(Math.ceil(MAX_ATTACHMENT_BYTES / 3) * 4).refine((value) => value.length % 4 === 0 && /^[A-Za-z0-9+/]*={0,2}$/.test(value) && imageSize(value) <= MAX_ATTACHMENT_BYTES)
});
var SourceImages = z44.array(SourceImage).max(MAX_TASK_IMAGES).refine((images) => images.reduce((size, image) => size + imageSize(image.base64), 0) <= MAX_SOURCE_IMAGE_BYTES);
var PluginCredential = z44.object({ kind: z44.string().max(32), payload: z44.record(z44.string(), z44.string()) });
var Settings = z44.record(z44.string(), z44.string());
var PluginPageMethod = z44.string().min(1).max(64);
var PLUGIN_ANSWERED_METHODS = ["event", "schedule", "command", "view", "mention", "context", "memoryRecall", "memoryRemember", "tool", "beforeTool", "quota", "checkinInspect", "checkinClaim"];
var pluginMethods = {
  // features (core to plugin): what core offers, such as browser-sessions and host-api; (plugin to
  // core): the methods of PLUGIN_ANSWERED_METHODS it answers.
  handshake: { params: z44.object({
    protocolVersion: z44.number().int(),
    features: z44.array(z44.string()).optional(),
    // With host-api: the host methods this core has. Absent from a core before it, which has
    // PLUGIN_HOST_UNSAID_METHODS; an older SDK ignores it.
    hostMethods: z44.array(z44.string().max(64)).max(256).optional()
  }), result: z44.object({
    protocolVersion: z44.literal(PLUGIN_PROTOCOL_VERSION),
    id: PluginId,
    version: PluginVersion,
    sources: z44.array(SourceId),
    pages: z44.array(PluginPageId).default([]),
    features: z44.array(z44.string().max(64)).max(32).optional(),
    // The manifest's events its backend handles, said by an SDK newer than 0.10.0; core then
    // starts no process for the rest, which only its pages hear. Absent: every event it lists.
    events: z44.array(z44.string().max(64)).max(64).optional()
  }) },
  normalizeSettings: { params: z44.object({ source: SourceId, settings: Settings }), result: Settings },
  normalizeKey: { params: z44.object({ source: SourceId, key: z44.string() }), result: z44.string() },
  envCredential: { params: z44.object({ source: SourceId }), result: PluginCredential.nullable() },
  login: { params: z44.object({ source: SourceId, settings: Settings }), result: z44.object({ credential: PluginCredential, account: z44.string().max(200) }) },
  list: { params: z44.object({ source: SourceId, settings: Settings, credential: PluginCredential }), result: z44.array(SourceIssue).max(200) },
  // images false: the issue's text alone, its images fetched by a later call; a plugin that leaves
  // them out says how many in imagesDeferred. Older plugins ignore it and send the images anyway.
  comments: { params: SourceCommentOptions.extend({ source: SourceId, settings: Settings, credential: PluginCredential, key: z44.string() }), result: SourceCommentPage },
  // One image a comment names (SourceComment.images), asked for only when the comment goes to an agent.
  image: { params: z44.object({ source: SourceId, settings: Settings, credential: PluginCredential, key: z44.string(), id: z44.string().min(1).max(500) }), result: SourceImage },
  // A page calling its own plugin's backend. Both ends are the plugin's, so method, params and
  // result pass through core unread.
  // Writing back (writeback: 1): the statuses the issue can move to now, a move to one of them by
  // its id, and a comment. writeId is unique per write, for a tracker that can dedupe by it.
  transitions: { params: z44.object({ source: SourceId, settings: Settings, credential: PluginCredential, key: z44.string() }), result: SourceTransitions },
  transition: { params: z44.object({ source: SourceId, settings: Settings, credential: PluginCredential, key: z44.string(), id: z44.string().min(1).max(500), values: SourceTransitionValues.optional() }), result: SourceStatusResult },
  // mentions: whom to notify, sent only to a source declaring commentMentions.
  comment: { params: z44.object({ source: SourceId, settings: Settings, credential: PluginCredential, key: z44.string(), markdown: z44.string().min(1).max(MAX_WRITEBACK_COMMENT), writeId: z44.string().uuid(), mentions: z44.array(SourceUser).max(20).optional() }), result: SourceCommentResult },
  // context: absent from a core before it; an older SDK ignores it.
  page: { params: z44.object({ page: PluginPageId, method: PluginPageMethod, params: z44.unknown(), context: PluginCallContext.optional() }), result: z44.object({ result: z44.unknown() }) },
  event: { params: z44.object({ events: z44.array(PluginEvent).min(1).max(MAX_PLUGIN_EVENT_BATCH), context: PluginCallContext }), result: z44.object({}) },
  schedule: { params: z44.object({ id: PluginScheduleId, context: PluginCallContext }), result: z44.object({}) },
  // args: what the place it was run from says (a menu's task or conversation, say).
  command: { params: z44.object({ id: PluginCommandId, args: z44.record(z44.string(), z44.json()).optional(), context: PluginCallContext }), result: PluginCommandResult },
  // A declarative view's content now; target: the task or conversation a panel follows.
  view: { params: z44.object({ id: PluginViewId, target: PluginViewTarget.optional(), context: PluginCallContext }), result: PluginView },
  // An `@` source searched as the user types, or the item they picked; the answer is the action's.
  mention: { params: z44.intersection(PluginMentionRequest, z44.object({ context: PluginCallContext })), result: PluginMentionAnswer },
  // A matching message the user is sending, for context to add to it.
  context: { params: z44.object({ conversationId: z44.string().min(1).max(200), text: z44.string().max(PROMPT_CONTEXT_MESSAGE_LIMIT), context: PluginCallContext }), result: PluginPromptContextAnswer },
  // The memory store asked about a message the user is sending, and handed one they sent.
  memoryRecall: { params: PluginMemoryMessage.extend({ context: PluginCallContext }), result: PluginMemoryAnswer },
  memoryRemember: { params: PluginMemoryMessage.extend({ context: PluginCallContext }), result: z44.object({}) },
  // Something an agent is about to do that matches. No answer approves it.
  beforeTool: { params: PluginToolCall.extend({ context: PluginCallContext }), result: PluginBeforeToolAnswer },
  // One of the plugin's quotas, read now.
  quota: { params: z44.object({ id: PluginQuotaId, context: PluginCallContext }), result: PluginQuotaReading },
  // One of its check-ins: where it stands today, and claiming it. Core sends checkinClaim once per
  // attempt and never again for the same day.
  checkinInspect: { params: z44.object({ id: PluginCheckinId, context: PluginCallContext }), result: PluginCheckinInspection },
  checkinClaim: { params: PluginCheckinClaim.extend({ id: PluginCheckinId, context: PluginCallContext }), result: PluginCheckinReceipt },
  // A tool an agent called. conversationId: the one it works in, only for a plugin that may read it.
  tool: { params: z44.object({ name: PluginToolName, args: PluginToolArgs, conversationId: z44.string().min(1).max(200).optional(), context: PluginCallContext }), result: PluginToolResult },
  fetch: {
    params: z44.object({ source: SourceId, settings: Settings, credential: PluginCredential, key: z44.string(), images: z44.boolean().optional() }),
    result: SourceIssue.extend({ markdown: z44.string().max(5e4), images: SourceImages.optional(), imagesDeferred: z44.number().int().nonnegative().max(1e3).optional(), commentState: SourceCommentState.optional() })
  }
};
var pluginSchemas = pluginMethods;
var PluginCall = z44.object({
  type: z44.literal("call"),
  id: z44.string(),
  method: z44.enum(["handshake", "normalizeSettings", "normalizeKey", "envCredential", "login", "list", "fetch", "comments", "image", "transitions", "transition", "comment", "page", "event", "schedule", "command", "view", "mention", "context", "memoryRecall", "memoryRemember", "tool", "beforeTool", "quota", "checkinInspect", "checkinClaim"]),
  params: z44.unknown()
});
var PluginAnswer = z44.object({ type: z44.literal("answer"), id: z44.string(), value: z44.string() });
var PluginBrowserAnswer = z44.object({ type: z44.literal("browserResult"), id: z44.string(), result: PluginBrowserResult.optional(), error: z44.string().max(2e3).optional() });
var PluginMessage = z44.discriminatedUnion("type", [
  z44.object({ type: z44.literal("browser"), id: z44.string().max(100), request: PluginBrowserRequest }),
  PluginHostRequest,
  z44.object({ type: z44.literal("result"), id: z44.string(), result: z44.unknown() }),
  z44.object({ type: z44.literal("error"), id: z44.string(), error: SourceProblem }),
  z44.object({ type: z44.literal("prompt"), id: z44.string(), prompt: LoginPrompt }),
  z44.object({ type: z44.literal("notify"), notice: LoginNotice })
]);
var MAX_PLUGIN_PAGE_BYTES = 8 * 1024 * 1024;
var PluginPageFiles = z44.object({
  version: PluginVersion,
  entry: z44.string().min(1).max(240),
  // A file viewer's: served under the policy that lets it reach nothing (plugin-page-files.ts).
  viewer: z44.literal(true).optional(),
  files: z44.array(z44.object({ path: z44.string().min(1).max(240), base64: z44.string().max(Math.ceil(MAX_PLUGIN_PAGE_BYTES / 3) * 4) })).max(256)
});

// src/source-error.ts
var SourceError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
    this.name = "SourceError";
  }
};
function sourceProblem(error) {
  if (error instanceof SourceError) return { code: error.code, message: error.message };
  return { code: "request-failed", message: "\u63D2\u4EF6\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u63D2\u4EF6\u914D\u7F6E\u6216\u91CD\u8BD5" };
}

// src/plugin-host-client.ts
var PluginHostError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
    this.name = "PluginHostError";
  }
};
function hostChannel(options) {
  const pending = /* @__PURE__ */ new Map();
  const queued = [];
  let sent = 0;
  let counter = 0;
  let closed = false;
  const ended = () => new PluginHostError("failed", "\u63D2\u4EF6\u8C03\u7528\u5DF2\u7ED3\u675F\u3001\u53D6\u6D88\u6216\u8D85\u65F6");
  const start = (method, params) => {
    if (!options.supported) return Promise.reject(new PluginHostError("unsupported", "\u5F53\u524D Antumi \u4E0D\u652F\u6301\u63D2\u4EF6\u8C03\u7528\u5BBF\u4E3B\u63A5\u53E3\uFF0C\u8BF7\u5347\u7EA7 Antumi"));
    if (closed || options.signal.aborted) return Promise.reject(ended());
    if (sent >= MAX_PLUGIN_HOST_PER_CALL) return Promise.reject(new PluginHostError("rate-limited", `\u4E00\u6B21\u8C03\u7528\u6700\u591A ${MAX_PLUGIN_HOST_PER_CALL} \u4E2A\u5BBF\u4E3B\u8C03\u7528`));
    let value = params;
    if (isPluginHostMethod(method)) {
      const parsed = pluginHostSchemas[method].params.safeParse(params);
      if (!parsed.success) return Promise.reject(new PluginHostError("invalid-params", parsed.error.issues.map((issue) => `${issue.path.join(".") || "params"}: ${issue.message}`).join("; ")));
      value = parsed.data;
    }
    sent += 1;
    return new Promise((resolve, reject) => {
      const go = () => {
        if (closed || options.signal.aborted) {
          reject(ended());
          return;
        }
        const id = `host-${++counter}`;
        pending.set(id, { method, resolve, reject });
        options.send({ type: "host", id, method, params: value });
      };
      if (pending.size < MAX_PLUGIN_HOST_IN_FLIGHT) go();
      else queued.push(go);
    });
  };
  options.signal.addEventListener("abort", () => close(), { once: true });
  const next = () => {
    if (pending.size < MAX_PLUGIN_HOST_IN_FLIGHT) queued.shift()?.();
  };
  function call(method, params) {
    return start(method, params);
  }
  const methods = new Set(options.supported ? options.methods ?? PLUGIN_HOST_UNSAID_METHODS : []);
  const client = {
    call,
    has: (method) => methods.has(method),
    storage: {
      get: async (key) => (await call("storage.get", { key })).value,
      set: async (key, value) => {
        await call("storage.set", { key, value });
      },
      delete: async (key) => (await call("storage.delete", { key })).deleted,
      keys: async (prefix) => (await call("storage.keys", prefix === void 0 ? {} : { prefix })).keys
    }
  };
  return {
    client,
    busy: () => pending.size + queued.length > 0,
    // false: core answered a call it was never asked, which breaks the protocol.
    answer(message) {
      const waiting = pending.get(message.id);
      if (!waiting) return false;
      pending.delete(message.id);
      if (message.error) waiting.reject(new PluginHostError(message.error.code, message.error.message));
      else {
        const result = isPluginHostMethod(waiting.method) ? pluginHostSchemas[waiting.method].result.safeParse(message.result) : { success: true, data: message.result };
        if (result.success) waiting.resolve(result.data);
        else waiting.reject(new PluginHostError("failed", "\u65E0\u6548\u7684\u5BBF\u4E3B\u54CD\u5E94"));
      }
      next();
      return true;
    },
    close
  };
  function close() {
    closed = true;
    for (const waiting of pending.values()) waiting.reject(ended());
    pending.clear();
    for (const go of queued.splice(0)) go();
  }
}

// src/plugin-runtime.ts
import { createInterface } from "node:readline";
var own = (handlers, name) => Object.hasOwn(handlers, name) ? handlers[name] : void 0;
var matches = (handlers, declared) => new Set(declared).size === declared.length && Object.keys(handlers).length === declared.length && declared.every((name) => typeof own(handlers, name) === "function");
var issuesOf = (error, whole) => error.issues.slice(0, 3).map((issue) => `${issue.path.join(".") || whole}: ${issue.message}`).join("; ");
var within = (handlers, declared) => Object.keys(handlers).every((name) => declared.includes(name) && typeof own(handlers, name) === "function");
function runPlugin(options) {
  const input = options.input ?? process.stdin;
  const output = options.output ?? process.stdout;
  let closed = false;
  let bytes = 0;
  const close = () => {
    if (closed) return;
    closed = true;
    runtime.close();
    input.off("data", count);
    input.off("error", close);
    output.off("error", close);
    lines.close();
    input.pause();
  };
  const fail = () => {
    if (input === process.stdin) process.exitCode = 1;
    close();
  };
  const count = (chunk) => {
    bytes += Buffer.byteLength(chunk);
    if (bytes > 8 * 1024 * 1024) fail();
  };
  const runtime = pluginRuntime(options, { send: (message) => {
    output.write(`${JSON.stringify(message)}
`);
  }, broken: fail });
  const lines = createInterface({ input, crlfDelay: Infinity });
  input.on("data", count);
  input.on("error", close);
  output.on("error", close);
  lines.on("close", close);
  lines.on("line", (line) => {
    if (closed) return;
    let raw;
    try {
      raw = JSON.parse(line);
    } catch {
      fail();
      return;
    }
    void runtime.receive(raw);
  });
  return { close };
}
function pluginRuntime(options, connection) {
  const manifest = PluginManifest.parse(options.manifest);
  const registered = options.sources ?? [];
  const pages = options.pages ?? {};
  const expectedPages = manifest.contributes.pages.map((page) => page.id);
  if (new Set(expectedPages).size !== expectedPages.length || Object.keys(pages).length !== expectedPages.length || expectedPages.some((id) => !Object.hasOwn(pages, id))) throw new Error("Plugin pages must match the manifest exactly");
  const events = options.events ?? {};
  const schedules = options.schedules ?? {};
  const commands = options.commands ?? {};
  if (!within(events, manifest.contributes.events ?? [])) throw new Error("Plugin events must be ones the manifest declares");
  const handledEvents = Object.keys(events);
  if (!matches(schedules, (manifest.contributes.schedules ?? []).map((schedule) => schedule.id))) throw new Error("Plugin schedules must match the manifest exactly");
  if (!matches(commands, (manifest.contributes.commands ?? []).map((command) => command.id))) throw new Error("Plugin commands must match the manifest exactly");
  const tools = options.tools ?? {};
  if (!matches(tools, (manifest.contributes.tools ?? []).map((tool) => tool.name))) throw new Error("Plugin tools must match the manifest exactly");
  const quotas = options.quotas ?? {};
  if (!matches(quotas, (manifest.contributes.quotas ?? []).map((quota) => quota.id))) throw new Error("Plugin quotas must match the manifest exactly");
  const checkins = options.checkins ?? {};
  const declaredCheckins = (manifest.contributes.checkins ?? []).map((checkin) => checkin.id);
  if (Object.keys(checkins).length !== declaredCheckins.length || declaredCheckins.some((id) => {
    const checkin = own(checkins, id);
    return typeof checkin !== "object" || checkin === null || typeof checkin.inspect !== "function" || typeof checkin.claim !== "function";
  })) throw new Error("Plugin check-ins must match the manifest exactly: inspect and claim for each");
  const views = options.views ?? {};
  const declaredViews = manifest.contributes.views ?? [];
  if (Object.keys(views).length !== declaredViews.length || declaredViews.some((view) => {
    const handler = own(views, view.id);
    return view.render === "declarative" ? typeof handler !== "function" : typeof handler !== "object" || handler === null || Object.values(handler).some((method) => typeof method !== "function");
  })) throw new Error("Plugin views must match the manifest exactly: a function for a declarative view, an object of methods for a frame view");
  const mentions = options.mentions ?? {};
  const declaredMentions = (manifest.contributes.mentions ?? []).map((source) => source.id);
  if (Object.keys(mentions).length !== declaredMentions.length || declaredMentions.some((id) => {
    const source = own(mentions, id);
    return typeof source !== "object" || source === null || typeof source.search !== "function" || typeof source.resolve !== "function";
  })) throw new Error("Plugin mentions must match the manifest exactly: search and resolve for each source");
  const promptContext = options.promptContext;
  if (typeof promptContext === "function" !== (manifest.contributes.promptContext !== void 0)) throw new Error("A promptContext handler goes with contributes.promptContext, and only with it");
  const memory = options.memory;
  const declaredMemory = manifest.contributes.memory;
  if (typeof memory?.recall === "function" !== (declaredMemory !== void 0)) throw new Error("A memory.recall handler goes with contributes.memory, and only with it");
  if (typeof memory?.remember === "function" !== (declaredMemory?.remember === true)) throw new Error("A memory.remember handler goes with remember: true in contributes.memory, and only with it");
  const beforeTool = options.beforeTool;
  if (typeof beforeTool === "function" !== (manifest.contributes.beforeTool !== void 0)) throw new Error("A beforeTool handler goes with contributes.beforeTool, and only with it");
  const framed = (id) => {
    const handlers = declaredViews.some((view) => view.id === id && view.render === "frame") ? own(views, id) : void 0;
    return typeof handlers === "object" ? handlers : void 0;
  };
  const sources = new Map(registered.map((source) => [source.id, source]));
  const expected = manifest.contributes.sources.map((source) => source.id);
  if (sources.size !== registered.length || new Set(expected).size !== expected.length || sources.size !== expected.length || expected.some((id) => !sources.has(id))) {
    throw new Error("Plugin sources must match the manifest exactly");
  }
  if (manifest.contributes.sources.some((entry) => entry.commentSync === 1 && !sources.get(entry.id)?.comments)) throw new Error("Comment sync capability requires a comments implementation");
  if (manifest.contributes.sources.some((entry) => {
    const source = sources.get(entry.id);
    return entry.writeback === 1 && !(source?.transitions && source.transition && (source.comment || entry.writebackComment === false));
  })) throw new Error("Writeback capability requires transitions, transition and comment implementations");
  if (manifest.contributes.sources.some((entry) => entry.commentMentions === 1 && (entry.writeback !== 1 || !sources.get(entry.id)?.comment))) throw new Error("Comment mentions capability requires writeback and a comment implementation");
  const env = options.env ?? process.env;
  const controller = new AbortController();
  let closed = false;
  let busy = false;
  let handshaken = false;
  let called = false;
  let counter = 0;
  let pending;
  let browserSupported = false;
  let binarySupported = false;
  let hostSupported = false;
  let saidMethods;
  let host;
  let browserPending;
  const close = () => {
    if (closed) return;
    closed = true;
    controller.abort();
    pending?.reject(new SourceError("login-cancelled", "\u767B\u5F55\u5DF2\u53D6\u6D88"));
    pending = void 0;
    browserPending?.reject(new SourceError("request-failed", "\u6D4F\u89C8\u5668\u8BF7\u6C42\u5DF2\u53D6\u6D88"));
    browserPending = void 0;
    host?.close();
  };
  const send = (message) => {
    if (!closed) connection.send(PluginMessage.parse(message));
  };
  async function dispatch(request) {
    if (request.method === "handshake") {
      const { protocolVersion, features, hostMethods } = pluginSchemas.handshake.params.parse(request.params);
      if (handshaken || protocolVersion !== PLUGIN_PROTOCOL_VERSION) throw new SourceError("request-failed", "\u4E0D\u652F\u6301\u7684\u63D2\u4EF6\u534F\u8BAE\u7248\u672C");
      handshaken = true;
      browserSupported = features?.includes("browser-sessions") ?? false;
      binarySupported = features?.includes("browser-binary") ?? false;
      hostSupported = features?.includes(PLUGIN_HOST_FEATURE) ?? false;
      saidMethods = hostMethods;
      return pluginSchemas.handshake.result.parse({ protocolVersion: PLUGIN_PROTOCOL_VERSION, id: manifest.id, version: manifest.version, sources: expected, pages: expectedPages, features: [...PLUGIN_ANSWERED_METHODS], ...manifest.contributes.events?.length ? { events: handledEvents } : {} });
    }
    if (!handshaken || called) throw new SourceError("request-failed", "\u6BCF\u4E2A\u63D2\u4EF6\u8FDB\u7A0B\u5FC5\u987B\u5148\u63E1\u624B\uFF0C\u518D\u6267\u884C\u4E00\u4E2A\u64CD\u4F5C");
    called = true;
    const method = request.method;
    const readable = async (run) => {
      try {
        return await run();
      } catch (error) {
        if (error instanceof Error && !(error instanceof SourceError)) {
          const told = new SourceError("request-failed", error.message);
          told.cause = error;
          throw told;
        }
        throw error;
      }
    };
    const fields = (signal2, context, extra) => {
      host = hostChannel({ supported: hostSupported, methods: saidMethods, signal: signal2, send });
      const base = {
        signal: signal2,
        host: host.client,
        settings: context?.settings ?? {},
        secrets: context?.secrets ?? {},
        locale: context?.language ?? context?.locale ?? "zh-CN",
        get dataDir() {
          if (!context) throw new SourceError("request-failed", "\u5F53\u524D Antumi \u4E0D\u63D0\u4F9B\u63D2\u4EF6\u6570\u636E\u76EE\u5F55\uFF0C\u8BF7\u5347\u7EA7 Antumi");
          return context.dataDir;
        }
      };
      return Object.assign(base, extra);
    };
    if (method === "view") {
      const { id, target, context } = pluginSchemas.view.params.parse(request.params);
      const handler = own(views, id);
      if (typeof handler !== "function") throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8FD9\u4E2A\u89C6\u56FE");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(18e3)]);
      const view = pluginSchemas.view.result.safeParse(await readable(() => handler(fields(signal2, context, { target }))));
      if (!view.success) throw new SourceError("request-failed", `\u89C6\u56FE\u65E0\u6548\uFF1A${issuesOf(view.error, "view")}`);
      return view.data;
    }
    if (method === "quota") {
      const { id, context } = pluginSchemas.quota.params.parse(request.params);
      const handler = own(quotas, id);
      if (typeof handler !== "function") throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8FD9\u4E2A\u989D\u5EA6");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(28e3)]);
      const reading = pluginSchemas.quota.result.safeParse(await readable(() => handler(fields(signal2, context, {}))));
      if (!reading.success) throw new SourceError("request-failed", `\u989D\u5EA6\u8BFB\u6570\u65E0\u6548\uFF1A${issuesOf(reading.error, "reading")}`);
      return reading.data;
    }
    if (method === "checkinInspect") {
      const { id, context } = pluginSchemas.checkinInspect.params.parse(request.params);
      const checkin = own(checkins, id);
      if (!checkin) throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8FD9\u4E2A\u7B7E\u5230");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(28e3)]);
      const inspection = pluginSchemas.checkinInspect.result.safeParse(await readable(() => checkin.inspect(fields(signal2, context, {}))));
      if (!inspection.success) throw new SourceError("request-failed", `\u7B7E\u5230\u72B6\u6001\u65E0\u6548\uFF1A${issuesOf(inspection.error, "inspection")}`);
      return inspection.data;
    }
    if (method === "checkinClaim") {
      const { id, context, ...claim } = pluginSchemas.checkinClaim.params.parse(request.params);
      const checkin = own(checkins, id);
      if (!checkin) throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8FD9\u4E2A\u7B7E\u5230");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(55e3)]);
      const receipt = pluginSchemas.checkinClaim.result.safeParse(await readable(() => checkin.claim(fields(signal2, context, claim))));
      if (!receipt.success) throw new SourceError("request-failed", `\u7B7E\u5230\u56DE\u6267\u65E0\u6548\uFF1A${issuesOf(receipt.error, "receipt")}`);
      return receipt.data;
    }
    if (method === "mention") {
      const asked = pluginSchemas.mention.params.parse(request.params);
      const source2 = own(mentions, asked.source);
      if (!source2) throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8FD9\u4E2A\u5F15\u7528\u6765\u6E90");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(4500)]);
      const given = fields(signal2, asked.context, { conversationId: asked.conversationId });
      if (asked.action === "search") return { items: await readable(() => source2.search(asked.query, given)) };
      return readable(() => source2.resolve(asked.item, given));
    }
    if (method === "context") {
      const { conversationId, text, context } = pluginSchemas.context.params.parse(request.params);
      if (!promptContext) throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8865\u5145\u4E0A\u4E0B\u6587");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(2500)]);
      return await readable(() => promptContext({ conversationId, text }, fields(signal2, context, {}))) ?? null;
    }
    if (method === "memoryRecall") {
      const { context, ...message } = pluginSchemas.memoryRecall.params.parse(request.params);
      if (!memory) throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8BB0\u5FC6\u5E93");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(4500)]);
      const answer = pluginSchemas.memoryRecall.result.safeParse(await readable(() => memory.recall(message, fields(signal2, context, {}))) ?? null);
      if (!answer.success) throw new SourceError("request-failed", `memory.recall \u7684\u7ED3\u679C\u65E0\u6548\uFF1A\u53EA\u80FD\u8FD4\u56DE { title?, text } \u6216\u4EC0\u4E48\u90FD\u4E0D\u8FD4\u56DE\uFF0Ctext \u6700\u591A ${PROMPT_CONTEXT_TEXT_LIMIT} \u4E2A\u5B57\u7B26\uFF0Ctitle \u6700\u591A 120 \u4E2A`);
      return answer.data;
    }
    if (method === "memoryRemember") {
      const { context, ...message } = pluginSchemas.memoryRemember.params.parse(request.params);
      if (!memory?.remember) throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E remember");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(14e3)]);
      await readable(() => memory.remember?.(message, fields(signal2, context, {})));
      return {};
    }
    if (method === "beforeTool") {
      const { context, ...call } = pluginSchemas.beforeTool.params.parse(request.params);
      if (!beforeTool) throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E beforeTool");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(2500)]);
      const answer = pluginSchemas.beforeTool.result.safeParse(await readable(() => beforeTool(call, fields(signal2, context, {}))) ?? null);
      if (!answer.success) throw new SourceError("request-failed", `beforeTool \u7684\u7ED3\u679C\u65E0\u6548\uFF1A\u53EA\u80FD\u8FD4\u56DE { deny: \u7406\u7531 }\u3001{ note: \u63D0\u793A } \u6216\u4EC0\u4E48\u90FD\u4E0D\u8FD4\u56DE\uFF0C\u6587\u5B57\u6700\u591A ${BEFORE_TOOL_REASON_LIMIT} \u4E2A\u5B57\u7B26`);
      return answer.data;
    }
    if (method === "tool") {
      const { name, args, conversationId, context } = pluginSchemas.tool.params.parse(request.params);
      const handler = own(tools, name);
      if (typeof handler !== "function") throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8FD9\u4E2A\u5DE5\u5177");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(55e3)]);
      const told = await readable(() => handler(args, fields(signal2, context, { conversationId })));
      const result = pluginSchemas.tool.result.safeParse(typeof told === "string" ? { text: told } : told);
      if (!result.success) throw new SourceError("request-failed", `\u5DE5\u5177\u7ED3\u679C\u65E0\u6548\uFF1A\u8981\u8FD4\u56DE\u6587\u672C\u6216 { text, isError? }\uFF0C\u6587\u672C\u6700\u591A ${PLUGIN_TOOL_TEXT_LIMIT} \u4E2A\u5B57\u7B26`);
      return result.data;
    }
    if (method === "event" || method === "schedule" || method === "command") {
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(55e3)]);
      if (method === "schedule") {
        const { id, context: context2 } = pluginSchemas.schedule.params.parse(request.params);
        const handler = own(schedules, id);
        if (typeof handler !== "function") throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8FD9\u4E2A\u5B9A\u65F6\u89E6\u53D1");
        await readable(() => handler(fields(signal2, context2, {})));
        return {};
      }
      if (method === "command") {
        const { id, args, context: context2 } = pluginSchemas.command.params.parse(request.params);
        const handler = own(commands, id);
        if (typeof handler !== "function") throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8FD9\u4E2A\u547D\u4EE4");
        return await readable(() => handler(args, fields(signal2, context2, {}))) ?? {};
      }
      const { events: batch, context } = pluginSchemas.event.params.parse(request.params);
      const given = fields(signal2, context, {});
      let failure;
      for (const event of batch) {
        const handler = own(events, event.name);
        try {
          if (typeof handler !== "function" && manifest.contributes.events?.includes(event.name)) continue;
          if (typeof handler !== "function") throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u8BA2\u9605\u8FD9\u4E2A\u4E8B\u4EF6");
          await readable(() => handler(event, given));
        } catch (error) {
          failure ??= error;
        }
      }
      if (failure !== void 0) throw failure;
      return {};
    }
    if (method === "page") {
      const { page, method: name, params: params2, context } = pluginSchemas.page.params.parse(request.params);
      const handlers = Object.hasOwn(pages, page) ? pages[page] : framed(page);
      const handler = handlers && Object.hasOwn(handlers, name) ? handlers[name] : void 0;
      if (typeof handler !== "function") throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8FD9\u4E2A\u9875\u9762\u6216\u65B9\u6CD5");
      const signal2 = AbortSignal.any([controller.signal, AbortSignal.timeout(3e4)]);
      const browser = (raw) => {
        if (!browserSupported) return Promise.reject(new SourceError("request-failed", "\u5F53\u524D Antumi \u4E0D\u652F\u6301\u63D2\u4EF6\u767B\u5F55\uFF0C\u8BF7\u5347\u7EA7 Antumi"));
        if (raw.action === "request" && raw.bodyEncoding === "base64" && !binarySupported) return Promise.reject(new SourceError("request-failed", "\u5F53\u524D Antumi \u4E0D\u652F\u6301\u4E0A\u4F20\u6587\u4EF6\uFF0C\u8BF7\u5347\u7EA7 Antumi"));
        if (browserPending) return Promise.reject(new SourceError("request-failed", "\u8BF7\u7B49\u5F85\u4E0A\u4E00\u4E2A\u6D4F\u89C8\u5668\u8BF7\u6C42\u5B8C\u6210"));
        signal2.throwIfAborted();
        const request2 = PluginBrowserRequest.parse(raw);
        return new Promise((resolve, reject) => {
          const id = `browser-${++counter}`;
          const abort = () => {
            browserPending = void 0;
            reject(new SourceError("request-failed", "\u6D4F\u89C8\u5668\u8BF7\u6C42\u5DF2\u53D6\u6D88\u6216\u8D85\u65F6"));
          };
          signal2.addEventListener("abort", abort, { once: true });
          browserPending = {
            id,
            resolve: (result) => {
              signal2.removeEventListener("abort", abort);
              resolve(result);
            },
            reject: (error) => {
              signal2.removeEventListener("abort", abort);
              reject(error);
            }
          };
          send({ type: "browser", id, request: request2 });
        });
      };
      const given = fields(signal2, context, { browser });
      return { result: await readable(() => handler(params2, given)) };
    }
    const params = pluginSchemas[method].params.parse(request.params);
    const source = sources.get(params.source);
    if (!source) throw new SourceError("not-found", "\u63D2\u4EF6\u672A\u58F0\u660E\u8FD9\u4E2A\u4EFB\u52A1\u6765\u6E90");
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(method === "login" ? 15 * 6e4 : 12e4)]);
    const session = {
      prompt: (value) => {
        const prompt = LoginPrompt.parse(value);
        if (pending) return Promise.reject(new SourceError("request-failed", "\u540C\u4E00\u65F6\u95F4\u53EA\u80FD\u7B49\u5F85\u4E00\u4E2A\u767B\u5F55\u95EE\u9898"));
        signal.throwIfAborted();
        return new Promise((resolve, reject) => {
          const id = `prompt-${++counter}`;
          if (counter > 32) {
            reject(new SourceError("request-failed", "\u767B\u5F55\u95EE\u9898\u8FC7\u591A"));
            return;
          }
          const abort = () => {
            pending = void 0;
            reject(new SourceError("login-timeout", "\u767B\u5F55\u5DF2\u53D6\u6D88\u6216\u8D85\u65F6"));
          };
          signal.addEventListener("abort", abort, { once: true });
          pending = {
            id,
            resolve: (answer) => {
              signal.removeEventListener("abort", abort);
              resolve(answer);
            },
            reject: (error) => {
              signal.removeEventListener("abort", abort);
              reject(error);
            }
          };
          send({ type: "prompt", id, prompt });
        });
      },
      notify: (notice) => send({ type: "notify", notice: LoginNotice.parse(notice) })
    };
    switch (method) {
      case "normalizeSettings":
        return source.normalizeSettings(pluginSchemas.normalizeSettings.params.parse(params).settings);
      case "normalizeKey": {
        const { key } = pluginSchemas.normalizeKey.params.parse(params);
        return source.normalizeKey?.(key) ?? key;
      }
      case "envCredential":
        return source.envCredential?.(env) ?? null;
      case "login":
        return source.login(session, pluginSchemas.login.params.parse(params).settings, signal);
      case "list": {
        const { settings, credential } = pluginSchemas.list.params.parse(params);
        return source.list(settings, credential, signal);
      }
      case "comments": {
        const { settings, credential, key, checkpoint, continuation } = pluginSchemas.comments.params.parse(params);
        if (!source.comments) throw new SourceError("request-failed", "\u6765\u6E90\u4E0D\u652F\u6301\u8BC4\u8BBA\u540C\u6B65");
        return source.comments(settings, credential, key, signal, { checkpoint, continuation });
      }
      case "image": {
        const { settings, credential, key, id } = pluginSchemas.image.params.parse(params);
        if (!source.image) throw new SourceError("request-failed", "\u6765\u6E90\u4E0D\u652F\u6301\u8BFB\u53D6\u8BC4\u8BBA\u56FE\u7247");
        const image = await source.image(settings, credential, key, id, signal);
        return { name: image.name, base64: Buffer.from(image.bytes).toString("base64") };
      }
      case "transitions": {
        const { settings, credential, key } = pluginSchemas.transitions.params.parse(params);
        if (!source.transitions) throw new SourceError("request-failed", "\u6765\u6E90\u4E0D\u652F\u6301\u56DE\u5199");
        return source.transitions(settings, credential, key, signal);
      }
      case "transition": {
        const { settings, credential, key, id, values } = pluginSchemas.transition.params.parse(params);
        if (!source.transition) throw new SourceError("request-failed", "\u6765\u6E90\u4E0D\u652F\u6301\u56DE\u5199");
        return source.transition(settings, credential, key, id, signal, { ...(values ? { values } : {}) });
      }
      case "comment": {
        const { settings, credential, key, markdown, writeId, mentions: mentions2 } = pluginSchemas.comment.params.parse(params);
        if (!source.comment) throw new SourceError("request-failed", "\u6765\u6E90\u4E0D\u652F\u6301\u56DE\u5199");
        return source.comment(settings, credential, key, { markdown, writeId, ...mentions2?.length ? { mentions: mentions2 } : {} }, signal);
      }
      case "fetch": {
        const { settings, credential, key, images } = pluginSchemas.fetch.params.parse(params);
        const detail = await source.fetch(settings, credential, key, signal, { images: images ?? true });
        return { ...detail, images: detail.images?.map((image) => ({ name: image.name, base64: Buffer.from(image.bytes).toString("base64") })) };
      }
    }
  }
  async function receive(raw) {
    if (closed) return;
    const hostAnswer = PluginHostAnswer.safeParse(raw);
    if (hostAnswer.success) {
      if (!host?.answer(hostAnswer.data)) connection.broken();
      return;
    }
    const browserAnswer = PluginBrowserAnswer.safeParse(raw);
    if (browserAnswer.success) {
      if (!browserPending || browserPending.id !== browserAnswer.data.id) {
        connection.broken();
        return;
      }
      const waiting = browserPending;
      browserPending = void 0;
      if (browserAnswer.data.error !== void 0) waiting.reject(new SourceError("request-failed", browserAnswer.data.error));
      else {
        const result = PluginBrowserResult.safeParse(browserAnswer.data.result);
        if (!result.success) {
          waiting.reject(new SourceError("request-failed", "\u65E0\u6548\u7684\u6D4F\u89C8\u5668\u54CD\u5E94"));
          connection.broken();
          return;
        }
        waiting.resolve(result.data);
      }
      return;
    }
    const answer = PluginAnswer.safeParse(raw);
    if (answer.success) {
      if (!pending || pending.id !== answer.data.id) {
        connection.broken();
        return;
      }
      const question = pending;
      pending = void 0;
      question.resolve(answer.data.value);
      return;
    }
    const request = PluginCall.safeParse(raw);
    if (!request.success || busy) {
      connection.broken();
      return;
    }
    busy = true;
    await dispatch(request.data).then((result) => {
      if (pending || browserPending || host?.busy()) throw new SourceError("request-failed", "\u63D2\u4EF6\u6CA1\u6709\u7B49\u5F85\u5BBF\u4E3B\u8C03\u7528\u5B8C\u6210");
      send({ type: "result", id: request.data.id, result: pluginSchemas[request.data.method].result.parse(result) });
    }).catch((error) => {
      connection.failed?.(error);
      send({ type: "error", id: request.data.id, error: sourceProblem(error) });
    }).finally(() => {
      busy = false;
    });
  }
  return { receive, close };
}
var runSourcePlugin = runPlugin;

export {
  pickText,
  resolveUiLocale,
  MAX_ATTACHMENT_BYTES,
  MAX_TASK_IMAGES,
  SourceCommentImage,
  SourceComment,
  CommentCheckpoint,
  SourceCommentState,
  SourceCommentPage,
  SourceCommentOptions,
  SourceUpdateTarget,
  SourceDeliveryState,
  SourceDelivery,
  SourceDeliveryInfo,
  SourceUpdateSummary,
  SourceUpdates,
  acceptsValue,
  pluginSettingValues,
  PluginCommandArgs,
  PLUGIN_VIEW_LIMITS,
  pluginViewProblem,
  MAX_ISSUE_TITLE_LENGTH,
  MAX_SNAPSHOT_LENGTH,
  ISSUE_STATUS_CATEGORIES,
  SourceIssue,
  MAX_WRITEBACK_COMMENT,
  SourceTransitionOption,
  PluginBrowserResult,
  PLUGIN_EVENT_DATA,
  PLUGIN_HOST_FEATURE,
  MAX_PLUGIN_STORAGE_BYTES,
  pluginJsonBytes,
  pluginHostSchemas,
  PLUGIN_HOST_UNSAID_METHODS,
  isPluginHostMethod,
  PluginMentionResults,
  PluginMentionResolved,
  PLUGIN_PROTOCOL_VERSION,
  PluginManifest,
  MAX_SOURCE_IMAGE_BYTES,
  pluginSchemas,
  PluginMessage,
  SourceError,
  PluginHostError,
  runPlugin,
  pluginRuntime,
  runSourcePlugin
};
