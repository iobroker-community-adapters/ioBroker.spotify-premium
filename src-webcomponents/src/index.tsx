/**
 * A player in the look of the Spotify app as a web component: `<iob-spotify-player>`.
 *
 * One module for every host - vis-2, devices, Aura, admin (`@iobroker/web-components`). Its manifest is a file of its
 * own (`spotify-player.json`, written by the build from `manifest.ts`), so a host loads this module only when it shows
 * the element. The host sets `socket` and `settings`, and if it has them `theme`, `editMode` and `dialogs`.
 *
 * What plays comes from the states of `spotify-premium.<n>.player`; pause, skip, volume, ... are written into them.
 * Library, search, queue and devices come from messages of the instance (`getLibrary`, `search`, ... - the message
 * `help` describes them). The element itself never talks to the API of Spotify, only the covers are loaded from there.
 *
 * React is not in the module: it comes from `lib/esm/react-19.js` beside `adapter/`, see `vite.config.ts`.
 */
import { createRoot, type Root } from 'react-dom/client';

import { defineWebComponent, IobWebComponent } from '@iobroker/web-components/element';

import { SpotifyApi } from './api';
import { App } from './App';
import {
    getInstance,
    LAYOUTS,
    PLAYER_STATES,
    TAG,
    type Background,
    type LayoutSetting,
    type PlayerCommand,
    type PlayerSettings,
} from './constants';
import type { Page, Shown } from './context';
import { getWord } from './i18n';
import { STYLES } from './styles';
import type { PlayerValues } from './usePlayer';

const START_PAGES = ['now', 'home', 'search', 'library', 'liked', 'queue'] as const;

/** Not `new URL(..., import.meta.url)` in one: Vite would put the picture into the module */
const MODULE_URL = import.meta.url;
const LOGO = new URL('../spotify-premium.png', MODULE_URL).href;

function createMount(shadow: ShadowRoot): { root: Root; mount: HTMLElement } {
    const style = document.createElement('style');
    style.textContent = STYLES;
    const mount = document.createElement('div');
    mount.className = 'mount';
    shadow.append(style, mount);
    return { root: createRoot(mount), mount };
}

class SpotifyPlayer extends IobWebComponent<PlayerSettings> {
    readonly #root: Root;
    readonly #mount: HTMLElement;
    #api: SpotifyApi | null = null;
    /** The library, the queue or the devices, opened by a layout that has no room for them */
    #dialog: { root: Root; element: HTMLElement; page: Page } | null = null;

    constructor() {
        super();
        const { root, mount } = createMount(this.attachShadow({ mode: 'open' }));
        this.#root = root;
        this.#mount = mount;
    }

    protected override getStateIds(settings: PlayerSettings): string[] {
        const instance = getInstance(settings.instance);
        return PLAYER_STATES.map(name => `${instance}.${name}`);
    }

    readonly #onCommand = (id: PlayerCommand, value: ioBroker.StateValue): void => {
        void this.setState(`${getInstance(this.settings.instance)}.${id}`, value);
    };

    readonly #onDialog = (page: Page): void => void this.#openDialog(page);

    async #openDialog(page: Page): Promise<void> {
        if (!this.socket || this.#dialog || this.editMode) {
            return;
        }
        const element = document.createElement('div');
        element.style.width = '100%';
        element.style.height = '100%';
        const { root } = createMount(element.attachShadow({ mode: 'open' }));
        this.#dialog = { root, element, page };
        this.render();
        const small = page.type === 'queue' || page.type === 'devices';
        const title =
            page.type === 'queue' || page.type === 'devices' ? getWord(this.systemLang, page.type) : 'Spotify';
        try {
            await this.openDialog({ element, title, width: small ? 420 : 1100, height: small ? 560 : 720 });
        } finally {
            this.#dialog = null;
            this.#api?.setPendingPlay(null);
            root.unmount();
        }
    }

    readonly #closeDialog = (): void => {
        this.#dialog?.element.dispatchEvent(new CustomEvent('iob-dialog-close', { bubbles: true, composed: true }));
    };

    #getValues(instance: string): PlayerValues {
        const state = (name: (typeof PLAYER_STATES)[number]): ioBroker.State | null =>
            this.states[`${instance}.${name}`] || null;
        const text = (name: (typeof PLAYER_STATES)[number]): string => {
            const val = state(name)?.val;
            return val === null || val === undefined ? '' : String(val);
        };
        const num = (name: (typeof PLAYER_STATES)[number]): number => Number(state(name)?.val) || 0;

        const trackId = text('player.trackId');
        const contextType = text('player.type');
        const isEpisode = contextType === 'show' || contextType === 'episode';
        const album = text('player.album');
        const artist = text('player.artistName');
        const contextName =
            contextType === 'playlist'
                ? text('player.playlist.name')
                : contextType === 'artist'
                  ? artist
                  : contextType === 'album' || contextType === 'show'
                    ? album
                    : '';
        const connection = state('info.connection');
        const progress = state('player.progressMs');
        return {
            ready: !!connection,
            // an instance whose states have not arrived yet is not shown as disconnected
            connected: connection ? !!connection.val : true,
            playing: !!state('player.isPlaying')?.val,
            trackId,
            uri: trackId ? `spotify:${isEpisode ? 'episode' : 'track'}:${trackId}` : '',
            title: text('player.trackName'),
            artist,
            album,
            image: text('player.albumImageUrl'),
            artistImage: text('player.artistImageUrl'),
            contextType,
            contextName,
            playlistId: contextType === 'playlist' ? text('player.playlist.id') : '',
            progressMs: Number(progress?.val) || 0,
            progressTs: progress?.ts || 0,
            durationMs: num('player.durationMs'),
            shuffle: !!state('player.shuffleBool')?.val,
            repeat: num('player.repeatMode'),
            volume: num('player.volume'),
            deviceId: text('player.device.id'),
            deviceName: text('player.device.name'),
            deviceType: text('player.device.type'),
        };
    }

    protected override render(): void {
        const { settings, socket } = this;
        if (!socket) {
            this.#root.render(null);
            return;
        }
        const instance = getInstance(settings.instance);
        if (!this.#api || this.#api.instance !== instance || this.#api.socket !== socket) {
            this.#api = new SpotifyApi(socket, instance);
        }
        const values = this.#getValues(instance);
        const shown: Shown = {
            volume: settings.showVolume !== false,
            modes: settings.showModes !== false,
            like: settings.showLike !== false,
            device: settings.showDevice !== false,
            browse: settings.browse !== false,
        };
        const layout = LAYOUTS.includes(settings.layout as LayoutSetting) ? (settings.layout as LayoutSetting) : 'auto';
        const background: Background =
            settings.background === 'dark' || settings.background === 'transparent' ? settings.background : 'cover';
        const start = START_PAGES.find(page => page === settings.startPage) || 'now';
        const common = {
            api: this.#api,
            values,
            lang: this.systemLang,
            accent: settings.accent || undefined,
            shown,
            device: settings.device?.trim() || undefined,
            editMode: this.editMode,
            logo: LOGO,
            onCommand: this.#onCommand,
        };
        // the text of a transparent player comes from the theme of the host
        this.#mount.dataset.theme = this.theme.type;
        this.#root.render(
            <App
                {...common}
                // another instance or start page: nothing of the old one stays
                key={`${instance}.${start}`}
                layout={layout}
                background={background}
                startPage={{ type: shown.browse ? start : 'now' }}
                onDialog={this.#onDialog}
            />,
        );
        this.#dialog?.root.render(
            <App
                {...common}
                layout="auto"
                background={background === 'transparent' ? 'dark' : background}
                startPage={this.#dialog.page}
                onClose={this.#closeDialog}
            />,
        );
    }
}

defineWebComponent(TAG, SpotifyPlayer);
