import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useSyncExternalStore } from 'react';
import { tr } from '../i18n.js';
import { formatQuotaTime, quotaIndicator } from './quota-indicator.js';
import { QuotaPopover } from './QuotaPopover.js';
const secondary = 'var(--dsw-alias-label-secondary)';
export function QuotaIndicator({ controller, directory }) {
    const model = useSyncExternalStore(directory.subscribe, directory.getSnapshot);
    const { status } = useSyncExternalStore(controller.subscribe, controller.getSnapshot);
    const visible = model.current?.provider === 'chatgpt-siwc';
    useEffect(() => visible ? controller.watchQuota() : undefined, [controller, visible]);
    if (!visible || !status?.authenticated)
        return null;
    const view = quotaIndicator(status, model.current?.model);
    return _jsx(QuotaPopover, { remaining: view.remaining, children: _jsxs("div", { style: { display: 'grid', gap: 16 }, children: [view.windows.map((window, index) => _jsxs("div", { style: { display: 'grid', gap: 6 }, children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 16 }, children: [_jsx("span", { children: window.label }), _jsx("span", { style: { fontWeight: 500, fontVariantNumeric: 'tabular-nums' }, children: tr(`剩余 ${window.remaining}%`, `${window.remaining}% left`, `Осталось ${window.remaining}%`) })] }), _jsx("div", { role: "progressbar", "aria-label": tr(`${window.label}剩余额度`, `Remaining quota: ${window.label}`, `Остаток лимита: ${window.label}`), "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": window.remaining, style: { height: 5, borderRadius: 3, overflow: 'hidden', background: 'var(--dsw-alias-interactive-bg-hover)' }, children: _jsx("div", { style: { height: '100%', width: `${window.remaining}%`, borderRadius: 3, background: 'var(--dsw-alias-state-business-primary)' } }) }), window.resetsAt !== undefined && _jsx("span", { style: { color: secondary, fontSize: 11 }, children: resetLabel(formatQuotaTime(window.resetsAt * 1000)) })] }, index)), view.message && _jsx("span", { style: { color: secondary }, children: view.message }), (view.credits || view.updatedAt !== undefined) && _jsxs("div", { style: { display: 'grid', gap: 4, color: secondary, fontSize: 11 }, children: [view.credits && _jsx("span", { children: view.credits }), view.updatedAt !== undefined && _jsxs("span", { children: [tr('更新于 ', 'Updated: ', 'Обновлено: '), formatQuotaTime(view.updatedAt), view.stale ? tr(' · 上次结果', ' · Last known result', ' · Последние известные данные') : ''] })] })] }) });
}
function resetLabel(time) {
    return tr(`${time} 重置`, `Resets: ${time}`, `Сброс: ${time}`);
}
