import type { SiwcStatus } from '../api/types.js';
import type { SiwcController } from './controller.js';
export declare function ContextWindow({ accountId, model, controller, busy }: {
    accountId: string;
    model: SiwcStatus['models'][number];
    controller: SiwcController;
    busy: boolean;
}): import("react").JSX.Element;
