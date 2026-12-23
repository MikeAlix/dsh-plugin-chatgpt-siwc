import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Button } from '@deepseek-ai/dsh-client-ui-primitives';
import { tr } from '../i18n.js';
export function QuotaPopover({ remaining, children }) {
    const anchorRef = useRef(null);
    const panelRef = useRef(null);
    const timer = useRef();
    const [open, setOpen] = useState(false);
    const [pinned, setPinned] = useState(false);
    const id = useId();
    const anchorName = `--siwc-quota-${id.replaceAll(':', '')}`;
    const close = useCallback(() => {
        clearTimeout(timer.current);
        setOpen(false);
        setPinned(false);
    }, []);
    useEffect(() => () => { clearTimeout(timer.current); }, []);
    useLayoutEffect(() => {
        const panel = panelRef.current;
        if (!panel)
            return;
        if (open)
            panel.showPopover();
        else if (panel.matches(':popover-open'))
            panel.hidePopover();
    }, [open]);
    useEffect(() => {
        if (!open)
            return;
        const outside = (event) => {
            if (event.target instanceof Node && !anchorRef.current?.contains(event.target) && !panelRef.current?.contains(event.target))
                close();
        };
        const keydown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                close();
            }
            else if (event.key === 'Tab')
                close();
        };
        document.addEventListener('pointerdown', outside, true);
        document.addEventListener('keydown', keydown, true);
        window.addEventListener('blur', close);
        return () => {
            document.removeEventListener('pointerdown', outside, true);
            document.removeEventListener('keydown', keydown, true);
            window.removeEventListener('blur', close);
        };
    }, [open, close]);
    const leave = () => {
        clearTimeout(timer.current);
        if (!pinned)
            timer.current = setTimeout(close, 160);
    };
    return _jsxs(_Fragment, { children: [_jsx(Button, { ref: anchorRef, type: "button", size: "sm", variant: "ghost", "aria-label": tr('查看额度', 'View quota', 'Посмотреть лимиты'), "aria-expanded": open, "aria-controls": id, "aria-describedby": open ? id : undefined, onMouseEnter: () => { clearTimeout(timer.current); timer.current = setTimeout(() => { setOpen(true); }, 180); }, onMouseLeave: leave, onFocus: event => { if (event.currentTarget.matches(':focus-visible')) {
                    clearTimeout(timer.current);
                    setOpen(true);
                } }, onClick: () => { clearTimeout(timer.current); if (pinned)
                    close();
                else {
                    setPinned(true);
                    setOpen(true);
                } }, style: { anchorName, width: 28, minWidth: 28, padding: 0, flexShrink: 0, color: 'var(--dsw-alias-label-secondary)' }, children: _jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: [_jsx("circle", { cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "2", opacity: "0.2" }), remaining !== undefined && _jsx("circle", { cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "2", pathLength: "100", strokeDasharray: `${remaining} 100`, transform: "rotate(-90 12 12)" }), _jsx("circle", { cx: "12", cy: "12", r: "2", fill: "currentColor" })] }) }), _jsx("div", { ref: panelRef, id: id, role: "tooltip", popover: 'manual', onMouseEnter: () => { clearTimeout(timer.current); }, onMouseLeave: leave, style: { position: 'fixed', positionAnchor: anchorName,
                    top: 'max(12px, var(--dsh-frame-overlay-top, 12px))', right: 'max(12px, anchor(right))',
                    bottom: 'calc(anchor(top) + 8px)', left: 12, margin: 0, alignSelf: 'safe end', justifySelf: 'safe end',
                    width: 244, height: 'fit-content', maxWidth: 'calc(100vw - 24px)', maxHeight: 'calc(100dvh - 24px)', overflowY: 'auto',
                    boxSizing: 'border-box', padding: 16, border: 0, borderRadius: 12,
                    background: 'var(--dsw-alias-bg-layer-1)', color: 'var(--dsw-alias-label-primary)',
                    boxShadow: 'var(--dsw-elevation-panel)', fontSize: 12, lineHeight: 1.5 }, children: children })] });
}
