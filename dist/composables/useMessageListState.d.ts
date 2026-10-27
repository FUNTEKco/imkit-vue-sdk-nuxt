import { VirtualizerHandle } from 'virtua/vue';
import { ComputedRef, Ref } from 'vue';
import { default as Message } from '../classes/message';
import { default as Room } from '../classes/room';
type UseMessageListStateOptions = {
    room: Ref<Room | undefined>;
    scrollEl: Ref<HTMLElement | null>;
    isMessageMenuOpen?: Ref<boolean> | ComputedRef<boolean>;
};
type VirtualizerLike = Pick<VirtualizerHandle, 'scrollOffset' | 'scrollSize' | 'viewportSize' | 'scrollToIndex' | 'scrollTo'>;
type ScrollToBottomOptions = {
    animation?: 'entry' | 'native';
    restartEntry?: boolean;
};
export type UseMessageListStateReturn = {
    jumpToLatest: () => Promise<void>;
    isInitialLoaded: Ref<boolean>;
    isLatestMessageVisible: Ref<boolean>;
    isNearBottom: () => boolean;
    isPrepending: Ref<boolean>;
    isRequesting: ComputedRef<boolean>;
    isScrollToBottomVisible: ComputedRef<boolean>;
    messageListKey: Ref<number>;
    onVlResize: () => Promise<void>;
    onVlScroll: (offset: number) => void;
    onVlScrollEnd: () => void;
    reloadData: (roomId: string, resetInitialLoaded?: boolean) => Promise<void>;
    scrollToBottom: (options?: ScrollToBottomOptions) => Promise<void>;
    setVl: (el: unknown) => void;
    sortedMessages: ComputedRef<Message[]>;
    tobottom: () => Promise<void>;
    totop: () => Promise<void>;
    vl: Ref<VirtualizerLike | null>;
};
export declare const useMessageListState: ({ room, scrollEl, isMessageMenuOpen }: UseMessageListStateOptions) => UseMessageListStateReturn;
export {};
