type Settings = {
    /** Native hosts own navigation and sign-out; browser default remains enabled. */
    hostNavigationEnabled?: boolean;
    paymentEnabled: boolean;
    linePayEnabled: boolean;
    stripeEnabled: boolean;
    paypalEnabled: boolean;
    locationInputEnabled: boolean;
    audioInputEnabled: boolean;
    fileInputEnabled: boolean;
    emojiInputEnabled: boolean;
    stickerInputEnabled: boolean;
    sendButtonEnabled: boolean;
    searchInRoomEnabled: boolean;
    showDirectChatRoomInfoButton: boolean;
    showGroupChatRoomInfoButton: boolean;
    autoSelectRoomWhenLoaded: boolean;
    autoOpenRoomInfoOnSelect?: boolean;
    customRoomInfoIframeURL: string;
    showLeaveRoomButton: boolean;
    showMemberActionMenu: boolean;
    massTextingEnabled: boolean;
    showDarkModeSwitch: boolean;
    enableReadReceipt: boolean;
    linkPreviewEnabled: boolean;
    fileUploadSizeLimit?: number;
    noRoomsImageURL?: string;
    noRoomsText?: string;
    /**
     * Copy for the desktop chat column while no room is open.
     *
     * Three-state, matching `noRoomsText`: `undefined` uses the built-in
     * translation, `''` hides the message entirely, any other string replaces
     * it. The message stays hidden regardless when the user has no chat rooms,
     * since there would be nothing to select.
     */
    noRoomSelectedText?: string;
    searchRoomPlaceholder?: string;
    showEndChatButton?: boolean;
    scrollAnchoringEnabled?: boolean;
    roomContentEnabled?: boolean;
    /**
     * The host's shell IS the page — it has built a full-page shell around the
     * SDK elements rather than embedding them in a document that scrolls. The
     * elements themselves need not each fill the viewport: the agent dashboard
     * sets this while showing the room list, the chat and the room-info panel
     * side by side inside one viewport-sized shell.
     *
     * A software keyboard shrinks the visible viewport without shrinking the
     * initial containing block, so the page keeps a scrollable range of exactly
     * the keyboard's height however short its content is, and the browser
     * spends that range scrolling the focused field into view — which drags
     * the header off the top and leaves the host's leftover full-height box as
     * blank space between the field and the keyboard. `MainView` already
     * pins the page for the SDK's own shell (see `startViewportScrollLock`);
     * this is how a host that assembles its own shell asks for the same thing.
     *
     * Read by every SDK surface that owns a text field a keyboard can cover —
     * `ChatRoom` (composer) and `RoomList` (search) — because a host shell can
     * mount either one alone.
     *
     * Defaults to false: pinning the document is wrong — and trapping — for a
     * component embedded in a host page that scrolls, which is every other
     * consumer.
     */
    fullPageEnabled?: boolean;
    /**
     * How a message's translation sits next to its original text.
     *
     * `'stacked'` (the default) puts it under the original behind a collapsible
     * label. `'side-by-side'` gives original and translation one column each so
     * a reader can compare them paragraph by paragraph; there is no collapse in
     * that layout. It only applies where the chat's message column is at least
     * `SIDE_BY_SIDE_MIN_COLUMN_WIDTH` wide (composables/useMessageColumnWidth):
     * on a phone, or a tablet showing the room list beside the chat, two
     * columns leave a handful of characters per line, so those fall back to the
     * stacked, collapsible layout.
     */
    translationLayout?: 'stacked' | 'side-by-side';
    /**
     * When messages are translated, which ones, and into which language.
     *
     * `mode`: `'auto'` translates text messages as they are shown,
     * `'manual'` offers "Translate" in the message menu, `'off'` hides
     * translation. It only applies when the host gives the SDK a translation
     * source (`config.translateMessages`, or the legacy `translationApiKey`);
     * without one translation is off whatever the mode. Left unset, it is
     * `'manual'` for a host that only sets `translationApiKey` (the behaviour
     * before this setting existed) and `'off'` otherwise.
     *
     * `targetLanguage`: a language tag, for example `'ja'`.
     * `config.translateMessages` receives it as is; Google receives the closest
     * language it supports. Left unset, the browser language
     * (`navigator.language`) is used.
     *
     * `scope`: `'incoming'` (default) translates received messages only;
     * `'all'` also translates the reader's own messages, for a screen several
     * people read together (a shared tablet where one reader does not know the
     * language the sender wrote in).
     */
    translation?: {
        mode?: 'auto' | 'manual' | 'off';
        targetLanguage?: string;
        scope?: 'incoming' | 'all';
    };
    fixedRoomEnabled: boolean;
    pinchatAiEnabled?: boolean;
    /**
     * The agent's room-management surfaces in the room-info panel: the quick
     * actions (pin, mute, block, in-room search) and the folder row.
     *
     * These organise an agent's own inbox. A visitor has one conversation and no
     * folders, so on the guest chat they are noise at best — "mute" sitting
     * beside a folder picker reads as the visitor's own notification settings,
     * which it is not. The guest page mounts the same <imkit-chat-room-info> as
     * the agent's, so the split is a setting rather than a second component.
     *
     * Defaults to true; only a host that opts out loses them.
     */
    roomManagementEnabled?: boolean;
    /**
     * The agent's online/offline line under the room name in the chat header.
     *
     * It answers "is anyone there to reply?", which is a VISITOR's question. In
     * an agent's own inbox it reads their own presence back at them, which is
     * noise — the room-level `extra.showOnlineStatus` flag was the only gate, and
     * that flag is about whether the visitor sees it.
     *
     * Defaults to true, so the room flag keeps working for hosts that want it.
     */
    agentPresenceEnabled?: boolean;
};
export default Settings;
