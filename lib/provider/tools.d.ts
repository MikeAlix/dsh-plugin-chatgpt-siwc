import { type ToolSchema } from '@deepseek-ai/dsh-llm';
export interface ToolIdentity {
    original: string;
    namespace: string;
    name: string;
}
export declare function toolIdentity(original: string): ToolIdentity;
export declare function projectToolCallId(id: string): string;
export declare function projectTools(tools?: readonly ToolSchema[]): {
    identities: ToolIdentity[];
    tools: {
        type: string;
        name: string;
        description: string;
        tools: {
            type: string;
            name: string;
            description: string;
            parameters: unknown;
            strict: boolean;
        }[];
    }[];
};
export declare function resolveTool(identities: readonly ToolIdentity[], name: string, namespace?: string): ToolIdentity;
