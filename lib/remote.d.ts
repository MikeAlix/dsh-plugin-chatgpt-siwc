import { z } from 'zod';
import type { TypertRemoteContribution } from '@deepseek-ai/dsh-typert-protocol';
import type { TypertContribution } from '@deepseek-ai/dsh-typert-registry';
import type { SiwcStatus } from './api/types.js';
export declare const REMOTE_PACKAGE = "dsh-plugin-chatgpt-siwc";
export declare const REMOTE_NAMESPACE = "chatgptSiwc";
/** The Remote result admits only the Host's public connection projection. */
export declare const statusSchema: z.ZodType<SiwcStatus>;
export declare const remoteContribution: TypertRemoteContribution;
export declare const contribution: TypertRemoteContribution;
export declare const TYPERT: TypertContribution;
