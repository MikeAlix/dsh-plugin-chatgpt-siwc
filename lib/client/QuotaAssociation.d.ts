import type { SiwcStatus } from '../api/types.js';
import type { SiwcController } from './controller.js';
export declare function QuotaAssociation({ controller, status, busy }: {
    controller: SiwcController;
    status: SiwcStatus;
    busy: boolean;
}): import("react").JSX.Element | null;
