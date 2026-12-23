import type { SessionId } from '@deepseek-ai/dsh-session/types'
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-api-remotes/client'
import type {} from '@deepseek-ai/dsh-client-ui-plugin-manager/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {} from '@deepseek-ai/dsh-client-ui-model-selection/client'
import { contribution } from '../remote.js'
import { SiwcController, type RemoteFace } from './controller.js'
import { Settings } from './Settings.js'
import { QuotaIndicator } from './QuotaIndicator.js'
import { useSyncExternalStore, type ComponentProps } from 'react'
import { getPreference, setPreference, subscribeLanguage, tr } from '../i18n.js'

function LocalizedSettings({controller}: {controller: SiwcController}) {
  const language = useSyncExternalStore(subscribeLanguage, getPreference)
  return <>
    <label style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16}}>
      {tr('插件语言', 'Plugin language', 'Язык плагина')}
      <select value={language} onChange={event => setPreference(event.target.value as typeof language)}>
        <option value="auto">{tr('自动', 'Automatic', 'Автоматически')}</option>
        <option value="ru">Русский</option>
        <option value="en">English</option>
        <option value="zh">中文</option>
      </select>
    </label>
    <Settings controller={controller} />
  </>
}

function LocalizedQuota(props: ComponentProps<typeof QuotaIndicator>) {
  useSyncExternalStore(subscribeLanguage, getPreference)
  return <QuotaIndicator {...props} />
}

export const inject = ['slots', 'remote']

export async function apply(ctx: Context): Promise<void> {
  await ctx.remote.$mount(contribution)
  await ctx.inject(['remote.chatgptSiwc'], ctx => {
    const controller = new SiwcController((ctx.remote as unknown as { chatgptSiwc: RemoteFace }).chatgptSiwc)
    ctx.effect(() => () => controller.dispose())
    ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
      name: 'plugins.bundle.config', key: 'dsh-plugin-chatgpt-siwc',
    }, () => <LocalizedSettings controller={controller} />))
    // Cordis strips shadow context on nested service access inside ModelDirectoryResolver.directoryFor,
    // so callers must also inject remote.session.
    ctx.inject(['modelDirectories', 'remote.session'], ctx => {
      ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
        name: 'conversation.input.right', id: 'chatgpt-siwc-quota',
        inject: sessionId => ({directory: ctx.modelDirectories.directoryFor(sessionId as SessionId).store}),
      }, ({directory}) => <LocalizedQuota controller={controller} directory={directory} />))
    })
    void controller.run('status')
  })
}
