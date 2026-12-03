import { default as Folder } from '../../classes/folder';
import { default as Room } from '../../classes/room';
import { ImkitState } from './state';
export declare const visibleRoomsInFolder: (state: Pick<ImkitState, "rooms" | "roomTag">, folder: Folder) => Room[];
export declare const roomsInSelectedFolder: (state: ImkitState) => Room[];
