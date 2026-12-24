import { Ref } from 'vue';
export declare const SIDE_BY_SIDE_MIN_COLUMN_WIDTH = 640;
/**
 * Measures the chat's message column for the bubbles inside it. Measured with
 * a ResizeObserver rather than a CSS container query because a query container
 * on the list would also contain the fixed-position menus rendered in it.
 */
export declare function provideMessageColumnWidth(column: Ref<HTMLElement | null>): void;
/** Whether the surrounding message column is wide enough for two columns. */
export declare function useMessageColumnWide(): Readonly<Ref<boolean>>;
