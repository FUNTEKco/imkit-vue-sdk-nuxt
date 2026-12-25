import { default as Callbacks } from './callbacks';
import { default as Settings } from './settings';
import { default as Styles } from './styles';
type Config = {
    roomTranslation?: import('../runtime/roomTranslation').RoomTranslation | null;
    domain: string;
    clientKey: string;
    token: string;
    getToken?: (opts: {
        forceRefresh: boolean;
    }) => string | Promise<string>;
    translateMessages?: (request: {
        messageIds: string[];
        targetLanguage: string;
    }) => Promise<Record<string, string | null>>;
    translationApiKey: string;
    mapApiKey: string;
    mapId?: string;
    firebaseConfig: {
        apiKey: string;
        authDomain: string;
        databaseURL: string;
        projectId: string;
        storageBucket: string;
        messagingSenderId: string;
        appId: string;
        measurementId?: string;
    } | null | undefined;
    firebaseVapidKey: string | undefined;
    settings: Settings;
    styles: Styles;
    callbacks: Callbacks;
};
export default Config;
