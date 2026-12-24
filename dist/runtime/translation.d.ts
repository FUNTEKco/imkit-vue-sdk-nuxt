export type TranslationMode = 'auto' | 'manual' | 'off';
export declare const getTranslationSource: () => "host" | "google" | null;
export declare const getTranslationMode: () => TranslationMode;
export declare const translatesMessage: (isIncoming: boolean) => boolean;
export declare const getTargetLanguage: () => string;
type HostAnswer = {
    translatedText: string | undefined;
};
/**
 * Asks the host translator for one message. Requests made in the same tick go
 * to the host as one call, so a room opening with a screenful of messages
 * costs one round trip.
 */
export declare const requestHostTranslation: (messageId: string, text: string) => Promise<string | undefined>;
/** The host's answer for exactly this text, if it has already arrived. */
export declare const getHostAnswer: (messageId: string, text: string) => HostAnswer | undefined;
type TranslationStatus = 'pending' | 'failed';
export declare const getTranslationRevision: () => number;
export declare const markTranslationChanged: () => void;
export declare const getTranslationStatus: (messageId: string) => TranslationStatus | undefined;
export declare const setTranslationStatus: (messageId: string, status: TranslationStatus | undefined) => void;
export declare const setTranslationNotNeeded: (messageId: string, text: string, language: string) => void;
export declare const isTranslationNotNeeded: (messageId: string, text: string) => boolean;
export declare const startTranslation: (messageId: string) => symbol;
/** Ends a run. Returns false, and changes nothing, if a newer one took over. */
export declare const finishTranslation: (messageId: string, run: symbol, status?: "failed") => boolean;
/** Drops the run in progress, if any: its answer is no longer needed. */
export declare const cancelTranslation: (messageId: string) => void;
export declare const _resetTranslationForTests: () => void;
export {};
