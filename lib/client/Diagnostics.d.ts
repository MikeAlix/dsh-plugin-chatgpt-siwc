import type { DiagnosticsSnapshot } from '../diagnostics/types.js';
import type { SiwcController } from './controller.js';
export declare function Diagnostics({ diagnostics, controller, busy }: {
    diagnostics?: DiagnosticsSnapshot;
    controller: SiwcController;
    busy: boolean;
}): import("react").JSX.Element;
