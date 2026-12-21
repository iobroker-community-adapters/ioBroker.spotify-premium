/**
 * Helpers for the messages (sendTo) that show the account like the Spotify app does: the library, what is in a
 * playlist, an album, an artist or a show, the queue and the liked songs. Used by the web component
 * `<iob-spotify-player>`. Pure functions, so that they can be tested without Spotify.
 */
import { normalizeItem, parseSpotifyUri, type MessageError, type SearchItem, type SearchType } from './messages';

/** The lists of the message `getLibrary` */
export const LIBRARY_LISTS = ['tracks', 'albums', 'artists', 'shows', 'recent', 'topTracks', 'topArtists'] as const;
export type LibraryList = (typeof LIBRARY_LISTS)[number];

/** Spotify takes at most 40 URIs in one request of `/me/library` */
export const SAVED_URIS_MAX = 40;

/** What can be liked, saved or followed with the scopes the adapter asks for */
const SAVABLE_TYPES = ['track', 'album', 'episode', 'show', 'audiobook', 'artist'];
/** What the message `getContent` opens */
const CONTENT_TYPES = ['playlist', 'album', 'artist', 'show'];

const MINUTE = 60000;

export interface LibraryRequest {
    list?: string;
    limit?: number | string;
    /** number of the first entry; for artists the `next` of the last answer */
    offset?: number | string;
}

export interface ContentRequest {
    /** URI or link of a playlist, album, artist or show */
    uri?: string;
    limit?: number | string;
    offset?: number | string;
}

export interface SavedRequest {
    uri?: string;
    uris?: string | string[];
    /** setSaved: false removes; default true */
    saved?: boolean;
}

export interface ItemPage {
    items: SearchItem[];
    total?: number;
    /** `offset` of the next request, null at the end */
    next: number | string | null;
}

/** The answer of the message `getContent` */
export interface ContentAnswer extends ItemPage {
    /** the playlist, album, artist or show itself; on the first page only */
    item?: SearchItem;
    /** artist: some of the songs; on the first page only */
    tracks?: SearchItem[];
    /** Spotify does not show what is in this playlist, it can only be played */
    restricted?: boolean;
}

/** One GET request for a message */
export interface BrowseRequest {
    endpoint: string;
    /** OAuth scope Spotify needs for it, empty if none */
    scope: string;
    /** how long the answer is kept */
    ttlMs: number;
    limit: number;
    offset: number;
}

const LIBRARY: Record<
    LibraryList,
    { path: string; scope: string; type: SearchType; ttlMs: number; params?: Record<string, string> }
> = {
    tracks: { path: '/v1/me/tracks', scope: 'user-library-read', type: 'track', ttlMs: 5 * MINUTE },
    albums: { path: '/v1/me/albums', scope: 'user-library-read', type: 'album', ttlMs: 5 * MINUTE },
    shows: { path: '/v1/me/shows', scope: 'user-library-read', type: 'show', ttlMs: 5 * MINUTE },
    artists: {
        path: '/v1/me/following',
        scope: 'user-follow-read',
        type: 'artist',
        ttlMs: 5 * MINUTE,
        params: { type: 'artist' },
    },
    recent: {
        path: '/v1/me/player/recently-played',
        scope: 'user-read-recently-played',
        type: 'track',
        ttlMs: MINUTE,
    },
    topTracks: {
        path: '/v1/me/top/tracks',
        scope: 'user-top-read',
        type: 'track',
        ttlMs: 360 * MINUTE,
        params: { time_range: 'short_term' },
    },
    topArtists: {
        path: '/v1/me/top/artists',
        scope: 'user-top-read',
        type: 'artist',
        ttlMs: 360 * MINUTE,
        params: { time_range: 'short_term' },
    },
};

function toInt(value: unknown, min: number, max: number, def: number): number {
    const n = typeof value === 'number' ? value : typeof value === 'string' ? parseInt(value, 10) : NaN;
    return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
}

function query(params: Record<string, string>): string {
    return new URLSearchParams(params).toString();
}

function badRequest(error: string): MessageError {
    return { error, reason: 'BAD_REQUEST' };
}

/**
 * Requests that show something of the account or the catalog. A 403 for one of them means that Spotify does not give
 * this (no scope, not the own playlist), not that the connection is broken.
 *
 * @param endpoint path of the request
 */
export function isBrowseEndpoint(endpoint: string): boolean {
    return /^\/v1\/(search|artists|albums|shows|playlists|me\/(tracks|albums|following|shows|library|top|player\/(queue|recently-played)))([/?]|$)/.test(
        endpoint,
    );
}

/**
 * The request for the message `getLibrary`
 *
 * @param req list, limit, offset
 */
export function libraryRequest(
    req: LibraryRequest | null | undefined,
): (BrowseRequest & { list: LibraryList }) | MessageError {
    const list = req?.list as LibraryList;
    if (!LIBRARY_LISTS.includes(list)) {
        return badRequest(`Unknown list "${String(req?.list)}", known: ${LIBRARY_LISTS.join(', ')}`);
    }
    const { path, scope, ttlMs, params } = LIBRARY[list];
    const limit = toInt(req?.limit, 1, 50, 50);
    const all: Record<string, string> = { ...params, limit: String(limit) };
    let offset = 0;
    if (list === 'artists') {
        // Spotify pages this list with the ID of the last artist
        const after = typeof req?.offset === 'string' ? req.offset : '';
        if (/^[A-Za-z0-9]{10,}$/.test(after)) {
            all.after = after;
        }
    } else if (list !== 'recent') {
        offset = toInt(req?.offset, 0, 100000, 0);
        if (offset) {
            all.offset = String(offset);
        }
    }
    return { list, endpoint: `${path}?${query(all)}`, scope, ttlMs, limit, offset };
}

function toItems(list: unknown, read: (raw: any) => SearchItem | null): SearchItem[] {
    return Array.isArray(list) ? list.map(read).filter((item): item is SearchItem => !!item) : [];
}

function nextOffset(data: any, req: { limit: number; offset: number }): number | null {
    return data?.next ? req.offset + (typeof data.limit === 'number' ? data.limit : req.limit) : null;
}

/**
 * The answer of the message `getLibrary`
 *
 * @param req the request of `libraryRequest`
 * @param data the answer of Spotify
 */
export function normalizeLibrary(req: BrowseRequest & { list: LibraryList }, data: any): ItemPage {
    const type = LIBRARY[req.list].type;
    if (req.list === 'artists') {
        const page = data?.artists;
        return {
            items: toItems(page?.items, raw => normalizeItem('artist', raw)),
            total: typeof page?.total === 'number' ? page.total : undefined,
            next: (page?.next && page?.cursors?.after) || null,
        };
    }
    // saved items come as {added_at, track}, played ones as {played_at, track}, the top ones as they are
    const items = toItems(data?.items, raw => normalizeItem(type, raw?.[type] || raw));
    if (req.list === 'recent') {
        const seen = new Set<string>();
        return { items: items.filter(item => !seen.has(item.uri) && seen.add(item.uri)), next: null };
    }
    return {
        items,
        total: typeof data?.total === 'number' ? data.total : undefined,
        next: nextOffset(data, req),
    };
}

/** The requests for the message `getContent` */
export interface ContentRequests {
    type: 'playlist' | 'album' | 'artist' | 'show';
    uri: string;
    /** name, picture, ... - asked with the first page only */
    header: string;
    /** the tracks, episodes or albums in it */
    items: BrowseRequest;
}

/**
 * The requests for the message `getContent`: what is in a playlist, an album, an artist or a show
 *
 * @param req uri, limit, offset
 */
export function contentRequests(req: ContentRequest | null | undefined): ContentRequests | MessageError {
    const parsed = parseSpotifyUri(req?.uri);
    if (!parsed || !CONTENT_TYPES.includes(parsed.type)) {
        return badRequest(`Not the URI of a playlist, album, artist or show: ${String(req?.uri)}`);
    }
    const type = parsed.type as ContentRequests['type'];
    const offset = toInt(req?.offset, 0, 100000, 0);
    // Spotify gives at most 10 albums of an artist at once since February 2026
    const limit = toInt(req?.limit, 1, type === 'artist' ? 10 : 50, type === 'artist' ? 10 : 50);
    const params: Record<string, string> = { limit: String(limit) };
    if (offset) {
        params.offset = String(offset);
    }
    let path = `/v1/${type}s/${parsed.id}`;
    const header =
        type === 'playlist'
            ? `${path}?${query({ fields: 'id,uri,name,description,images,owner(id,display_name),items(total),tracks(total)' })}`
            : path;
    switch (type) {
        case 'playlist':
            path += '/items';
            params.additional_types = 'track,episode';
            break;
        case 'album':
            path += '/tracks';
            break;
        case 'artist':
            path += '/albums';
            params.include_groups = 'album,single';
            break;
        case 'show':
            path += '/episodes';
            break;
    }
    return {
        type,
        uri: `spotify:${type}:${parsed.id}`,
        header,
        items: {
            endpoint: `${path}?${query(params)}`,
            scope: type === 'playlist' ? 'playlist-read-private' : '',
            // an own playlist changes, the others hardly
            ttlMs: (type === 'playlist' ? 2 : 60) * MINUTE,
            limit,
            offset,
        },
    };
}

/**
 * The entries of a playlist, album, artist or show
 *
 * @param req the requests of `contentRequests`
 * @param data the answer of Spotify
 */
export function normalizeContentItems(req: ContentRequests, data: any): ItemPage {
    const read: Record<ContentRequests['type'], (raw: any) => SearchItem | null> = {
        // since February 2026 "item" instead of "track"
        playlist: raw => {
            const item = raw?.item || raw?.track;
            return normalizeItem(item?.type === 'episode' ? 'episode' : 'track', item);
        },
        album: raw => normalizeItem('track', raw),
        artist: raw => normalizeItem('album', raw),
        show: raw => normalizeItem('episode', raw),
    };
    return {
        items: toItems(data?.items, read[req.type]),
        total: typeof data?.total === 'number' ? data.total : undefined,
        next: nextOffset(data, req.items),
    };
}

/**
 * The queue: what plays now and what comes next
 *
 * @param data the answer of GET /v1/me/player/queue
 */
export function normalizeQueue(data: any): { current: SearchItem | null; items: SearchItem[] } {
    const read = (raw: any): SearchItem | null => normalizeItem(raw?.type === 'episode' ? 'episode' : 'track', raw);
    return { current: read(data?.currently_playing), items: toItems(data?.queue, read) };
}

/**
 * The URIs of the messages `isSaved` and `setSaved`
 *
 * @param req uri or uris
 */
export function savedUris(req: SavedRequest | null | undefined): string[] | MessageError {
    const list = Array.isArray(req?.uris) ? req.uris : [req?.uri || req?.uris].filter(Boolean);
    const uris: string[] = [];
    for (const entry of list) {
        const parsed = parseSpotifyUri(entry);
        if (!parsed || !SAVABLE_TYPES.includes(parsed.type)) {
            return badRequest(`Not the URI of a ${SAVABLE_TYPES.join(', ')}: ${String(entry)}`);
        }
        if (!uris.includes(parsed.uri)) {
            uris.push(parsed.uri);
        }
    }
    if (!uris.length) {
        return badRequest('Expected {uris: [...]}');
    }
    if (uris.length > SAVED_URIS_MAX) {
        return badRequest(`At most ${SAVED_URIS_MAX} URIs at once`);
    }
    return uris;
}

/**
 * The scopes Spotify needs to read or change the library for these URIs
 *
 * @param uris URIs of `savedUris`
 * @param change true to save or remove, false to look
 */
export function savedScopes(uris: string[], change: boolean): string[] {
    const access = change ? 'modify' : 'read';
    const scopes = uris.map(uri => (uri.includes(':artist:') ? `user-follow-${access}` : `user-library-${access}`));
    return [...new Set(scopes)];
}
