/** Rows, cards and shelves of the pages */
import { useEffect, useRef, type JSX, type ReactNode } from 'react';

import type { ApiError, Item } from './api';
import { formatTime } from './constants';
import { useApp, type PlayFrom } from './context';
import { Cover, Equalizer, IconButton, LikeButton, LikedCover, PlayButton } from './controls';
import { Icon, type IconName } from './icons';

const PLACEHOLDER: Partial<Record<Item['type'], IconName>> = { artist: 'artist' };

/** What stands below the name: "Album • Artist", "Playlist • 34 songs", ... */
export function useSubtitle(): (item: Item, withType?: boolean) => string {
    const { word } = useApp();
    return (item, withType = true) => {
        const parts: (string | undefined)[] = [];
        if (withType || item.type === 'artist') {
            parts.push(word(`type_${item.type}`));
        }
        switch (item.type) {
            case 'track':
            case 'album':
            case 'audiobook':
                parts.push(item.artists?.join(', '));
                break;
            case 'playlist':
                parts.push(item.owner || (item.totalTracks ? word('count_songs', item.totalTracks) : ''));
                break;
            case 'show':
                parts.push(item.publisher);
                break;
            case 'episode':
                parts.push(item.album);
                break;
        }
        return parts.filter(Boolean).join(' • ');
    };
}

/** True if this playlist, album, ... is what plays now */
export function useIsCurrent(): (item: Item) => boolean {
    const { player } = useApp();
    const { uri, contextType, contextName, playlistId } = player.values;
    return item => {
        if (item.type === 'track' || item.type === 'episode') {
            return !!uri && item.uri === uri;
        }
        if (item.type !== contextType) {
            return false;
        }
        if (item.type === 'playlist') {
            return item.id === playlistId;
        }
        // the states know the name only; those of several artists stand in one text
        return item.type === 'artist' ? contextName.split(', ')[0] === item.name : contextName === item.name;
    };
}

interface TrackRowProps {
    item: Item;
    from: PlayFrom;
    /** Number in front; without it the cover */
    index?: number;
    showCover?: boolean;
    showAlbum?: boolean;
}

/** One song or episode of a list */
export function TrackRow({ item, from, index, showCover = true, showAlbum }: TrackRowProps): JSX.Element {
    const { player, playItem, togglePlay, openMenu, open, lang, word } = useApp();
    const current = useIsCurrent()(item);
    const playing = current && player.values.playing;
    const start = (): void => (current ? togglePlay() : playItem(item, from));
    const episode = item.type === 'episode';
    const second = episode
        ? [item.releaseDate && formatDate(item.releaseDate, lang), item.album].filter(Boolean).join(' • ')
        : item.artists?.join(', ');
    return (
        <div
            className={`row track${current ? ' current' : ''}`}
            role="button"
            tabIndex={0}
            onClick={start}
            onKeyDown={event => event.key === 'Enter' && event.target === event.currentTarget && start()}
            onContextMenu={event => {
                event.preventDefault();
                openMenu(item, event);
            }}
        >
            {index !== undefined ? (
                <span className="number">
                    {playing ? <Equalizer playing /> : <span className="digits">{index}</span>}
                    <Icon name={playing ? 'pause' : 'play'} />
                </span>
            ) : null}
            {showCover ? <Cover image={item.image} /> : null}
            <span className="texts">
                <span
                    className="name"
                    title={item.name}
                >
                    {item.name}
                </span>
                <span className="second">
                    {item.explicit ? <span className="explicit">E</span> : null}
                    {index === undefined && playing ? <Equalizer playing /> : null}
                    {second}
                </span>
            </span>
            {showAlbum ? (
                <span className="album">
                    {item.albumUri ? (
                        <span
                            className="link"
                            onClick={event => {
                                event.stopPropagation();
                                open({ type: 'content', uri: item.albumUri! });
                            }}
                        >
                            {item.album}
                        </span>
                    ) : (
                        item.album
                    )}
                </span>
            ) : null}
            <LikeButton uri={item.uri} />
            <span className="length">{item.durationMs ? formatTime(item.durationMs) : ''}</span>
            <IconButton
                icon="more"
                className="menu-button"
                label={word('more')}
                onClick={event => {
                    event.stopPropagation();
                    openMenu(item, event);
                }}
            />
        </div>
    );
}

/** One playlist, album, artist or podcast of a list */
export function ListRow({ item, liked }: { item?: Item; liked?: boolean }): JSX.Element {
    const { open, openMenu, player, word } = useApp();
    const subtitle = useSubtitle();
    const isCurrent = useIsCurrent();
    const current = item ? isCurrent(item) : player.values.contextType === 'collection';
    const show = (): void => open(item ? { type: 'content', uri: item.uri, item } : { type: 'liked' });
    return (
        <div
            className={`row${current ? ' current' : ''}`}
            role="button"
            tabIndex={0}
            title={item?.name || word('likedSongs')}
            onClick={show}
            onKeyDown={event => event.key === 'Enter' && show()}
            onContextMenu={event => {
                event.preventDefault();
                if (item) {
                    openMenu(item, event);
                }
            }}
        >
            {liked || !item ? (
                <LikedCover />
            ) : (
                <Cover
                    image={item.image}
                    round={item.type === 'artist'}
                    icon={PLACEHOLDER[item.type]}
                />
            )}
            <span className="texts">
                <span className="name">{item?.name || word('likedSongs')}</span>
                <span className="second">{item ? subtitle(item) : word('type_playlist')}</span>
            </span>
            {current ? <Equalizer playing={player.values.playing} /> : null}
        </div>
    );
}

/** A picture with its name below; the play button stands beside the name, not on the picture */
export function ItemCard({ item, from }: { item: Item; from?: PlayFrom }): JSX.Element {
    const { open, playItem, togglePlay, openMenu, player } = useApp();
    const subtitle = useSubtitle();
    const current = useIsCurrent()(item);
    const song = item.type === 'track' || item.type === 'episode';
    const play = (): void => (current ? togglePlay() : playItem(item, from));
    const show = (): void => (song ? play() : open({ type: 'content', uri: item.uri, item }));
    return (
        <div
            className={`item-card${current ? ' current' : ''}`}
            role="button"
            tabIndex={0}
            title={item.name}
            onClick={show}
            onKeyDown={event => event.key === 'Enter' && event.target === event.currentTarget && show()}
            onContextMenu={event => {
                event.preventDefault();
                openMenu(item, event);
            }}
        >
            <Cover
                image={item.image}
                round={item.type === 'artist'}
                icon={PLACEHOLDER[item.type]}
            />
            <div className="below">
                <span className="texts">
                    <span className="name">{item.name}</span>
                    <span className="second">
                        {item.type === 'album' && item.releaseDate
                            ? [item.releaseDate.slice(0, 4), item.artists?.join(', ')].filter(Boolean).join(' • ')
                            : subtitle(item, false)}
                    </span>
                </span>
                <PlayButton
                    accent
                    playing={current && player.values.playing}
                    onClick={play}
                />
            </div>
        </div>
    );
}

/** A title and cards in one row to scroll */
export function Shelf({ title, items, list }: { title: string; items?: Item[]; list?: boolean }): JSX.Element | null {
    if (!items?.length) {
        return null;
    }
    return (
        <section className="shelf">
            <h2>{title}</h2>
            <div className="cards">
                {items.map(item => (
                    <ItemCard
                        key={item.uri}
                        item={item}
                        from={list ? { list: items } : undefined}
                    />
                ))}
            </div>
        </section>
    );
}

/** Buttons to choose what a list shows */
export function Chips<T extends string>({
    value,
    options,
    onChange,
}: {
    value: T;
    options: { value: T; label: string }[];
    onChange: (value: T) => void;
}): JSX.Element {
    return (
        <div className="chips">
            {options.map(option => (
                <button
                    key={option.value}
                    type="button"
                    className={option.value === value ? 'selected' : ''}
                    aria-pressed={option.value === value}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
}

/** Loads the next entries when it comes into view */
export function LoadMore({ onVisible }: { onVisible: () => void }): JSX.Element {
    const ref = useRef<HTMLDivElement>(null);
    const callback = useRef(onVisible);
    useEffect(() => {
        callback.current = onVisible;
    });
    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => entries.some(entry => entry.isIntersecting) && callback.current(),
            { rootMargin: '300px' },
        );
        observer.observe(ref.current!);
        return () => observer.disconnect();
    }, []);
    return (
        <div
            ref={ref}
            className="load-more"
        >
            <Spinner />
        </div>
    );
}

export function Spinner(): JSX.Element {
    return (
        <span className="spinner">
            <i />
            <i />
            <i />
        </span>
    );
}

/** A line instead of a list: nothing there, or what went wrong */
export function Note({
    children,
    error,
    onRetry,
}: {
    children?: ReactNode;
    error?: ApiError | null;
    onRetry?: () => void;
}): JSX.Element {
    const { errorText, word } = useApp();
    return (
        <div className="note">
            <span>{error ? errorText(error) : children}</span>
            {onRetry && error?.reason !== 'INSUFFICIENT_SCOPE' ? (
                <button
                    type="button"
                    className="pill"
                    onClick={onRetry}
                >
                    {word('retry')}
                </button>
            ) : null}
        </div>
    );
}

/**
 * A date of Spotify: `2024`, `2024-05` or `2024-05-17`
 *
 * @param date the date
 * @param lang language of ioBroker
 */
export function formatDate(date: string, lang: string): string {
    const [year, month, day] = date.split('-').map(Number);
    if (!month || !day) {
        return String(year || date);
    }
    return new Date(year, month - 1, day).toLocaleDateString(lang, { day: 'numeric', month: 'short', year: 'numeric' });
}
