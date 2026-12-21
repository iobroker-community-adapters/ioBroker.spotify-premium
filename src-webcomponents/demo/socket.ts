/* eslint-disable class-methods-use-this -- the socket has more methods than this demo needs */
/** An ioBroker with an instance of the adapter that plays invented music */
import type { WebComponentSocket } from '@iobroker/web-components';

import type { Content, Device, Item, ItemPage, ItemType, LibraryList } from '../src/api';

export interface DemoOptions {
    /** The adapter was authorized before it asked for the library */
    noScope?: boolean;
    /** No device is active, nothing plays */
    idle?: boolean;
    offline?: boolean;
    lang?: ioBroker.Languages;
}

const ARTISTS = ['Paper Lanterns', 'Mira Holt', 'North Pier', 'The Quiet Engine', 'Lumen Fields', 'Oskar Vale'];
const ALBUMS = ['Tidal Rooms', 'Copper Sky', 'Slow Machines', 'Winter Atlas', 'Neon Garden', 'Half Light'];
const SONGS = [
    'Harbour Lights',
    'Glass Mountains',
    'A Very Long Song Title That Does Not Fit Into Any Small Player At All',
    'Undertow',
    'Second Sunrise',
    'Paper Boats',
    'Static Bloom',
    'Northbound',
    'Velvet Static',
    'Cinder and Snow',
    'Low Tide',
    'Afterglow',
];
const PLAYLISTS = [
    'Morning Coffee',
    'Deep Focus',
    'Road Trip',
    'Kitchen Dance',
    'Rainy Sunday',
    'Running',
    'Dinner with Friends',
    'Synthwave Nights',
    'Piano',
    'Summer 2026',
];

function cover(seed: number): string {
    const hue = (seed * 67) % 360;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="hsl(${hue} 60% 45%)"/><circle cx="${90 + ((seed * 31) % 120)}" cy="130" r="${50 + ((seed * 13) % 50)}" fill="hsl(${(hue + 40) % 360} 80% 70%)"/><path d="M0 ${200 + (seed % 5) * 10} Q150 ${140 + (seed % 7) * 12} 300 220 V300 H0Z" fill="hsl(${(hue + 320) % 360} 60% 25%)"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const id = (type: string, i: number): string => `${type}${String(i).padStart(3, '0')}`.padEnd(22, 'x');
const uri = (type: ItemType, i: number): string => `spotify:${type}:${id(type, i)}`;
const at = <T>(list: T[], i: number): T => list[i % list.length];

function track(i: number): Item {
    return {
        type: 'track',
        uri: uri('track', i),
        id: id('track', i),
        name: i < SONGS.length ? SONGS[i] : `${at(SONGS, i)} ${Math.floor(i / SONGS.length) + 1}`,
        artists: i % 4 === 1 ? [at(ARTISTS, i), at(ARTISTS, i + 1)] : [at(ARTISTS, i)],
        artistUris:
            i % 4 === 1 ? [uri('artist', i % 6), uri('artist', (i + 1) % 6)] : [uri('artist', i % ARTISTS.length)],
        album: at(ALBUMS, i),
        albumUri: uri('album', i % ALBUMS.length),
        durationMs: 150000 + ((i * 37) % 120) * 1000,
        explicit: i % 5 === 3,
        image: cover(i % ALBUMS.length),
    };
}
const album = (i: number): Item => ({
    type: 'album',
    uri: uri('album', i),
    id: id('album', i),
    name: at(ALBUMS, i),
    artists: [at(ARTISTS, i)],
    artistUris: [uri('artist', i % 6)],
    releaseDate: `${2026 - i}-03-1${i % 9}`,
    totalTracks: 12,
    image: cover(i),
});
const artist = (i: number): Item => ({
    type: 'artist',
    uri: uri('artist', i),
    id: id('artist', i),
    name: at(ARTISTS, i),
    image: cover(i + 20),
});
const playlist = (i: number): Item => ({
    type: 'playlist',
    uri: uri('playlist', i),
    id: id('playlist', i),
    name: at(PLAYLISTS, i),
    owner: 'Demo',
    totalTracks: 120,
    image: cover(i + 40),
});
const show = (i: number): Item => ({
    type: 'show',
    uri: uri('show', i),
    id: id('show', i),
    name: ['Workshop Talk', 'Night Science', 'Home and Code'][i % 3],
    publisher: 'Demo Radio',
    totalTracks: 60,
    image: cover(i + 60),
});
const episode = (i: number): Item => ({
    type: 'episode',
    uri: uri('episode', i),
    id: id('episode', i),
    name: `Episode ${60 - i}: ${at(SONGS, i)}`,
    album: 'Workshop Talk',
    albumUri: uri('show', 0),
    releaseDate: `2026-0${1 + (i % 9)}-12`,
    durationMs: 2400000 + i * 60000,
    image: cover(60),
});
const many = (count: number, make: (i: number) => Item, from = 0): Item[] =>
    Array.from({ length: count }, (_, i) => make(from + i));

function page(total: number, make: (i: number) => Item, limit: number, offset: number): ItemPage {
    const count = Math.max(0, Math.min(limit, total - offset));
    return { items: many(count, make, offset), total, next: offset + count < total ? offset + count : null };
}

const PREFIX = 'spotify-premium.0.';

interface Message {
    limit?: number;
    offset?: number | string;
    list?: LibraryList;
    uri?: string | string[];
    uris?: string[];
    type?: string;
    device?: string;
    saved?: boolean;
}

export class DemoSocket implements WebComponentSocket {
    systemLang: ioBroker.Languages;
    /** What the element sent, for a look in the console */
    readonly log: string[] = [];
    readonly #states: Record<string, ioBroker.State> = {};
    readonly #handlers = new Map<string, Set<ioBroker.StateChangeHandler>>();
    readonly #options: DemoOptions;
    readonly #saved = new Set<string>([uri('track', 0), uri('track', 3), uri('album', 1), uri('artist', 2)]);
    #queue = [track(2), track(3), track(4), track(5), track(6)];
    #current = track(0);
    #device = 'd1';

    constructor(options: DemoOptions) {
        this.#options = options;
        this.systemLang = options.lang || 'en';
        if (options.idle) {
            this.#device = '';
        }
        this.#set('info.connection', !options.offline);
        this.#set('player.shuffleBool', false);
        this.#set('player.repeatMode', 0);
        this.#set('player.volume', 42);
        this.#set('player.type', options.idle ? '' : 'playlist');
        this.#set('player.playlist.id', options.idle ? '' : id('playlist', 1));
        this.#set('player.playlist.name', options.idle ? '' : PLAYLISTS[1]);
        this.#writeDevice();
        if (options.idle) {
            this.#set('player.trackId', '');
            this.#set('player.isPlaying', false);
        } else {
            this.#show(this.#current, 48000);
            this.#set('player.isPlaying', true);
        }
        setInterval(() => {
            const position = Number(this.#states[`${PREFIX}player.progressMs`]?.val) || 0;
            if (this.#states[`${PREFIX}player.isPlaying`]?.val) {
                this.#set('player.progressMs', position + 1000);
            }
        }, 1000);
    }

    #devices(): Device[] {
        return [
            { id: 'd1', name: 'Living room', type: 'Speaker' },
            { id: 'd2', name: 'Office computer', type: 'Computer' },
            { id: 'd3', name: 'Phone', type: 'Smartphone' },
            { id: 'd4', name: 'Old radio', type: 'AVR', isRestricted: true },
        ].map(device => ({
            isRestricted: false,
            ...device,
            isActive: device.id === this.#device,
            volume: 42,
            supportsVolume: true,
        }));
    }

    #writeDevice(): void {
        const device = this.#devices().find(entry => entry.isActive);
        this.#set('player.device.id', device?.id || '');
        this.#set('player.device.name', device?.name || '');
        this.#set('player.device.type', device?.type || '');
    }

    #show(item: Item, position = 0): void {
        this.#current = item;
        this.#set('player.trackId', item.id);
        this.#set('player.trackName', item.name);
        this.#set('player.artistName', (item.artists || []).join(', '));
        this.#set('player.artistImageUrl', cover(20 + ARTISTS.indexOf(item.artists?.[0] || '')));
        this.#set('player.album', item.album || '');
        this.#set('player.albumImageUrl', item.image || '');
        this.#set('player.durationMs', item.durationMs || 0);
        this.#set('player.progressMs', position);
    }

    #set(name: string, val: ioBroker.StateValue): void {
        const full = PREFIX + name;
        const state = { val, ack: true, ts: Date.now(), lc: Date.now(), from: 'demo' } as ioBroker.State;
        this.#states[full] = state;
        this.#handlers.get(full)?.forEach(handler => void handler(full, state));
    }

    subscribeState(ids: string | string[], cb: ioBroker.StateChangeHandler): Promise<void> {
        for (const full of [ids].flat()) {
            this.#handlers.set(full, (this.#handlers.get(full) || new Set()).add(cb));
            void cb(full, this.#states[full] || null);
        }
        return Promise.resolve();
    }

    unsubscribeState(ids: string | string[], cb?: ioBroker.StateChangeHandler): void {
        for (const full of [ids].flat()) {
            if (cb) {
                this.#handlers.get(full)?.delete(cb);
            } else {
                this.#handlers.delete(full);
            }
        }
    }

    getState(full: string): Promise<ioBroker.State | null> {
        return Promise.resolve(this.#states[full] || null);
    }

    setState(full: string, val: ioBroker.StateValue | ioBroker.SettableState): Promise<void> {
        const value = (val && typeof val === 'object' ? (val as { val: ioBroker.StateValue }).val : val) ?? null;
        const name = full.slice(PREFIX.length);
        this.log.push(`${name} = ${String(value)}`);
        setTimeout(() => {
            if (name === 'player.pause') {
                this.#set('player.isPlaying', false);
            } else if (name === 'player.skipPlus') {
                this.#queue.push(this.#current);
                this.#show(this.#queue.shift()!);
            } else if (name === 'player.skipMinus') {
                this.#set('player.progressMs', 0);
            } else {
                this.#set(name, value);
            }
        }, 400);
        return Promise.resolve();
    }

    getObject(): Promise<null> {
        return Promise.resolve(null);
    }

    subscribeObject(): Promise<void> {
        return Promise.resolve();
    }

    unsubscribeObject(): Promise<void> {
        return Promise.resolve();
    }

    getHistory(): Promise<ioBroker.GetHistoryResult> {
        return Promise.resolve([]);
    }

    getObjectViewSystem<T extends ioBroker.ObjectType>(): Promise<Record<string, ioBroker.AnyObject & { type: T }>> {
        return Promise.resolve({});
    }

    async sendTo<T>(_instance: string, command: string, data?: unknown): Promise<T> {
        this.log.push(`${command} ${JSON.stringify(data)}`);
        await new Promise(resolve => setTimeout(resolve, 150));
        return this.#answer(command, data || {}) as T;
    }

    #answer(command: string, data: Message): unknown {
        const limit = Number(data.limit) || 50;
        const offset = Number(data.offset) || 0;
        const scope = { error: 'Insufficient client scope', reason: 'INSUFFICIENT_SCOPE', status: 403 };
        switch (command) {
            case 'getPlaylists':
                return {
                    playlists: many(PLAYLISTS.length, playlist).map(item => ({ ...item, tracksTotal: 120 })),
                };
            case 'getLibrary': {
                if (this.#options.noScope) {
                    return scope;
                }
                const lists: Record<LibraryList, ItemPage> = {
                    tracks: page(130, track, limit, offset),
                    albums: page(6, album, limit, offset),
                    artists: page(6, artist, limit, offset),
                    shows: page(3, show, limit, offset),
                    recent: page(12, i => [playlist, album, artist][i % 3](i), limit, offset),
                    topTracks: page(12, track, limit, offset),
                    topArtists: page(6, artist, limit, offset),
                };
                return lists[data.list!];
            }
            case 'getContent': {
                const [, type, key] = String(data.uri).split(':');
                const i = Number(/\d+/.exec(key)?.[0]);
                const answers: Record<string, () => Content> = {
                    playlist: () =>
                        i === 3
                            ? { item: playlist(i), items: [], total: 120, next: null, restricted: true }
                            : { item: playlist(i), ...page(120, track, limit, offset) },
                    album: () => ({
                        item: album(i),
                        ...page(
                            12,
                            n => ({ ...track(n), album: undefined, albumUri: undefined, image: undefined }),
                            50,
                            offset,
                        ),
                    }),
                    artist: () => ({ item: artist(i), ...page(6, album, 10, offset), tracks: many(5, track, i) }),
                    show: () => ({ item: show(i), ...page(60, episode, limit, offset) }),
                };
                return answers[type]?.() || { error: 'Not found', status: 404 };
            }
            case 'search': {
                const types = String(data.type).split(',');
                const make: Record<string, (i: number) => Item> = { track, album, artist, playlist, show, episode };
                return { items: types.flatMap(type => many(type === 'show' ? 3 : 10, make[type], offset)) };
            }
            case 'getQueue':
                return { current: this.#options.idle && !this.#device ? null : this.#current, items: this.#queue };
            case 'addToQueue':
                this.#queue.unshift(track(Number(/track(\d+)/.exec(String(data.uri))?.[1]) || 0));
                return { ok: true };
            case 'getDevices':
                return { devices: this.#devices() };
            case 'isSaved':
                if (this.#options.noScope) {
                    return scope;
                }
                return { saved: Object.fromEntries(data.uris!.map(key => [key, this.#saved.has(key)])) };
            case 'setSaved':
                if (this.#options.noScope) {
                    return scope;
                }
                data.uris!.forEach(key => (data.saved ? this.#saved.add(key) : this.#saved.delete(key)));
                return { ok: true, saved: data.saved };
            case 'play': {
                if (!this.#device && !data.device) {
                    return { error: 'No active device found', reason: 'NO_ACTIVE_DEVICE', status: 404 };
                }
                if (data.device) {
                    this.#device = data.device;
                    this.#writeDevice();
                }
                const wanted = String([data.offset || data.uri || ''].flat()[0]);
                const number = Number(/track(\d+)/.exec(wanted)?.[1] ?? NaN);
                if (data.uri) {
                    this.#show(track(Number.isNaN(number) ? 7 : number));
                    const [, type, key] = String(data.uri).split(':');
                    this.#set('player.type', Array.isArray(data.uri) ? 'track' : type);
                    this.#set('player.playlist.id', type === 'playlist' ? key : '');
                    this.#set('player.playlist.name', type === 'playlist' ? 'Playlist' : '');
                }
                this.#set('player.isPlaying', true);
                return { ok: true, device: this.#device };
            }
            default:
                return { error: `Unknown command ${command}` };
        }
    }
}
