import type { SiwcStatus } from '../api/types.js';
import type { SiwcController } from './controller.js';
export declare function Quota({ controller, status, pending, refreshing, error }: {
    controller: SiwcController;
    status: SiwcStatus;
    pending?: string;
    refreshing?: boolean;
    error?: string;
}): import("react").JSX.Element;
