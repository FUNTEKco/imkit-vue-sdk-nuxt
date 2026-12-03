type __VLS_Props = {
    selectedCount: number;
    allSelected: boolean;
    canSelectAll: boolean;
    selectingAll?: boolean;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {
    focusTitle: () => void | undefined;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    cancel: () => any;
    toggleAll: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onCancel?: (() => any) | undefined;
    onToggleAll?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
