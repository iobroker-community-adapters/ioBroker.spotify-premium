/** The messages (sendTo) of the adapter the element uses, see `src/lib/help.ts` of the adapter */
import type { WebComponentSocket } from '@iobroker/web-components';

export type ItemType = 'track' | 'album' | 'artist' | 'playlist' | 'show' | 'episode' | 'audiobook';

export interface Item {
    type: ItemType;
    uri: string;
    id: string;
    name: string;
    artists?: string[];
    artistUris?: string[];
    album?: string;
    albumUri?: string;
    durationMs?: number;
    explicit?: boolean;
    releaseDate?: string;
    totalTracks?: number;
    owner?: string;
    publisher?: string;
    image?: string;
}

export interface ItemPage {
    items: Item[];
    total?: number;
    next: number | string | null;
}

export interface Content extends ItemPage {
    item?: Item;
    tracks?: Item[];
    restricted?: boolean;
}

export interface Queue {
    current: Item | null;
    items: Item[];
}

export interface Device {
    id: string;
    name: string;
    type: string;
    isActive: boolean;
    isRestricted: boolean;
    volume: number | null;
    supportsVolume: boolean;
}

export interface PlayRequest {
    uri?: string | string[];
    offset?: number | string;
    positionMs?: number;
    device?: string;
}

export type LibraryList = 'tracks' | 'albums' | 'artists' | 'shows' | 'recent' | 'topTracks' | 'topArtists';

/** How long the instance may take for an answer; it waits for Spotify and between its requests */
const TIMEOUT = 25000;
/** What can be liked, saved or followed */
const SAVABLE = ['track', 'album', 'episode', 'show', 'audiobook', 'artist'];
/** Spotify takes at most 40 URIs in one request */
const SAVED_MAX = 40;

/** An error the adapter answered with; `reason` as in its `help` */
export class ApiError extends Error {
    readonly reason: string;

    constructor(message: string, reason = '') {
        super(message);
        this.reason = reason;
    }
}

function getType(uri: string): string {
    return uri.split(':').at(-2) || '';
}

export function isSavable(uri: string): boolean {
    return SAVABLE.includes(getType(uri));
}

/**
 * The connection of one element to its instance: messages, what they answered last, and which songs are liked. The
 * element and its dialog share one.
 */
export class SpotifyApi {
    readonly instance: string;
    /** Grows when a song was added to the queue: the queue is asked again */
    queueRound = 0;
    /** Answers for pages the user comes back to */
    readonly pages = new Map<string, { ts: number; data: unknown }>();

    readonly #socket: WebComponentSocket;
    readonly #saved = new Map<string, boolean>();
    readonly #asked = new Set<string>();
    #toAsk: string[] = [];
    readonly #listeners = new Set<() => void>();
    #version = 0;
    #pendingPlay: PlayRequest | null = null;

    constructor(socket: WebComponentSocket, instance: string) {
        this.#socket = socket;
        this.instance = instance;
    }

    /** What waits for a device: the user pressed play while none was active */
    get pendingPlay(): PlayRequest | null {
        return this.#pendingPlay;
    }

    setPendingPlay(request: PlayRequest | null): void {
        this.#pendingPlay = request;
    }

    /** Remember an answer, the oldest ones are dropped */
    keepPage(key: string, data: unknown): void {
        this.pages.delete(key);
        this.pages.set(key, { ts: Date.now(), data });
        if (this.pages.size > 100) {
            this.pages.delete(this.pages.keys().next().value!);
        }
    }

    get socket(): WebComponentSocket {
        return this.#socket;
    }

    /**
     * Send a message to the instance
     *
     * @param command see `help` of the adapter
     * @param data the message
     */
    async call<T>(command: string, data?: unknown): Promise<T> {
        let timer: ReturnType<typeof setTimeout> | undefined;
        const timeout = new Promise<never>((_resolve, reject) => {
            timer = setTimeout(() => reject(new ApiError('Timeout', 'TIMEOUT')), TIMEOUT);
        });
        try {
            const answer = await Promise.race([
                this.#socket.sendTo<T & { error?: string; reason?: string }>(this.instance, command, data ?? {}),
                timeout,
            ]);
            if (!answer || answer.error) {
                throw new ApiError(answer?.error || 'No answer', answer?.reason);
            }
            return answer;
        } finally {
            clearTimeout(timer);
        }
    }

    /** For `useSyncExternalStore`: called when a like changes or arrives */
    readonly subscribe = (listener: () => void): (() => void) => {
        this.#listeners.add(listener);
        return () => this.#listeners.delete(listener);
    };

    readonly getVersion = (): number => this.#version;

    #changed(): void {
        this.#version++;
        this.#listeners.forEach(listener => listener());
    }

    queueChanged(): void {
        this.queueRound++;
        this.#changed();
    }

    isSaved(uri: string): boolean {
        return !!this.#saved.get(uri);
    }

    /** Ask once whether these are in the library. What is asked in the same moment goes into one message */
    askSaved(uris: string[]): void {
        const unknown = uris.filter(uri => isSavable(uri) && !this.#asked.has(uri));
        if (!unknown.length) {
            return;
        }
        unknown.forEach(uri => this.#asked.add(uri));
        if (!this.#toAsk.length) {
            setTimeout(() => {
                const all = this.#toAsk;
                this.#toAsk = [];
                for (let i = 0; i < all.length; i += SAVED_MAX) {
                    void this.#loadSaved(all.slice(i, i + SAVED_MAX));
                }
            }, 50);
        }
        this.#toAsk.push(...unknown);
    }

    async #loadSaved(uris: string[]): Promise<void> {
        try {
            const { saved } = await this.call<{ saved: Record<string, boolean> }>('isSaved', { uris });
            Object.entries(saved).forEach(([uri, value]) => this.#saved.set(uri, value));
            this.#changed();
        } catch (e) {
            // without the scope the answer stays the same until the element is loaded again
            if ((e as ApiError).reason !== 'INSUFFICIENT_SCOPE') {
                uris.forEach(uri => this.#asked.delete(uri));
            }
        }
    }

    /** Like, save or follow, or undo it: shown at once, taken back if Spotify refuses */
    async setSaved(uri: string, saved: boolean): Promise<void> {
        const before = this.isSaved(uri);
        this.#asked.add(uri);
        this.#saved.set(uri, saved);
        this.#changed();
        try {
            await this.call('setSaved', { uris: [uri], saved });
            for (const key of this.pages.keys()) {
                if (key.startsWith('library:')) {
                    this.pages.delete(key);
                }
            }
        } catch (e) {
            this.#saved.set(uri, before);
            this.#changed();
            throw e;
        }
    }
}
