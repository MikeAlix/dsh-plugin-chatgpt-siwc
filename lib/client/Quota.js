import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Button } from '@deepseek-ai/dsh-client-ui-primitives';
import { getLocale, tr } from '../i18n.js';
import { QuotaAssociation } from './QuotaAssociation.js';
import { localizeError } from './errors.js';
import { quotaDuration } from './quota-indicator.js';
const secondary = 'var(--dsw-alias-text-secondary)';
const border = '1px solid var(--dsw-alias-border-default, color-mix(in srgb, currentColor 14%, transparent))';
const row = { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' };
const hint = { fontSize: 12, lineHeight: 1.6, color: secondary, margin: 0 };
export function Quota({ controller, status, pending, refreshing, error }) {
    useEffect(() => controller.watchQuota(), [controller]);
    const [confirmation, setConfirmation] = useState();
    const codex = status.quota?.codex;
    const accounts = status.quota?.accounts;
    const selectedId = status.quota?.selectedAccountId;
    const connecting = codex?.state === 'connecting';
    const busy = Boolean(pending) || status.signingIn;
    const connected = Boolean(codex?.snapshot || codex?.email || codex?.state === 'ready');
    useEffect(() => { setConfirmation(undefined); }, [selectedId]);
    const bound = accounts?.find(account => account.linkedToCurrent);
    const boundIndex = accounts?.findIndex(account => account.linkedToCurrent) ?? -1;
    const activeAccount = status.accounts.find(account => account.id === status.activeAccountId);
    const title = tr('订阅额度', 'Subscription quota', 'Лимиты подписки');
    const chatEmail = activeAccount?.email ? ` ${activeAccount.email}` : '';
    return _jsxs("section", { "aria-label": title, style: { borderTop: border, padding: '24px 0' }, children: [_jsxs("div", { style: { ...row, justifyContent: 'space-between', marginBottom: 16 }, children: [_jsx("h3", { style: { fontSize: 14, fontWeight: 600, margin: 0 }, children: title }), _jsx(Button, { size: "sm", variant: "ghost", disabled: busy || connecting || refreshing, onClick: () => { void controller.run('refreshQuota'); }, children: refreshing ? tr('正在刷新…', 'Refreshing…', 'Обновление…') : tr('刷新额度', 'Refresh quota', 'Обновить лимиты') })] }), error && _jsx("p", { role: "status", style: hint, children: localizeError(error) }), _jsxs("div", { style: { display: 'grid', gap: 12 }, children: [accounts && accounts.length > 0 && _jsxs("div", { style: row, children: [_jsx("label", { htmlFor: "dsh-siwc-quota-account", style: { fontSize: 13 }, children: tr('额度账号', 'Quota account', 'Аккаунт для проверки лимитов') }), _jsxs("select", { id: "dsh-siwc-quota-account", value: selectedId ?? '', disabled: busy, onChange: event => { if (event.target.value)
                                    void controller.run('selectCodexQuota', event.target.value); }, style: { color: 'inherit', background: 'var(--dsw-alias-bg-base, transparent)', border, borderRadius: 6, padding: '6px 10px', font: 'inherit', minWidth: 180, maxWidth: '100%' }, children: [_jsx("option", { value: "", disabled: true, children: tr('选择额度账号', 'Select a quota account', 'Выберите аккаунт для проверки лимитов') }), accounts.map((account, index) => _jsxs("option", { value: account.id, children: [account.email ?? quotaAccount(index + 1), account.planType ? ` · ${account.planType}` : '', account.linkedToCurrent ? tr(' · 已关联', ' · Linked', ' · Привязан') : '', account.state === 'connecting' ? tr(' · 登录中', ' · Signing in', ' · Выполняется вход') : ''] }, account.id))] })] }), bound && _jsxs("p", { style: hint, children: [tr(`当前聊天账号${chatEmail}关联：`, `Current chat account${chatEmail} is linked to: `, `К текущему аккаунту чата${chatEmail} привязан: `), bound.email ?? quotaAccount(boundIndex + 1)] }), !accounts && codex?.email && _jsxs("p", { style: hint, children: [codex.email, codex.planType ? ` · ${codex.planType}` : ''] }), _jsx("div", { style: row, children: connecting
                            ? _jsx(Button, { size: "sm", disabled: Boolean(pending), onClick: () => { void controller.run('cancelCodexQuota'); }, children: tr('取消登录', 'Cancel sign-in', 'Отменить вход') })
                            : _jsxs(_Fragment, { children: [_jsx(Button, { size: "sm", variant: "outline", disabled: busy, onClick: () => { void controller.run(accounts ? 'addCodexQuota' : 'connectCodexQuota'); }, children: tr('添加额度账号', 'Add quota account', 'Добавить аккаунт для проверки лимитов') }), selectedId && !connected && _jsx(Button, { size: "sm", variant: "ghost", disabled: busy, onClick: () => { void controller.run('connectCodexQuota'); }, children: tr('登录所选账号', 'Sign in to selected account', 'Войти в выбранный аккаунт') }), connected && _jsx(Button, { size: "sm", variant: "ghost", disabled: busy, onClick: () => { setConfirmation({ action: 'disconnect', id: selectedId }); }, children: tr('退出登录', 'Sign out', 'Выйти') }), selectedId && _jsx(Button, { size: "sm", variant: "ghost", disabled: busy, onClick: () => { setConfirmation({ action: 'remove', id: selectedId }); }, children: tr('删除账号', 'Remove account', 'Удалить аккаунт') })] }) }), connecting && _jsx("p", { role: "status", style: hint, children: tr('请在浏览器中完成 Codex 登录。', 'Finish signing in to Codex in your browser.', 'Завершите вход в Codex в браузере.') }), !connected && !connecting && !accounts?.length && _jsx("p", { style: hint, children: tr('添加额度账号后，可将它关联到当前聊天账号。', 'After adding a quota account, you can link it to the current chat account.', 'Добавьте аккаунт для проверки лимитов, чтобы привязать его к текущему аккаунту чата.') }), _jsx(QuotaAssociation, { controller: controller, status: status, busy: busy || Boolean(refreshing) }), codex?.snapshot && _jsx(Snapshot, { snapshot: codex.snapshot, label: tr('所选额度账号', 'Selected quota account', 'Выбранный аккаунт для проверки лимитов') }), codex?.error && _jsx("p", { role: "status", style: hint, children: localizeError(codex.error) }), confirmation && _jsxs("div", { style: row, role: "group", "aria-label": confirmation.action === 'remove'
                            ? tr('确认删除额度账号', 'Confirm quota account removal', 'Подтверждение удаления аккаунта для проверки лимитов')
                            : tr('确认退出额度连接', 'Confirm quota account sign-out', 'Подтверждение выхода из аккаунта для проверки лимитов'), children: [_jsx("span", { style: { ...hint, flex: '1 1 220px' }, children: confirmation.action === 'remove'
                                    ? tr('删除此额度账号并解除它的关联？', 'Remove this quota account and unlink it?', 'Удалить этот аккаунт для проверки лимитов и отменить привязку?')
                                    : tr('退出此额度账号并解除它的关联？', 'Sign out of this quota account and unlink it?', 'Выйти из этого аккаунта для проверки лимитов и отменить привязку?') }), _jsx(Button, { size: "sm", variant: "ghost", disabled: busy, onClick: () => { setConfirmation(undefined); }, children: tr('取消', 'Cancel', 'Отмена') }), _jsx(Button, { size: "sm", variant: "outline", disabled: busy || confirmation.id !== selectedId, onClick: () => {
                                    const action = confirmation.action;
                                    const id = confirmation.id;
                                    setConfirmation(undefined);
                                    if (action === 'remove' && id)
                                        void controller.run('removeCodexQuota', id);
                                    else if (action === 'disconnect')
                                        void controller.run('disconnectCodexQuota');
                                }, children: confirmation.action === 'remove' ? tr('确认删除', 'Confirm removal', 'Подтвердить удаление') : tr('确认退出', 'Confirm sign-out', 'Подтвердить выход') })] })] })] });
}
function Snapshot({ snapshot, label }) {
    return _jsxs("div", { "aria-label": label, style: { display: 'grid', gap: 14 }, children: [snapshot.buckets.map(bucket => _jsxs("div", { style: { display: 'grid', gap: 10 }, children: [_jsxs("div", { style: row, children: [_jsx("span", { style: { fontSize: 13, fontWeight: 500 }, children: bucket.name ?? (bucket.id === 'codex' ? 'Codex' : bucket.id) }), bucket.planType && _jsx("span", { style: hint, children: bucket.planType })] }), bucket.windows.map((window, index) => {
                        const remaining = Math.round((100 - window.usedPercent) * 10) / 10;
                        const period = quotaDuration(window.windowDurationMins);
                        const windowLabel = tr(`${period}额度`, `Quota for ${period}`, `Лимит на ${period}`);
                        const remainingLabel = tr(`剩余 ${remaining}%`, `${remaining}% left`, `Осталось ${remaining}%`);
                        const reset = window.resetsAt && dateTime(window.resetsAt * 1000);
                        return _jsxs("div", { style: { display: 'grid', gap: 5 }, children: [_jsxs("div", { style: { ...row, justifyContent: 'space-between', fontSize: 12 }, children: [_jsx("span", { children: windowLabel }), _jsx("span", { style: { fontVariantNumeric: 'tabular-nums' }, children: remainingLabel })] }), _jsx("progress", { value: remaining, max: 100, "aria-label": tr(`${label} ${windowLabel}${remainingLabel}`, `${label}, ${windowLabel}: ${remainingLabel}`, `${label}, ${windowLabel}: ${remainingLabel}`), style: { display: 'block', width: '100%', height: 6, accentColor: 'var(--dsw-alias-text-primary)' } }), reset && _jsx("p", { style: hint, children: tr(`${reset}重置`, `Resets: ${reset}`, `Сброс: ${reset}`) })] }, index);
                    }), bucket.credits && _jsx("p", { style: hint, children: creditsLabel(bucket.credits) }), !bucket.windows.length && !bucket.credits && _jsx("p", { style: hint, children: tr('暂未提供额度窗口。', 'No quota periods available.', 'Нет данных о периодах действия лимитов.') })] }, bucket.id)), !snapshot.buckets.length && _jsx("p", { style: hint, children: tr('服务暂未提供额度数据。', 'The service has not provided quota data yet.', 'Сервис пока не предоставил данные о лимитах.') }), _jsxs("p", { style: hint, children: [tr('更新于 ', 'Updated: ', 'Обновлено: '), dateTime(snapshot.updatedAt)] })] });
}
function quotaAccount(number) {
    return tr(`额度账号 ${number}`, `Quota account ${number}`, `Аккаунт для проверки лимитов ${number}`);
}
function dateTime(timestamp) {
    const date = new Date(timestamp);
    return Number.isNaN(date.getTime()) ? tr('时间待更新', 'Time unavailable', 'Время неизвестно') : date.toLocaleString(getLocale(), { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function creditsLabel(credits) {
    if (credits.unlimited)
        return tr('积分不限量', 'Unlimited credits', 'Безлимитные кредиты');
    if (credits.balance !== undefined)
        return tr(`可用积分：${credits.balance}`, `Available credits: ${credits.balance}`, `Доступно кредитов: ${credits.balance}`);
    return tr('积分余额暂未提供', 'Credit balance unavailable', 'Баланс кредитов недоступен');
}
