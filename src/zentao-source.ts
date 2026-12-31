// Adapted from flyhero/antumi-plugins to sign in with saved ZenTao accounts.
import { SourceError, type SourceCredential, type SourcePlugin, type SourceSettings, type SourceTransitionRequest } from '@antumi/plugin-sdk'
import { ZentaoClient, type ItemKind } from './zentao-client.js'
import { transition, transitions } from './zentao-writeback.js'

function kind(value: string | undefined): ItemKind {
  if (value === 'task' || value === 'bug' || value === 'story') return value
  throw new SourceError('invalid-settings', '不支持的禅道事项类型')
}

function item(key: string): [ItemKind, string] {
  const match = /^(task|bug|story)-([1-9][0-9]*)$/.exec(key)
  if (!match) throw new SourceError('not-found', '无效的禅道事项编号')
  return [kind(match[1]), match[2] ?? '']
}

export function normalizeApiBase(value: string): string {
  let url: URL
  try { url = new URL(value.trim()) } catch { throw new SourceError('invalid-settings', '请填写完整的禅道 REST API 地址') }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash || !/\/api\.php\/v1\/?$/.test(url.pathname)) {
    throw new SourceError('invalid-settings', 'API 地址应以 /api.php/v1 结尾，且不能包含账号、密码或查询参数')
  }
  return url.href.replace(/\/$/, '')
}

export function zentaoSource(
  connect = (base: string, key: string, renewToken?: () => Promise<string>) => new ZentaoClient(base, key, fetch, renewToken)
): SourcePlugin {
  function client(settings: SourceSettings, credential: SourceCredential, signal: AbortSignal): ZentaoClient {
    const base = normalizeApiBase(settings.apiBase ?? '')
    const { token, account, password, apiBase } = credential.payload
    if (credential.kind === 'token' && token) return connect(base, token)
    if (credential.kind === 'password' && token && account && password && apiBase === base) {
      return connect(base, token, () => ZentaoClient.requestToken(base, account, password, signal))
    }
    throw new SourceError('not-configured', '请在当前禅道站点重新登录')
  }

  return {
    id: 'zentao',
    normalizeSettings(values) {
      const apiBase = normalizeApiBase(values.apiBase ?? '')
      const selected = kind(values.kind || 'task')
      const scopeId = values.scopeId?.trim() ?? ''
      // A task source may leave the execution empty to follow every execution; bugs and stories
      // still need one product ID.
      if (selected !== 'task' && !/^[1-9][0-9]*$/.test(scopeId)) throw new SourceError('invalid-settings', '同步 Bug 或需求时必须填写有效的产品 ID')
      if (selected === 'task' && scopeId && !/^[1-9][0-9]*$/.test(scopeId)) throw new SourceError('invalid-settings', '请填写有效的执行 ID，或留空同步全部执行')
      const assignee = values.assignee === undefined ? '@me' : values.assignee.trim()
      const state = values.state || 'active'
      if (state !== 'active' && state !== 'all') throw new SourceError('invalid-settings', '不支持的状态范围')
      return { apiBase, kind: selected, scopeId, assignee, state }
    },
    normalizeKey(value) {
      const key = value.trim().toLowerCase()
      if (!/^(task|bug|story)-[1-9][0-9]*$/.test(key) || key.length > 160) throw new SourceError('not-found', '请输入 task-123、bug-123 或 story-123')
      return key
    },
    envCredential: (env) => env.ANTUMI_ZENTAO_TOKEN ? { kind: 'token', payload: { token: env.ANTUMI_ZENTAO_TOKEN } } : null,
    async login(session, settings, signal) {
      const base = normalizeApiBase(settings.apiBase ?? '')
      let error: string | undefined
      let account: string | undefined
      for (let attempt = 0; attempt < 3; attempt++) {
        account = (await session.prompt({
          kind: 'text', label: '禅道账号', translations: { en: { label: 'ZenTao account' } }, defaultValue: account, error
        })).trim()
        if (!account) { error = '禅道账号不能为空'; continue }
        const password = await session.prompt({
          kind: 'secret', label: '禅道密码', translations: { en: { label: 'ZenTao password' } },
          hint: 'Antumi 会保存此密码，用于登录失效时自动重新登录。'
        })
        if (!password) { error = '禅道密码不能为空'; continue }
        try {
          const token = await ZentaoClient.requestToken(base, account, password, signal)
          const profile = await connect(base, token).profile(signal)
          const display = profile.realname ? `${profile.realname} (${profile.account})` : profile.account
          return { credential: { kind: 'password', payload: { account, password, token, apiBase: base } }, account: display.slice(0, 200) }
        } catch (failure) {
          if (!(failure instanceof SourceError) || failure.code !== 'auth-failed' || attempt === 2) throw failure
          error = failure.message
        }
      }
      throw new SourceError('auth-failed', error ?? '禅道登录失败')
    },
    comments(settings, credential, key, signal, options) {
      const [type, id] = item(key)
      return client(settings, credential, signal).commentChanges(type, id, signal, options)
    },
    list: (settings, credential, signal) => client(settings, credential, signal).list(kind(settings.kind), settings, signal),
    fetch(settings, credential, key, signal, options) {
      const [type, id] = item(key)
      return client(settings, credential, signal).issue(type, id, signal, options)
    },
    image(settings, credential, key, id, signal) {
      const [type, itemId] = item(key)
      return client(settings, credential, signal).commentImage(type, itemId, id, signal)
    },
    async transitions(settings, credential, key, signal) {
      const [type, id] = item(key)
      return transitions(client(settings, credential, signal), type, id, signal)
    },
    async transition(settings, credential, key, option, signal, request?: SourceTransitionRequest) {
      const [type, id] = item(key)
      return transition(client(settings, credential, signal), type, id, option, signal, request)
    }
  }
}
