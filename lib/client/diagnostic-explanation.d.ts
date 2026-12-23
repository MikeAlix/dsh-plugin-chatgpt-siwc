import type { RequestDiagnostic } from '../diagnostics/types.js';
export declare function diagnosticExplanation(record: RequestDiagnostic): {
    summary: string;
    evidence: string[];
};
