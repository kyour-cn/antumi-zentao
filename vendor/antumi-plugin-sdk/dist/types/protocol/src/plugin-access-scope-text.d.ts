import type { PluginAccessScope } from './plugin-access.js';
import type { UiLocale } from './localization.js';
export declare const PLUGIN_ACCESS_SCOPE_TEXT: {
    readonly 'tasks:read': {
        readonly zh: '读取任务';
        readonly en: 'Read tasks';
    };
    readonly 'tasks:write': {
        readonly zh: '创建和启动任务';
        readonly en: 'Create and start tasks';
    };
    readonly 'conversations:read': {
        readonly zh: '读取会话列表和状态';
        readonly en: 'Read the conversation list and status';
    };
    readonly 'conversations:content': {
        readonly zh: '读取会话内容';
        readonly en: 'Read conversation content';
    };
    readonly 'conversations:send': {
        readonly zh: '向智能体发消息，让它执行操作';
        readonly en: 'Message agents, which can then act';
    };
    readonly 'tools:refuse': {
        readonly zh: '拦下智能体的操作';
        readonly en: 'Block what agents are about to do';
    };
    readonly 'workspace:read': {
        readonly zh: '读取代码改动和 PR';
        readonly en: 'Read code changes and pull requests';
    };
    readonly 'sources:read': {
        readonly zh: '读取任务来源的事项';
        readonly en: 'Read items from task sources';
    };
    readonly 'agents:read': {
        readonly zh: '读取智能体配置';
        readonly en: 'Read agent configuration';
    };
    readonly 'usage:read': {
        readonly zh: '读取用量';
        readonly en: 'Read usage';
    };
    readonly 'routines:run': {
        readonly zh: '运行例程';
        readonly en: 'Run routines';
    };
    readonly 'model:quick': {
        readonly zh: '使用你的模型额度';
        readonly en: 'Use your model quota';
    };
    readonly notify: {
        readonly zh: '发送通知';
        readonly en: 'Send notifications';
    };
    readonly 'conversations:manage': {
        readonly zh: '归档、改名和中断会话';
        readonly en: 'Archive, rename and interrupt conversations';
    };
    readonly 'tasks:edit': {
        readonly zh: '修改还没开始的任务';
        readonly en: 'Edit tasks that have not started';
    };
    readonly 'composer:draft': {
        readonly zh: '读取和改写你还没发出的消息';
        readonly en: 'Read and rewrite the message you have not sent';
    };
    readonly 'pullRequests:read': {
        readonly zh: '读取你的代码平台账号能看到的任何 PR';
        readonly en: 'Read any pull request your code host accounts can see';
    };
};
export declare function pluginAccessScopeText(scope: PluginAccessScope, locale: UiLocale): string;
