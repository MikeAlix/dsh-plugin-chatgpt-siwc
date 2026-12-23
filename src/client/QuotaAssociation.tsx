import { useEffect, useState } from 'react'
import { Button } from '@deepseek-ai/dsh-client-ui-primitives'
import type { QuotaLinkSetting, SiwcStatus } from '../api/types.js'
import { tr } from '../i18n.js'
import type { SiwcController } from './controller.js'

export function QuotaAssociation({controller, status, busy}: {controller: SiwcController; status: SiwcStatus; busy: boolean}) {
  const codex = status.quota?.codex
  const accountId = status.activeAccountId
  const sourceKey = codex?.sourceKey
  const [confirmation, setConfirmation] = useState<QuotaLinkSetting>()
  useEffect(() => { setConfirmation(undefined) }, [accountId, sourceKey, status.quota?.selectedAccountId])
  if (!accountId || !status.authenticated || !sourceKey || !codex?.snapshot) return null
  const account = status.accounts.find(value => value.id === accountId)
  if (codex.linkedToCurrent) return <div style={{display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap'}}>
    <span style={{fontSize: 12}}>{tr('已关联当前聊天账号，会话中可查看额度。', 'Linked to the current chat account. You can view the quota in chat.', 'Аккаунт привязан к текущему аккаунту чата. Лимиты видны в чате.')}</span>
    <Button size="sm" variant="ghost" disabled={busy} onClick={() => { void controller.run('unlinkCodexQuota', accountId) }}>{tr('解除关联', 'Unlink', 'Отвязать')}</Button>
  </div>
  return <div style={{display: 'grid', gap: 10}}>
    <div><Button size="sm" variant="outline" disabled={busy || codex.state !== 'ready'}
      onClick={() => { setConfirmation({accountId, sourceKey}) }}>{tr('关联到当前聊天账号', 'Link to current chat account', 'Привязать к текущему аккаунту чата')}</Button></div>
    {confirmation && <div role="group" aria-label={tr('确认额度账号关联', 'Confirm quota account link', 'Подтверждение привязки аккаунта для проверки лимитов')} style={{display: 'grid', gap: 8, fontSize: 12}}>
      <div style={{overflowWrap: 'anywhere'}}>{tr('聊天账号：', 'Chat account: ', 'Аккаунт чата: ')}{account?.email ?? tr('当前账号', 'Current account', 'Текущий аккаунт')}</div>
      <div style={{overflowWrap: 'anywhere'}}>{tr('额度账号：', 'Quota account: ', 'Аккаунт для проверки лимитов: ')}{codex.email ?? tr('当前 Codex 登录', 'Current Codex account', 'Текущий аккаунт Codex')}{codex.planType ? ` · ${codex.planType}` : ''}</div>
      <p style={{margin: 0}}>{tr('请确认两个登录属于同一 ChatGPT 账号和工作区。确认后，会话标识使用此连接的额度。', 'Make sure both sign-ins use the same ChatGPT account and workspace. Once linked, the chat indicator will show the quota for this connection.', 'Убедитесь, что в обоих случаях вы вошли в один и тот же аккаунт ChatGPT и выбрали одно и то же рабочее пространство. После привязки индикатор в чате покажет лимиты этого подключения.')}</p>
      {!codex.persistentLink && <p style={{margin: 0}}>{tr('此 Codex 版本未提供稳定账号标识，重启后需要重新确认关联。', 'This version of Codex does not provide a stable account ID. Confirm the link again after restarting.', 'Эта версия Codex не предоставляет постоянный идентификатор аккаунта. После перезапуска нужно будет снова подтвердить привязку.')}</p>}
      <div style={{display: 'flex', gap: 8}}>
        <Button size="sm" variant="ghost" disabled={busy} onClick={() => { setConfirmation(undefined) }}>{tr('取消', 'Cancel', 'Отмена')}</Button>
        <Button size="sm" disabled={busy || confirmation.accountId !== accountId || confirmation.sourceKey !== sourceKey}
          onClick={() => { void controller.run('linkCodexQuota', confirmation).then(() => { setConfirmation(undefined) }) }}>{tr('确认关联', 'Confirm link', 'Подтвердить привязку')}</Button>
      </div>
    </div>}
  </div>
}
