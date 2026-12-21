/** The pages of the app: home, search, library, playlist / album / artist / podcast, queue and devices */
import { useCallback, useEffect, useState, useSyncExternalStore, type JSX } from 'react';

import type { Content, Device, Item, ItemPage, ItemType, LibraryList, Queue } from './api';
import { useApp, type PlayFrom } from './context';
import { Cover, IconButton, LikeButton, LikedCover, PlayButton, Volume } from './controls';
import { useCoverColor, useDebounced, useLoad, type Loaded } from './hooks';
import type { WordKey } from './i18n';
import { getDeviceIcon, Icon } from './icons';
import { Chips, formatDate, ItemCard, ListRow, LoadMore, Note, Shelf, Spinner, TrackRow, useIsCurrent } from './items';

/** The list of the message `getPlaylists` */
interface PlaylistInfo {
    uri: string;
    id: string;
    name: string;
    tracksTotal: number;
    image?: string;
}

function usePlaylists(): Loaded<Item[]> {
    const { api } = useApp();
    return useLoad(api, 'library:playlists', async () => {
        const { playlists } = await api.call<{ playlists: PlaylistInfo[] }>('getPlaylists', {});
        return playlists.map(({ uri, id, name, tracksTotal, image }) => ({
            type: 'playlist' as const,
            uri,
            id,
            name,
            totalTracks: tracksTotal,
            image,
        }));
    });
}

function useLibrary(list: LibraryList | null, limit = 50): Loaded<ItemPage> {
    const { api } = useApp();
    return useLoad(api, list && `library:${list}:${limit}`, () => api.call<ItemPage>('getLibrary', { list, limit }));
}

interface Paged<T extends ItemPage> {
    first: Loaded<T>;
    items: Item[];
    hasMore: boolean;
    loadMore: () => void;
}

/** A long list: the first page, and the next ones when the user scrolls to the end */
function usePaged<T extends ItemPage>(
    key: string | null,
    load: (offset: number | string | undefined) => Promise<T>,
): Paged<T> {
    const { api, toast, errorText } = useApp();
    const first = useLoad(api, key, () => load(undefined));
    const [more, setMore] = useState<{
        of: T | undefined;
        items: Item[];
        next: number | string | null;
        busy: boolean;
    } | null>(null);
    // the pages belong to this first one only
    const added = more && more.of === first.data ? more : null;
    const next = added ? added.next : (first.data?.next ?? null);
    const items = added ? [...(first.data?.items || []), ...added.items] : first.data?.items || [];

    const loadMore = (): void => {
        if (next === null || added?.busy || first.loading) {
            return;
        }
        const of = first.data;
        const before = added?.items || [];
        setMore({ of, items: before, next, busy: true });
        load(next).then(
            page => setMore({ of, items: [...before, ...page.items], next: page.next, busy: false }),
            error => {
                toast(errorText(error));
                setMore({ of, items: before, next: null, busy: false });
            },
        );
    };
    return { first, items, hasMore: next !== null, loadMore };
}

export function HomePage(): JSX.Element {
    const { word, open, playItem, player } = useApp();
    const isCurrent = useIsCurrent();
    const playlists = usePlaylists();
    const recent = useLibrary('recent');
    const topArtists = useLibrary('topArtists', 20);
    const topTracks = useLibrary('topTracks', 20);
    const albums = useLibrary('albums', 20);
    const shows = useLibrary('shows', 20);
    const hour = new Date().getHours();
    const greeting = hour >= 5 && hour < 12 ? 'goodMorning' : hour >= 12 && hour < 18 ? 'goodAfternoon' : 'goodEvening';
    const needsAccess = [recent, topArtists, topTracks, albums].some(
        list => list.error?.reason === 'INSUFFICIENT_SCOPE',
    );
    const failed = [playlists, recent, topArtists].find(
        list => list.error && list.error.reason !== 'INSUFFICIENT_SCOPE',
    );
    const loading = [recent, topArtists, topTracks, albums, shows].some(list => list.loading && !list.data);

    return (
        <div className="page home">
            <h1>{word(greeting)}</h1>
            <div className="shortcuts">
                <div
                    className="shortcut"
                    role="button"
                    tabIndex={0}
                    onClick={() => open({ type: 'liked' })}
                    onKeyDown={event => event.key === 'Enter' && open({ type: 'liked' })}
                >
                    <LikedCover />
                    <span className="name">{word('likedSongs')}</span>
                </div>
                {playlists.data?.slice(0, 7).map(item => {
                    const show = (): void => open({ type: 'content', uri: item.uri, item });
                    const current = isCurrent(item);
                    return (
                        <div
                            key={item.uri}
                            className={`shortcut${current ? ' current' : ''}`}
                            role="button"
                            tabIndex={0}
                            title={item.name}
                            onClick={show}
                            onKeyDown={event => event.key === 'Enter' && event.target === event.currentTarget && show()}
                        >
                            <Cover image={item.image} />
                            <span className="name">{item.name}</span>
                            {current ? null : (
                                <PlayButton
                                    accent
                                    playing={false}
                                    label={`${word('play')}: ${item.name}`}
                                    onClick={() => playItem(item)}
                                />
                            )}
                            {current ? <span className={`now${player.values.playing ? ' playing' : ''}`} /> : null}
                        </div>
                    );
                })}
            </div>
            {needsAccess ? <Note>{word('needsAccess')}</Note> : null}
            {failed ? (
                <Note
                    error={failed.error}
                    onRetry={failed.reload}
                />
            ) : null}
            <Shelf
                title={word('recent')}
                items={recent.data?.items}
            />
            <Shelf
                title={word('topArtists')}
                items={topArtists.data?.items}
            />
            <Shelf
                title={word('topTracks')}
                items={topTracks.data?.items}
                list
            />
            <Shelf
                title={word('yourAlbums')}
                items={albums.data?.items}
            />
            <Shelf
                title={word('yourPlaylists')}
                items={playlists.data?.slice(0, 20)}
            />
            <Shelf
                title={word('yourShows')}
                items={shows.data?.items}
            />
            {loading ? <Spinner /> : null}
        </div>
    );
}

type SearchFilter = 'all' | 'track' | 'artist' | 'album' | 'playlist' | 'show' | 'episode';

const SEARCH_FILTERS: { value: SearchFilter; word: WordKey }[] = [
    { value: 'all', word: 'all' },
    { value: 'track', word: 'songs' },
    { value: 'artist', word: 'artists' },
    { value: 'album', word: 'albums' },
    { value: 'playlist', word: 'playlists' },
    { value: 'show', word: 'podcasts' },
    { value: 'episode', word: 'episodes' },
];
/** Spotify gives at most 10 results at once */
const SEARCH_LIMIT = 10;

function readRecent(key: string): string[] {
    try {
        const list: unknown = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(list) ? list.filter(text => typeof text === 'string') : [];
    } catch {
        return [];
    }
}

function writeRecent(key: string, list: string[]): void {
    try {
        localStorage.setItem(key, JSON.stringify(list));
    } catch {
        // no storage: the list is gone with the page
    }
}

/** The field to type what to search */
export function SearchField({
    value,
    onChange,
    onFocus,
    autoFocus,
}: {
    value: string;
    onChange: (value: string) => void;
    onFocus?: () => void;
    autoFocus?: boolean;
}): JSX.Element {
    const { word } = useApp();
    return (
        <label className="search-field">
            <Icon name="search" />
            <input
                type="text"
                value={value}
                placeholder={word('searchHint')}
                aria-label={word('search')}
                autoFocus={autoFocus}
                spellCheck={false}
                onFocus={onFocus}
                onChange={event => onChange(event.currentTarget.value)}
            />
            {value ? (
                <IconButton
                    icon="close"
                    label={word('clear')}
                    onClick={() => onChange('')}
                />
            ) : null}
        </label>
    );
}

export function SearchPage({ query, onQuery }: { query: string; onQuery: (query: string) => void }): JSX.Element {
    const { api, word } = useApp();
    const [filter, setFilter] = useState<SearchFilter>('all');
    const text = useDebounced(query.trim(), 400);
    const ready = text.length > 1;
    const storage = `iob-spotify.${api.instance}.search`;
    const [recent, setRecent] = useState(() => readRecent(storage));

    const load = async (offset: number | string | undefined): Promise<ItemPage> => {
        const all = filter === 'all';
        const { items } = await api.call<{ items: Item[] }>('search', {
            query: text,
            type: all ? 'track,artist,album,playlist,show,episode' : filter,
            limit: SEARCH_LIMIT,
            offset: offset || 0,
        });
        const next = Number(offset || 0) + SEARCH_LIMIT;
        return { items, next: !all && items.length === SEARCH_LIMIT && next < 1000 ? next : null };
    };
    const { first, items, hasMore, loadMore } = usePaged(ready ? `search:${filter}:${text}` : null, load);

    const remember = useCallback(() => {
        const list = [text, ...readRecent(storage).filter(entry => entry.toLowerCase() !== text.toLowerCase())];
        writeRecent(storage, list.slice(0, 10));
        setRecent(list.slice(0, 10));
    }, [text, storage]);

    if (!ready) {
        return (
            <div className="page search">
                {recent.length ? (
                    <>
                        <div className="heading">
                            <h2>{word('recentSearches')}</h2>
                            <button
                                type="button"
                                className="text-button"
                                onClick={() => {
                                    writeRecent(storage, []);
                                    setRecent([]);
                                }}
                            >
                                {word('clear')}
                            </button>
                        </div>
                        <div className="chips wrap">
                            {recent.map(entry => (
                                <button
                                    key={entry}
                                    type="button"
                                    onClick={() => onQuery(entry)}
                                >
                                    {entry}
                                </button>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="empty">
                        <Icon name="search" />
                        <span>{word('searchHint')}</span>
                    </div>
                )}
            </div>
        );
    }

    const of = (type: ItemType): Item[] => items.filter(item => item.type === type);
    const songs = of('track');
    // the artist if the name is what was typed, else the best song
    const wanted = text.toLowerCase();
    const top = items.find(item => item.type === 'artist' && item.name.toLowerCase() === wanted) || items[0];
    const list = filter === 'track' || filter === 'episode';
    return (
        <div className="page search">
            <Chips
                value={filter}
                options={SEARCH_FILTERS.map(option => ({ value: option.value, label: word(option.word) }))}
                onChange={setFilter}
            />
            {first.error ? (
                <Note
                    error={first.error}
                    onRetry={first.reload}
                />
            ) : null}
            {first.loading && !items.length ? <Spinner /> : null}
            {!first.loading && !first.error && !items.length ? <Note>{word('nothingFound')}</Note> : null}
            <div onClickCapture={remember}>
                {filter === 'all' && items.length ? (
                    <>
                        <div className="top">
                            <section className="top-result">
                                <h2>{word('topResult')}</h2>
                                <ItemCard item={top} />
                            </section>
                            {songs.length ? (
                                <section>
                                    <h2>{word('songs')}</h2>
                                    {songs.slice(0, 4).map(item => (
                                        <TrackRow
                                            key={item.uri}
                                            item={item}
                                            from={{}}
                                        />
                                    ))}
                                </section>
                            ) : null}
                        </div>
                        <Shelf
                            title={word('artists')}
                            items={of('artist')}
                        />
                        <Shelf
                            title={word('albums')}
                            items={of('album')}
                        />
                        <Shelf
                            title={word('playlists')}
                            items={of('playlist')}
                        />
                        <Shelf
                            title={word('podcasts')}
                            items={of('show')}
                        />
                        <Shelf
                            title={word('episodes')}
                            items={of('episode')}
                        />
                    </>
                ) : null}
                {filter !== 'all' && list
                    ? items.map((item, i) => (
                          <TrackRow
                              key={`${i}.${item.uri}`}
                              item={item}
                              from={{}}
                              showAlbum
                          />
                      ))
                    : null}
                {filter !== 'all' && !list ? (
                    <div className="grid">
                        {items.map((item, i) => (
                            <ItemCard
                                key={`${i}.${item.uri}`}
                                item={item}
                            />
                        ))}
                    </div>
                ) : null}
            </div>
            {hasMore ? <LoadMore onVisible={loadMore} /> : null}
        </div>
    );
}

type LibraryFilter = 'playlists' | 'albums' | 'artists' | 'shows';

/** The library: a page on the phone, the column on the left in the desktop app */
export function Library({ narrow }: { narrow?: boolean }): JSX.Element {
    const { api, word } = useApp();
    const [filter, setFilter] = useState<LibraryFilter>('playlists');
    const [search, setSearch] = useState('');
    const playlists = usePlaylists();
    const { first, items, hasMore, loadMore } = usePaged(
        filter === 'playlists' ? null : `library:${filter}:50`,
        offset => api.call<ItemPage>('getLibrary', { list: filter, limit: 50, offset }),
    );
    const shown = filter === 'playlists' ? playlists.data || [] : items;
    const wanted = narrow ? '' : search.trim().toLowerCase();
    const found = wanted
        ? shown.filter(item => `${item.name} ${item.artists?.join(' ') || ''}`.toLowerCase().includes(wanted))
        : shown;
    const state = filter === 'playlists' ? playlists : first;
    return (
        <div className="library">
            {narrow ? null : (
                <>
                    <Chips
                        value={filter}
                        options={[
                            { value: 'playlists', label: word('playlists') },
                            { value: 'albums', label: word('albums') },
                            { value: 'artists', label: word('artists') },
                            { value: 'shows', label: word('podcasts') },
                        ]}
                        onChange={setFilter}
                    />
                    <label className="filter">
                        <Icon name="search" />
                        <input
                            type="text"
                            value={search}
                            placeholder={word('searchLibrary')}
                            aria-label={word('searchLibrary')}
                            spellCheck={false}
                            onChange={event => setSearch(event.currentTarget.value)}
                        />
                    </label>
                </>
            )}
            <div className="list">
                {filter === 'playlists' && !wanted ? <ListRow liked /> : null}
                {found.map(item => (
                    <ListRow
                        key={item.uri}
                        item={item}
                    />
                ))}
                {state.error ? (
                    <Note
                        error={state.error}
                        onRetry={state.reload}
                    />
                ) : null}
                {state.loading && !shown.length ? <Spinner /> : null}
                {!state.loading && !state.error && !found.length ? <Note>{word('nothingFound')}</Note> : null}
                {filter !== 'playlists' && hasMore ? <LoadMore onVisible={loadMore} /> : null}
            </div>
        </div>
    );
}

/** The number of songs, year, owner, ... below the name */
function useMeta(item: Item | undefined, total: number | undefined): string {
    const { word, lang } = useApp();
    if (!item) {
        return '';
    }
    const count = total ?? item.totalTracks;
    return [
        item.owner || item.artists?.join(', ') || item.publisher,
        item.type === 'album' && item.releaseDate ? formatDate(item.releaseDate.slice(0, 4), lang) : '',
        count && item.type !== 'artist' ? word(item.type === 'show' ? 'count_episodes' : 'count_songs', count) : '',
    ]
        .filter(Boolean)
        .join(' • ');
}

function TableHead({ album }: { album?: boolean }): JSX.Element {
    const { word } = useApp();
    return (
        <div className="row head">
            <span className="number">#</span>
            <span className="texts">{word('title')}</span>
            {album ? <span className="album">{word('type_album')}</span> : null}
            <span className="length">{word('duration')}</span>
        </div>
    );
}

/** The songs the user has liked */
export function LikedPage(): JSX.Element {
    const { api, word, play, player, togglePlay } = useApp();
    const { first, items, hasMore, loadMore } = usePaged('library:tracks:50', offset =>
        api.call<ItemPage>('getLibrary', { list: 'tracks', limit: 50, offset }),
    );
    const current = player.values.contextType === 'collection';
    const total = first.data?.total;
    return (
        <div
            className="page content"
            style={{ '--page-color': '#4a37a8' } as React.CSSProperties}
        >
            <header>
                <LikedCover />
                <div className="about">
                    <span className="kind">{word('type_playlist')}</span>
                    <h1>{word('likedSongs')}</h1>
                    <span className="meta">{total ? word('count_songs', total) : ''}</span>
                </div>
            </header>
            {items.length ? (
                <div className="actions">
                    <PlayButton
                        accent
                        playing={current && player.values.playing}
                        onClick={() =>
                            current ? togglePlay() : void play({ uri: items.slice(0, 50).map(item => item.uri) })
                        }
                    />
                    <ShuffleButton />
                </div>
            ) : null}
            {first.error ? (
                <Note
                    error={first.error}
                    onRetry={first.reload}
                />
            ) : null}
            {first.loading && !items.length ? <Spinner /> : null}
            {items.length ? <TableHead album /> : null}
            {items.map((item, i) => (
                <TrackRow
                    key={`${i}.${item.uri}`}
                    item={item}
                    index={i + 1}
                    from={{ list: items }}
                    showAlbum
                />
            ))}
            {hasMore ? <LoadMore onVisible={loadMore} /> : null}
        </div>
    );
}

function ShuffleButton(): JSX.Element | null {
    const { player, command, word, shown } = useApp();
    if (!shown.modes) {
        return null;
    }
    const { shuffle } = player.values;
    return (
        <IconButton
            icon="shuffle"
            className="big"
            label={word('shuffle')}
            active={shuffle}
            dot
            onClick={() => {
                player.expect('shuffle', !shuffle);
                command('player.shuffleBool', !shuffle);
            }}
        />
    );
}

/** A playlist, an album, an artist or a podcast */
export function ContentPage({ uri, item: known }: { uri: string; item?: Item }): JSX.Element {
    const { api, word, player, playItem, togglePlay, openMenu } = useApp();
    const isCurrent = useIsCurrent();
    const { first, items, hasMore, loadMore } = usePaged<Content>(`content:${uri}`, offset =>
        api.call<Content>('getContent', { uri, offset }),
    );
    const item = first.data?.item || known;
    const type = (uri.split(':').at(-2) || 'playlist') as ItemType;
    const color = useCoverColor(item?.image);
    const meta = useMeta(item, first.data?.total);
    const current = !!item && isCurrent(item);
    const popular = first.data?.tracks || [];
    // the songs of an album come without its name and picture
    const tracks =
        type === 'album' && item
            ? items.map(track => ({ ...track, album: item.name, albumUri: uri, image: item.image }))
            : items;
    // Spotify starts albums and playlists at a certain track only, a podcast is played as a list of its episodes
    const from: PlayFrom = type === 'show' ? { list: tracks } : { uri };

    return (
        <div
            className={`page content ${type}`}
            style={{ '--page-color': color || '#535353' } as React.CSSProperties}
        >
            <header>
                <Cover
                    image={item?.image}
                    round={type === 'artist'}
                    icon={type === 'artist' ? 'artist' : 'music'}
                />
                <div className="about">
                    <span className="kind">{word(`type_${type}`)}</span>
                    <h1 title={item?.name}>{item?.name || ' '}</h1>
                    <span className="meta">{meta}</span>
                </div>
            </header>
            {item ? (
                <div className="actions">
                    <PlayButton
                        accent
                        playing={current && player.values.playing}
                        onClick={() => (current ? togglePlay() : playItem(item))}
                    />
                    <ShuffleButton />
                    {type === 'artist' ? (
                        <FollowButton uri={uri} />
                    ) : (
                        <LikeButton
                            uri={uri}
                            className="big"
                        />
                    )}
                    <IconButton
                        icon="more"
                        className="big"
                        label={word('more')}
                        onClick={event => openMenu(item, event)}
                    />
                </div>
            ) : null}
            {first.error ? (
                <Note
                    error={first.error}
                    onRetry={first.reload}
                />
            ) : null}
            {first.data?.restricted ? <Note>{word('restrictedPlaylist')}</Note> : null}
            {first.loading && !first.data ? <Spinner /> : null}
            {type === 'artist' ? (
                <>
                    {popular.length ? <h2>{word('popular')}</h2> : null}
                    {popular.map((track, i) => (
                        <TrackRow
                            key={track.uri}
                            item={track}
                            index={i + 1}
                            from={{ list: popular }}
                            showAlbum
                        />
                    ))}
                    {items.length ? <h2>{word('discography')}</h2> : null}
                    <div className="grid">
                        {items.map((album, i) => (
                            <ItemCard
                                key={`${i}.${album.uri}`}
                                item={album}
                            />
                        ))}
                    </div>
                </>
            ) : (
                <>
                    {tracks.length && type !== 'show' ? <TableHead album={type === 'playlist'} /> : null}
                    {tracks.map((track, i) => (
                        <TrackRow
                            key={`${i}.${track.uri}`}
                            item={track}
                            index={type === 'show' ? undefined : i + 1}
                            showCover={type !== 'album'}
                            showAlbum={type === 'playlist'}
                            from={from}
                        />
                    ))}
                </>
            )}
            {hasMore ? <LoadMore onVisible={loadMore} /> : null}
        </div>
    );
}

function FollowButton({ uri }: { uri: string }): JSX.Element | null {
    const { api, word, toggleSaved, shown } = useApp();
    useSyncExternalStore(api.subscribe, api.getVersion);
    useEffect(() => api.askSaved([uri]), [api, uri]);
    if (!shown.like) {
        return null;
    }
    return (
        <button
            type="button"
            className="pill outlined"
            onClick={() => toggleSaved(uri)}
        >
            {word(api.isSaved(uri) ? 'following' : 'follow')}
        </button>
    );
}

/** What plays now and what comes next */
export function QueuePage(): JSX.Element {
    const { api, word, player } = useApp();
    // a song that was added makes it another queue
    useSyncExternalStore(api.subscribe, api.getVersion);
    const { trackId, contextType, playlistId } = player.values;
    const queue = useLoad(api, `queue:${api.queueRound}:${trackId}`, () => api.call<Queue>('getQueue', {}));
    const from: PlayFrom = contextType === 'playlist' && playlistId ? { uri: `spotify:playlist:${playlistId}` } : {};
    const { data } = queue;
    return (
        <div className="page queue">
            {data?.current ? (
                <>
                    <h3>{word('nowPlaying')}</h3>
                    <TrackRow
                        item={data.current}
                        from={from}
                    />
                </>
            ) : null}
            {data?.items.length ? (
                <>
                    <h3>{word('nextUp')}</h3>
                    {data.items.map((item, i) => (
                        <TrackRow
                            key={`${i}.${item.uri}`}
                            item={item}
                            from={from}
                        />
                    ))}
                </>
            ) : null}
            {queue.error ? (
                <Note
                    error={queue.error}
                    onRetry={queue.reload}
                />
            ) : null}
            {queue.loading && !data ? <Spinner /> : null}
            {!queue.loading && !queue.error && !data?.items.length ? <Note>{word('queueEmpty')}</Note> : null}
        </div>
    );
}

/** The devices of Spotify Connect: a click moves the playback there */
export function DevicesPage({ onChosen }: { onChosen: () => void }): JSX.Element {
    const { api, word, play } = useApp();
    const [busy, setBusy] = useState('');
    // always asked anew: a device is known only while it is on
    const [key] = useState(() => `devices:${Date.now()}`);
    const { data, error, loading, reload } = useLoad(api, key, () => api.call<{ devices: Device[] }>('getDevices', {}));

    const choose = async (device: Device): Promise<void> => {
        setBusy(device.id);
        const pending = api.pendingPlay;
        const done = await play({ ...pending, device: device.id });
        setBusy('');
        if (done) {
            api.setPendingPlay(null);
            onChosen();
        }
    };

    const devices = [...(data?.devices || [])].sort((a, b) => Number(b.isActive) - Number(a.isActive));
    return (
        <div className="page devices">
            {api.pendingPlay ? <Note>{word('chooseDevice')}</Note> : null}
            {devices.map(device => (
                <button
                    key={device.id}
                    type="button"
                    className={`row device${device.isActive ? ' current' : ''}`}
                    disabled={device.isRestricted || !!busy}
                    onClick={() => void choose(device)}
                >
                    <Icon name={getDeviceIcon(device.type)} />
                    <span className="texts">
                        <span className="name">{device.name}</span>
                        <span className="second">
                            {device.isRestricted ? word('notControllable') : device.type || ' '}
                        </span>
                    </span>
                    {busy === device.id ? <Spinner /> : null}
                </button>
            ))}
            {error ? (
                <Note
                    error={error}
                    onRetry={reload}
                />
            ) : null}
            {loading && !devices.length ? <Spinner /> : null}
            {!loading && !error && !devices.length ? <Note>{word('noDevices')}</Note> : null}
            {loading ? null : (
                <button
                    type="button"
                    className="pill outlined"
                    onClick={reload}
                >
                    {word('refresh')}
                </button>
            )}
            <Volume />
        </div>
    );
}
