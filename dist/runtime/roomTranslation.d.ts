import { default as Message } from '../classes/message';
export type ItemResult = {
    status: 'translated' | 'skipped' | 'failed' | 'unavailable';
    text?: string;
    retryable?: boolean;
    sourceVersion?: string;
};
export type RoomTranslation = {
    roomId: string;
    targetLanguage: string;
    request: (ids: string[]) => Promise<Record<string, ItemResult>>;
};
type Entry = {
    source: string;
    answer: ItemResult | null;
};
export declare function makeRoomQueue(host: RoomTranslation): {
    entries: import('vue').ShallowReactive<Map<string, Entry>>;
    enqueue: (message: Message, retry?: boolean) => void;
};
export declare function roomQueue(): {
    entries: import('vue').ShallowReactive<Map<string, Entry>>;
    enqueue: (message: Message, retry?: boolean) => void;
} | undefined;
export declare function enqueueRoomMessage(message: Message): void;
export {};
