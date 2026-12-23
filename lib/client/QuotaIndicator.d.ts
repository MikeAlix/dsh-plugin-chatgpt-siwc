import type { ModelDirectory } from '@deepseek-ai/dsh-client-ui-model-selection/client';
import type { SiwcController } from './controller.js';
export declare function QuotaIndicator({ controller, directory }: {
    controller: SiwcController;
    directory: ModelDirectory['store'];
}): import("react").JSX.Element | null;
