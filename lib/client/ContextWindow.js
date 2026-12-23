import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Button } from '@deepseek-ai/dsh-client-ui-primitives';
import { tr } from '../i18n.js';
const hint = { margin: 0, fontSize: 12, lineHeight: 1.6, color: 'var(--dsw-alias-text-secondary)' };
const row = { display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 };
export function ContextWindow({ accountId, model, controller, busy }) {
    const [value, setValue] = useState(model.contextWindowOverride?.toString() ?? '');
    const trimmed = value.trim();
    const number = /^\d+$/.test(trimmed) ? Number(trimmed) : NaN;
    const valid = Number.isSafeInteger(number) && number > 0;
    const aboveMaximum = valid && model.maxContextWindow !== undefined && number > model.maxContextWindow;
    const invalid = trimmed.length > 0 && (!valid || aboveMaximum);
    const changed = valid && number !== model.contextWindowOverride;
    const save = (contextWindow) => {
        void controller.run('setContextWindow', { accountId, modelId: model.id, contextWindow });
    };
    return _jsxs("div", { style: { display: 'grid', gap: 10, margin: '16px 0' }, children: [_jsx("label", { htmlFor: "dsh-siwc-context-window", children: tr('上下文窗口（token）', 'Context window (tokens)', 'Окно контекста (в токенах)') }), _jsxs("div", { style: row, children: [_jsx("input", { id: "dsh-siwc-context-window", type: "text", inputMode: "numeric", value: value, placeholder: model.defaultContextWindow?.toString() ?? tr('使用服务端默认值', 'Use server default', 'По умолчанию на сервере'), disabled: busy, "aria-invalid": invalid, "aria-describedby": "dsh-siwc-context-details", onChange: event => { setValue(event.target.value); }, style: { color: 'inherit', background: 'var(--dsw-alias-bg-base, transparent)',
                            border: '1px solid var(--dsw-alias-border-default, color-mix(in srgb, currentColor 14%, transparent))',
                            borderRadius: 6, padding: '6px 10px', font: 'inherit', flex: '1 1 200px', minWidth: 0 } }), _jsx(Button, { size: "sm", variant: "outline", disabled: busy || !changed || invalid, onClick: () => { save(number); }, children: tr('保存', 'Save', 'Сохранить') }), _jsx(Button, { size: "sm", variant: "ghost", disabled: busy || model.contextWindowOverride === undefined, onClick: () => { save(null); }, children: tr('恢复默认', 'Restore default', 'Сбросить') })] }), invalid && _jsx("p", { role: "alert", style: hint, children: aboveMaximum
                    ? tr(`请输入不超过 ${model.maxContextWindow.toLocaleString()} 的数值。`, `Enter a value no greater than ${model.maxContextWindow.toLocaleString()}.`, `Введите значение не больше ${model.maxContextWindow.toLocaleString()}.`)
                    : tr('请输入正整数 token 数。', 'Enter a positive whole number of tokens.', 'Введите целое положительное число токенов.') }), _jsxs("div", { id: "dsh-siwc-context-details", style: { display: 'grid', gap: 4 }, children: [_jsxs("p", { style: hint, children: [tr('当前：', 'Current: ', 'Текущее: '), tokens(model.contextWindow), " \u00B7 ", tr('默认：', 'Default: ', 'По умолчанию: '), tokens(model.defaultContextWindow), " \u00B7 ", tr('最大：', 'Maximum: ', 'Максимум: '), tokens(model.maxContextWindow)] }), _jsx("p", { style: hint, children: tr('保存后，后续请求的上下文计算与自动压缩使用新值。实际容量由服务端决定。', 'After you save, future requests will use the new value for context calculations and automatic compaction. The server determines the actual capacity.', 'После сохранения новое значение будет использоваться для расчёта размера контекста и автоматического сжатия в последующих запросах. Фактический размер окна определяет сервер.') })] })] });
}
function tokens(value) { return value === undefined ? tr('未知', 'Unknown', 'Неизвестно') : value.toLocaleString(); }
