import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type JSX } from 'react';

import type { ApiError, Item, PlayRequest, Queue, SpotifyApi } from './api';
import { DEFAULT_ACCENT, type Background, type LayoutSetting, type PlayerCommand } from './constants';
import {
    AppContext,
    useApp,
    useNavigation,
    useSaved,
    type AppContextValue,
    type MenuRequest,
    type Page,
    type PlayFrom,
    type Shown,
} from './context';
import { IconButton } from './controls';
import { useBoxSize, useCoverColor, type BoxSize } from './hooks';
import { getWord, type WordKey } from './i18n';
import { Icon, type IconName } from './icons';
import { getLayout } from './layout';
import { ContentPage, DevicesPage, HomePage, Library, LikedPage, QueuePage, SearchField, SearchPage } from './pages';
import { Bar, Card, MiniPlayer, NowPanel, NowPlaying } from './players';
import { usePlayer, type PlayerValues } from './usePlayer';

export interface AppProps {
    api: SpotifyApi;
    values: PlayerValues;
    lang: string;
    layout: LayoutSetting;
    background: Background;
    accent?: string;
    shown: Shown;
    /** Name or ID of the device that plays if none is active */
    device?: string;
    startPage: Page;
    editMode: boolean;
    /** The logo of the adapter: Spotify wants its content marked as such */
    logo: string;
    onCommand: (id: PlayerCommand, value: ioBroker.StateValue) => void;
    /** Shows a page in a dialog, for the layouts that have no room for it */
    onDialog?: (page: Page) => void;
    /** Closes the dialog this app is in */
    onClose?: () => void;
}

/** So many songs of a list are sent to play in a row */
const LIST_MAX = 50;

/** What can be done with a song, an album, ... - beside the pointer, at the bottom of a phone */
function Menu({ request, box, onClose }: { request: MenuRequest; box: BoxSize; onClose: () => void }): JSX.Element {
    const { word, open, addToQueue, toggleSaved, shown } = useApp();
    const { item } = request;
    const isSaved = useSaved(shown.like ? [item.uri] : []);
    const song = item.type === 'track' || item.type === 'episode';
    const saved = isSaved(item.uri);
    const entries: { icon: IconName; text: string; run: () => void }[] = [];
    if (song) {
        entries.push({ icon: 'queue', text: word('addToQueue'), run: () => addToQueue(item) });
    }
    if (shown.like && item.type !== 'playlist') {
        const words: [WordKey, WordKey] =
            item.type === 'track'
                ? ['like', 'unlike']
                : item.type === 'artist'
                  ? ['follow', 'unsave']
                  : ['save', 'unsave'];
        entries.push({
            icon: saved ? 'added' : 'add',
            text: word(words[saved ? 1 : 0]),
            run: () => toggleSaved(item.uri),
        });
    }
    if (shown.browse) {
        item.artistUris?.slice(0, 3).forEach((uri, i, all) =>
            entries.push({
                icon: 'artist',
                text: all.length > 1 ? item.artists?.[i] || '' : word('goToArtist'),
                run: () => open({ type: 'content', uri }),
            }),
        );
        if (item.albumUri) {
            entries.push({
                icon: 'music',
                text: word(item.type === 'episode' ? 'goToShow' : 'goToAlbum'),
                run: () => open({ type: 'content', uri: item.albumUri! }),
            });
        }
    }
    const [, type, id] = item.uri.split(':');
    entries.push({
        icon: 'link',
        text: word('openSpotify'),
        run: () => window.open(`https://open.spotify.com/${type}/${id}`, '_blank', 'noopener,noreferrer'),
    });

    const sheet = box.width < 560;
    // keep it in the box: it cannot leave the element
    const height = entries.length * 40 + 8;
    const style = sheet
        ? undefined
        : {
              left: Math.max(4, Math.min(request.x, box.width - 264)),
              top: Math.max(4, Math.min(request.y, box.height - height - 4)),
          };
    return (
        <div
            className={`menu-back${sheet ? ' sheet' : ''}`}
            onClick={onClose}
            onContextMenu={event => {
                event.preventDefault();
                onClose();
            }}
        >
            <div
                className="menu"
                role="menu"
                style={style}
            >
                {sheet ? (
                    <div className="menu-title">
                        <span className="name">{item.name}</span>
                        <span className="second">{item.artists?.join(', ')}</span>
                    </div>
                ) : null}
                {entries.map(entry => (
                    <button
                        key={entry.text}
                        type="button"
                        role="menuitem"
                        onClick={entry.run}
                    >
                        <Icon name={entry.icon} />
                        <span>{entry.text}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

interface PageViewProps {
    page: Page;
    query: string;
    onQuery: (query: string) => void;
    onChosen: () => void;
}

/** The page the user is on. The position moves on every second, the pages must not be drawn again for that */
const PageView = memo(function PageView({ page, query, onQuery, onChosen }: PageViewProps): JSX.Element {
    switch (page.type) {
        case 'search':
            return (
                <SearchPage
                    query={query}
                    onQuery={onQuery}
                />
            );
        case 'library':
            return <Library />;
        case 'liked':
            return <LikedPage />;
        case 'queue':
            return <QueuePage />;
        case 'devices':
            return <DevicesPage onChosen={onChosen} />;
        case 'content':
            return (
                <ContentPage
                    key={page.uri}
                    uri={page.uri}
                    item={page.item}
                />
            );
        default:
            return <HomePage />;
    }
});

const LibraryColumn = memo(Library);
/** From this width on the desktop app shows the library beside the page, with its names and filters */
const LIBRARY_WIDTH = 940;
const HOME: Page = { type: 'home' };

/** `auto` shows what plays if there is room for it */
type Side = 'now' | 'queue' | 'devices' | 'auto' | null;

const SIDE_WORDS: Record<'now' | 'queue' | 'devices', WordKey> = {
    now: 'nowPlaying',
    queue: 'queue',
    devices: 'devices',
};

export function App(props: AppProps): JSX.Element {
    const { api, lang, shown, editMode, onCommand, onDialog, onClose, background, device: preferred } = props;
    const ref = useRef<HTMLDivElement>(null);
    const size = useBoxSize(ref);
    const fitting = size ? getLayout(size.width, size.height, props.layout, shown.browse) : null;
    // a dialog is opened for its pages, also if it is low, as on a phone held sideways
    const kind = fitting && onClose && fitting !== 'app' ? 'phone' : fitting;
    const hasPages = kind === 'app' || kind === 'phone';
    const wide = !!size && size.width >= 1080;

    const player = usePlayer(props.values, onCommand);
    const { values, expect } = player;
    const color = useCoverColor(background === 'cover' ? values.image : undefined);

    const navigation = useNavigation(props.startPage);
    const { push, back, page } = navigation;
    const [side, setSide] = useState<Side>('auto');
    const [query, setQuery] = useState('');
    const [menu, setMenu] = useState<MenuRequest | null>(null);
    const [message, setMessage] = useState('');
    const messageTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    useEffect(() => () => clearTimeout(messageTimer.current), []);

    const word = useCallback((key: WordKey, n?: number) => getWord(lang, key, n), [lang]);

    const toast = useCallback((text: string) => {
        setMessage(text);
        clearTimeout(messageTimer.current);
        messageTimer.current = setTimeout(() => setMessage(''), 4000);
    }, []);

    const errorText = useCallback(
        (error: unknown): string => {
            const { reason, message: text } = error as ApiError;
            switch (reason) {
                case 'INSUFFICIENT_SCOPE':
                    return word('needsAccess');
                case 'RATE_LIMITED':
                    return word('rateLimited');
                case 'TIMEOUT':
                    return word('noAnswer');
                case 'NOT_AUTHORIZED':
                    return word('notConnected');
                default:
                    return text ? `${word('failed')}: ${text}` : word('failed');
            }
        },
        [word],
    );

    const open = useCallback(
        (next: Page) => {
            setMenu(null);
            if (kind === 'app' && (next.type === 'queue' || next.type === 'devices' || next.type === 'now')) {
                const { type } = next;
                // a second click closes it
                setSide(old =>
                    (old === type || (old === 'auto' && type === 'now' && wide)) && !api.pendingPlay ? null : type,
                );
            } else if (hasPages) {
                push(next);
            } else {
                onDialog?.(next);
            }
        },
        [kind, hasPages, wide, push, onDialog, api],
    );

    const { deviceName } = values;
    const play = useCallback(
        async (request: PlayRequest): Promise<boolean> => {
            const device = request.device || (deviceName ? undefined : preferred || undefined);
            try {
                await api.call('play', device ? { ...request, device } : request);
                expect('playing', true);
                return true;
            } catch (e) {
                const { reason } = e as ApiError;
                // the user chose no device yet: ask for it, and play what was wanted there
                if (!request.device && (reason === 'NO_ACTIVE_DEVICE' || reason === 'DEVICE_NOT_FOUND')) {
                    api.setPendingPlay(request);
                    open({ type: 'devices' });
                } else {
                    toast(errorText(e));
                }
                return false;
            }
        },
        [api, deviceName, preferred, expect, open, toast, errorText],
    );

    const { playing } = values;
    const togglePlay = useCallback(() => {
        if (playing) {
            expect('playing', false);
            onCommand('player.pause', true);
        } else {
            void play({});
        }
    }, [playing, expect, onCommand, play]);

    const playItem = useCallback(
        (item: Item, from?: PlayFrom) => {
            const song = item.type === 'track' || item.type === 'episode';
            if (!song) {
                void play({ uri: item.uri });
            } else if (from?.uri) {
                void play({ uri: from.uri, offset: item.uri });
            } else if (from?.list) {
                const start = Math.max(0, from.list.indexOf(item));
                void play({ uri: from.list.slice(start, start + LIST_MAX).map(entry => entry.uri) });
            } else {
                // the rest of the album goes on after it
                void play(item.albumUri ? { uri: item.albumUri, offset: item.uri } : { uri: item.uri });
            }
        },
        [play],
    );

    const toggleSaved = useCallback(
        (uri: string) => {
            const saved = !api.isSaved(uri);
            api.setSaved(uri, saved).then(
                () => toast(word(saved ? 'saved' : 'removed')),
                error => toast(errorText(error)),
            );
        },
        [api, toast, word, errorText],
    );

    const addToQueue = useCallback(
        (item: Item) => {
            api.call('addToQueue', { uri: item.uri }).then(
                () => {
                    api.queueChanged();
                    toast(word('addedToQueue'));
                },
                error => toast(errorText(error)),
            );
        },
        [api, toast, word, errorText],
    );

    const openCurrent = useCallback(
        (what: 'artist' | 'album') => {
            api.call<Queue>('getQueue', {}).then(
                ({ current }) => {
                    const uri = what === 'artist' ? current?.artistUris?.[0] || current?.albumUri : current?.albumUri;
                    if (uri) {
                        open({ type: 'content', uri });
                    }
                },
                error => toast(errorText(error)),
            );
        },
        [api, open, toast, errorText],
    );

    const openMenu = useCallback((item: Item, event: { clientX: number; clientY: number }) => {
        const element = ref.current;
        if (!element) {
            return;
        }
        // the view of vis-2 may be scaled
        const box = element.getBoundingClientRect();
        const scale = box.width / element.offsetWidth || 1;
        setMenu({ item, x: (event.clientX - box.left) / scale, y: (event.clientY - box.top) / scale });
    }, []);

    const context = useMemo<AppContextValue>(
        () => ({
            api,
            player,
            shown,
            editMode,
            lang,
            word,
            command: onCommand,
            togglePlay,
            play,
            playItem,
            open,
            openCurrent,
            toggleSaved,
            addToQueue,
            openMenu,
            toast,
            errorText,
        }),
        [
            api,
            player,
            shown,
            editMode,
            lang,
            word,
            onCommand,
            togglePlay,
            play,
            playItem,
            open,
            openCurrent,
            toggleSaved,
            addToQueue,
            openMenu,
            toast,
            errorText,
        ],
    );

    const search = useCallback(
        (text: string) => {
            setQuery(text);
            push({ type: 'search' });
        },
        [push],
    );
    const sideShown = side === 'auto' ? (wide ? 'now' : null) : side;
    const inDialog = !!onClose;
    // a dialog that was opened for the devices or the queue is over with them
    const leave = useCallback(() => {
        if (inDialog && !navigation.canBack) {
            onClose();
        } else {
            back();
        }
    }, [inDialog, navigation.canBack, onClose, back]);
    const chosen = useCallback(() => {
        if (kind === 'app') {
            setSide('auto');
        } else {
            leave();
        }
    }, [kind, leave]);

    const style = {
        '--accent': props.accent || DEFAULT_ACCENT,
        '--cover-color': color || '#191414',
    } as CSSProperties;
    const classes = [
        'spotify',
        kind || '',
        `on-${background}`,
        editMode ? 'edit' : '',
        values.connected ? '' : 'offline',
    ];

    let content: JSX.Element | null = null;
    if (kind === 'bar') {
        content = <Bar />;
    } else if (kind === 'card' || kind === 'tile') {
        content = <Card tile={kind === 'tile'} />;
    } else if (kind === 'phone') {
        content = (
            <Phone
                page={page}
                canBack={navigation.canBack}
                inDialog={inDialog}
                query={query}
                onQuery={search}
                onBack={leave}
                onChosen={chosen}
            />
        );
    } else if (kind === 'app' && size) {
        content = (
            <>
                <div className="top-bar">
                    <img
                        className="logo"
                        src={props.logo}
                        alt="Spotify"
                    />
                    <IconButton
                        icon="back"
                        label={word('back')}
                        disabled={!navigation.canBack}
                        onClick={back}
                    />
                    <IconButton
                        icon="forward"
                        label={word('forward')}
                        disabled={!navigation.canForward}
                        onClick={navigation.forward}
                    />
                    <span className="stretch" />
                    <IconButton
                        icon="home"
                        className="home-button"
                        label={word('home')}
                        active={page.type === 'home' || page.type === 'now'}
                        onClick={() => push({ type: 'home' })}
                    />
                    <SearchField
                        value={query}
                        onChange={search}
                        onFocus={() => push({ type: 'search' })}
                    />
                    <span className="stretch" />
                </div>
                <div className="columns">
                    <aside className={`panel library-column${size.width < LIBRARY_WIDTH ? ' narrow' : ''}`}>
                        <div className="panel-title">
                            <Icon name="library" />
                            <span>{word('library')}</span>
                        </div>
                        <LibraryColumn narrow={size.width < LIBRARY_WIDTH} />
                    </aside>
                    <main
                        className="panel"
                        key={page.type === 'content' ? page.uri : page.type}
                    >
                        <PageView
                            // not twice
                            page={page.type === 'library' && size.width >= LIBRARY_WIDTH ? HOME : page}
                            query={query}
                            onQuery={search}
                            onChosen={chosen}
                        />
                    </main>
                    {sideShown ? (
                        <aside className="panel side-column">
                            <div className="panel-title">
                                <span>{word(SIDE_WORDS[sideShown])}</span>
                                <IconButton
                                    icon="close"
                                    label={word('close')}
                                    onClick={() => {
                                        api.setPendingPlay(null);
                                        setSide(null);
                                    }}
                                />
                            </div>
                            {sideShown === 'now' ? <NowPanel /> : null}
                            {sideShown === 'queue' ? <QueuePage /> : null}
                            {sideShown === 'devices' ? <DevicesPage onChosen={chosen} /> : null}
                        </aside>
                    ) : null}
                </div>
                <Bar inApp />
            </>
        );
    }

    return (
        <AppContext.Provider value={context}>
            <div
                ref={ref}
                className={classes.filter(Boolean).join(' ')}
                style={style}
            >
                {content}
                {menu && size ? (
                    <Menu
                        request={menu}
                        box={size}
                        onClose={() => setMenu(null)}
                    />
                ) : null}
                {message ? (
                    <div
                        className="toast"
                        role="status"
                    >
                        {message}
                    </div>
                ) : null}
                {!values.connected ? <div className="offline-hint">{word('notConnected')}</div> : null}
            </div>
        </AppContext.Provider>
    );
}

interface PhoneProps {
    page: Page;
    canBack: boolean;
    /** The dialog has a title and a button to close it */
    inDialog: boolean;
    query: string;
    onQuery: (query: string) => void;
    onBack: () => void;
    onChosen: () => void;
}

const TITLES: Partial<Record<Page['type'], WordKey>> = { library: 'library', queue: 'queue', devices: 'devices' };

/** The app of a phone: one page, the small player and the navigation below, or the big player */
function Phone({ page, canBack, inDialog, query, onQuery, onBack, onChosen }: PhoneProps): JSX.Element {
    const { word, open, shown } = useApp();
    if (page.type === 'now') {
        return <NowPlaying onDown={shown.browse ? () => (canBack ? onBack() : open({ type: 'home' })) : undefined} />;
    }
    const overlay = page.type === 'queue' || page.type === 'devices';
    const title = TITLES[page.type];
    const tabs: { type: 'home' | 'search' | 'library'; icon: IconName }[] = [
        { type: 'home', icon: 'home' },
        { type: 'search', icon: 'search' },
        { type: 'library', icon: 'library' },
    ];
    return (
        <>
            {(title || page.type === 'content' || page.type === 'liked') && (canBack || !inDialog) ? (
                <div className="top-row">
                    {canBack ? (
                        <IconButton
                            icon={overlay ? 'down' : 'back'}
                            label={word('back')}
                            onClick={onBack}
                        />
                    ) : null}
                    <span className="page-title">{title ? word(title) : ''}</span>
                </div>
            ) : null}
            {page.type === 'search' ? (
                <div className="search-row">
                    <SearchField
                        value={query}
                        onChange={onQuery}
                    />
                </div>
            ) : null}
            <main key={page.type === 'content' ? page.uri : page.type}>
                <PageView
                    page={page}
                    query={query}
                    onQuery={onQuery}
                    onChosen={onChosen}
                />
            </main>
            {overlay ? null : <MiniPlayer onOpen={() => open({ type: 'now' })} />}
            {shown.browse && !overlay ? (
                <nav>
                    {tabs.map(tab => (
                        <button
                            key={tab.type}
                            type="button"
                            className={page.type === tab.type ? 'selected' : ''}
                            onClick={() => open({ type: tab.type })}
                        >
                            <Icon name={tab.icon} />
                            <span>{word(tab.type)}</span>
                        </button>
                    ))}
                </nav>
            ) : null}
        </>
    );
}
