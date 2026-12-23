import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { contribution } from '../remote.js';
import { SiwcController } from './controller.js';
import { Settings } from './Settings.js';
import { QuotaIndicator } from './QuotaIndicator.js';
import { useSyncExternalStore } from 'react';
import { getPreference, setPreference, subscribeLanguage, tr } from '../i18n.js';
function LocalizedSettings({ controller }) {
    const language = useSyncExternalStore(subscribeLanguage, getPreference);
    return _jsxs(_Fragment, { children: [_jsxs("label", { style: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }, children: [tr('插件语言', 'Plugin language', 'Язык плагина'), _jsxs("select", { value: language, onChange: event => setPreference(event.target.value), children: [_jsx("option", { value: "auto", children: tr('自动', 'Automatic', 'Автоматически') }), _jsx("option", { value: "ru", children: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439" }), _jsx("option", { value: "en", children: "English" }), _jsx("option", { value: "zh", children: "\u4E2D\u6587" })] })] }), _jsx(Settings, { controller: controller })] });
}
function LocalizedQuota(props) {
    useSyncExternalStore(subscribeLanguage, getPreference);
    return _jsx(QuotaIndicator, { ...props });
}
export const inject = ['slots', 'remote'];
export async function apply(ctx) {
    await ctx.remote.$mount(contribution);
    await ctx.inject(['remote.chatgptSiwc'], ctx => {
        const controller = new SiwcController(ctx.remote.chatgptSiwc);
        ctx.effect(() => () => controller.dispose());
        ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
            name: 'plugins.bundle.config', key: 'dsh-plugin-chatgpt-siwc',
        }, () => _jsx(LocalizedSettings, { controller: controller })));
        // Cordis strips shadow context on nested service access inside ModelDirectoryResolver.directoryFor,
        // so callers must also inject remote.session.
        ctx.inject(['modelDirectories', 'remote.session'], ctx => {
            ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
                name: 'conversation.input.right', id: 'chatgpt-siwc-quota',
                inject: sessionId => ({ directory: ctx.modelDirectories.directoryFor(sessionId).store }),
            }, ({ directory }) => _jsx(LocalizedQuota, { controller: controller, directory: directory })));
        });
        void controller.run('status');
    });
}
