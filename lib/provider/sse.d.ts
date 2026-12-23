export declare function readResponseEvents(response: Response, signal?: AbortSignal): AsyncGenerator<Record<string, unknown>, void, unknown>;
export declare function readEvents(body: ReadableStream<Uint8Array>, signal?: AbortSignal): AsyncGenerator<Record<string, unknown>>;
