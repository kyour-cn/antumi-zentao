import { SourceComment, type SourceCommentOptions, type SourceCommentPage, type SourceCommentState } from '../../protocol/src/source-comments.js';
export declare function commentState(values: readonly SourceComment[]): SourceCommentState;
export declare function commentPage(values: readonly SourceComment[], options: SourceCommentOptions): SourceCommentPage;
