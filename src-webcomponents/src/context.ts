import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from 'react';

import type { Item, PlayRequest, SpotifyApi } from './api';
import type { PlayerCommand } from './constants';
import type { WordKey } from './i18n';
import type { Player } from './usePlayer';

/** What the pages of the app show; `queue`, `devices` and `now` are a panel in the desktop app */
export type Page =
    | { type: 'home' | 'search' | 'library' | 'liked' | 'queue' | 'devices' | 'now' }
    | { type: 'content'; uri: string; item?: Item };

/** From where a track is played: what goes on after it */
export interface PlayFrom {
    /** URI of the playlist, album or show the track is in */
    uri?: string;
    /** A list without URI, e.g. the liked songs */
    list?: Item[];
}

export interface MenuRequest {
    item: Item;
    /** Relative to the element */
    x: number;
    y: number;
}

export interface Shown {
    volume: boolean;
    modes: boolean;
    like: boolean;
    device: boolean;
    browse: boolean;
}

export interface AppContextValue {
    api: SpotifyApi;
    player: Player;
    shown: Shown;
    editMode: boolean;
    lang: string;
    word: (key: WordKey, n?: number) => string;
    command: (id: PlayerCommand, value: ioBroker.StateValue) => void;
    togglePlay: () => void;
    play: (request: PlayRequest) => Promise<boolean>;
    playItem: (item: Item, from?: PlayFrom) => void;
    open: (page: Page) => void;
    /** What plays now, with the URIs of its album and artists, to open their pages */
    openCurrent: (what: 'artist' | 'album') => void;
    toggleSaved: (uri: string) => void;
    addToQueue: (item: Item) => void;
    openMenu: (item: Item, event: { clientX: number; clientY: number }) => void;
    toast: (text: string) => void;
    /** Text for an error of the adapter */
    errorText: (error: unknown) => string;
}

export const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('No app');
    }
    return context;
}

/**
 * Tells which of these are liked, saved or followed, and draws again when that changes
 *
 * @param uris what the page shows; at most the first 80 are asked
 */
export function useSaved(uris: string[]): (uri: string) => boolean {
    const { api } = useApp();
    useSyncExternalStore(api.subscribe, api.getVersion);
    const key = uris.slice(0, 80).join(',');
    useEffect(() => {
        if (key) {
            api.askSaved(key.split(','));
        }
    }, [api, key]);
    return useCallback((uri: string) => api.isSaved(uri), [api]);
}

export interface Navigation {
    page: Page;
    canBack: boolean;
    canForward: boolean;
    push: (page: Page) => void;
    back: () => void;
    forward: () => void;
}

function isSame(a: Page, b: Page): boolean {
    return a.type === b.type && (a.type !== 'content' || b.type !== 'content' || a.uri === b.uri);
}

/**
 * The pages the user has seen, like the back and forward buttons of a browser
 *
 * @param start the first page
 */
export function useNavigation(start: Page): Navigation {
    const [state, setState] = useState({ pages: [start], index: 0 });
    const push = useCallback((page: Page) => {
        setState(old => {
            if (isSame(old.pages[old.index], page)) {
                return old;
            }
            const pages = [...old.pages.slice(0, old.index + 1), page].slice(-50);
            return { pages, index: pages.length - 1 };
        });
    }, []);
    const move = useCallback((by: number) => {
        setState(old => ({ ...old, index: Math.min(old.pages.length - 1, Math.max(0, old.index + by)) }));
    }, []);
    const back = useCallback(() => move(-1), [move]);
    const forward = useCallback(() => move(1), [move]);
    return {
        page: state.pages[state.index],
        canBack: state.index > 0,
        canForward: state.index < state.pages.length - 1,
        push,
        back,
        forward,
    };
}
