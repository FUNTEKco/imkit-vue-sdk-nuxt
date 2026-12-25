import { MixedMessage, TextMessage } from '../classes/message';
/**
 * In `settings.translation.mode === 'auto'`, translates a text message once
 * its bubble is rendered: received messages, plus the reader's own when
 * `settings.translation.scope` is `'all'`. The message list is virtualized, so
 * only messages the reader actually scrolls to are sent to the translator.
 * AI replies arrive as streaming messages and become text messages when
 * complete, so they are translated once, after streaming ends.
 *
 * It runs again when the row gets another message object (a different message,
 * or a fresh server copy of an edited one) and when the host changes the
 * mode, the scope or the target language of a chat that is already on screen.
 */
export declare function useAutoTranslation(message: () => TextMessage | MixedMessage): {
    observe: (element: unknown) => void;
    answer: import('vue').ComputedRef<string | null>;
    status: import('vue').ComputedRef<"pending" | "failed" | null | undefined>;
    retry: () => void;
    retryable: import('vue').ComputedRef<boolean>;
};
