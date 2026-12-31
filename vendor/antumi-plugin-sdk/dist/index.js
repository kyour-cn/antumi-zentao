import {
  CommentCheckpoint,
  ISSUE_STATUS_CATEGORIES,
  MAX_ATTACHMENT_BYTES,
  MAX_ISSUE_TITLE_LENGTH,
  MAX_SNAPSHOT_LENGTH,
  MAX_SOURCE_IMAGE_BYTES,
  MAX_TASK_IMAGES,
  MAX_WRITEBACK_COMMENT,
  PLUGIN_PROTOCOL_VERSION,
  PluginHostError,
  PluginManifest,
  SourceComment,
  SourceCommentImage,
  SourceCommentOptions,
  SourceCommentPage,
  SourceCommentState,
  SourceDelivery,
  SourceDeliveryInfo,
  SourceDeliveryState,
  SourceError,
  SourceIssue,
  SourceTransitionOption,
  SourceUpdateSummary,
  SourceUpdateTarget,
  SourceUpdates,
  pickText,
  runPlugin,
  runSourcePlugin
} from "./chunk-NODUGJFD.js";

// src/plugin-error.ts
var PluginError = class extends SourceError {
  constructor(message, code = "request-failed") {
    super(code, message);
    this.name = "PluginError";
  }
};

// src/comment-pagination.ts
import { z } from "zod";
var compare = (a, b) => a.createdAt - b.createdAt || a.id.localeCompare(b.id, "en");
var newer = (comment, checkpoint) => comment.createdAt > checkpoint.createdAt || comment.createdAt === checkpoint.createdAt && !checkpoint.ids.includes(comment.id);
var Cursor = z.object({ upper: CommentCheckpoint, after: z.object({ createdAt: z.number(), id: z.string() }) });
function ordered(values) {
  return [...new Map(values.map((value) => {
    const comment = SourceComment.parse(value);
    return [comment.id, comment];
  })).values()].sort(compare);
}
function boundary(values, previous = { createdAt: 0, ids: [] }) {
  const createdAt = Math.max(previous.createdAt, ...values.map((comment) => comment.createdAt));
  return { createdAt, ids: [.../* @__PURE__ */ new Set([...previous.createdAt === createdAt ? previous.ids : [], ...values.filter((comment) => comment.createdAt === createdAt).map((comment) => comment.id)])].sort() };
}
function commentState(values) {
  const comments = ordered(values);
  return { comments: comments.slice(-20), checkpoint: boundary(comments) };
}
function commentPage(values, options) {
  const all = ordered(values);
  const cursor = options.continuation ? Cursor.parse(JSON.parse(options.continuation)) : null;
  const upper = cursor?.upper ?? boundary(all, options.checkpoint);
  const eligible = all.filter((comment) => newer(comment, options.checkpoint) && (comment.createdAt < upper.createdAt || comment.createdAt === upper.createdAt && upper.ids.includes(comment.id)) && (!cursor || compare(comment, { ...comment, ...cursor.after }) > 0));
  const comments = eligible.slice(0, 100);
  const last = comments.at(-1);
  return { comments, checkpoint: upper, continuation: eligible.length > comments.length && last ? JSON.stringify({ upper, after: { createdAt: last.createdAt, id: last.id } }) : null };
}
export {
  CommentCheckpoint,
  ISSUE_STATUS_CATEGORIES,
  MAX_ATTACHMENT_BYTES,
  MAX_ISSUE_TITLE_LENGTH,
  MAX_SNAPSHOT_LENGTH,
  MAX_SOURCE_IMAGE_BYTES,
  MAX_TASK_IMAGES,
  MAX_WRITEBACK_COMMENT,
  PLUGIN_PROTOCOL_VERSION,
  PluginError,
  PluginHostError,
  PluginManifest,
  SourceComment,
  SourceCommentImage,
  SourceCommentOptions,
  SourceCommentPage,
  SourceCommentState,
  SourceDelivery,
  SourceDeliveryInfo,
  SourceDeliveryState,
  SourceError,
  SourceIssue,
  SourceTransitionOption,
  SourceUpdateSummary,
  SourceUpdateTarget,
  SourceUpdates,
  commentPage,
  commentState,
  pickText,
  runPlugin,
  runSourcePlugin
};
