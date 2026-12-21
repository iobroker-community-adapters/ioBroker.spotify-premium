/** The player itself in its sizes: bar, card, tile, over the whole height, and the small one of the phone */
import { useRef, type HTMLAttributes, type JSX, type SyntheticEvent } from 'react';

import { useApp } from './context';
import {
    Cover,
    DeviceButton,
    IconButton,
    LikeButton,
    Marquee,
    PlayButton,
    Progress,
    ProgressLine,
    TrackInfo,
    Transport,
    Volume,
} from './controls';

/** Buttons, sliders and links do what they are for, also if the finger misses the thin line of the position */
function isControl(event: SyntheticEvent): boolean {
    return event.target instanceof Element && !!event.target.closest('button, input, .link, .progress');
}

/**
 * The small layouts have no room for the library: a click anywhere beside the controls opens the app
 *
 * @param active false: nothing to open, or the bar is part of the app
 */
function useTap(active: boolean): Pick<HTMLAttributes<HTMLElement>, 'onPointerDown' | 'onClick'> {
    const { open } = useApp();
    const onControl = useRef(false);
    if (!active) {
        return {};
    }
    return {
        onPointerDown: event => {
            onControl.current = isControl(event);
        },
        onClick: event => {
            // a slider let go beside it clicks what lies around it
            if (!onControl.current && !isControl(event)) {
                open({ type: 'home' });
            }
        },
    };
}

/** Buttons that open queue and library */
function PanelButtons({ library }: { library?: boolean }): JSX.Element {
    const { open, shown, word } = useApp();
    return (
        <>
            {library && shown.browse ? (
                <IconButton
                    icon="library"
                    className="library-button"
                    label={word('library')}
                    onClick={() => open({ type: 'home' })}
                />
            ) : null}
            {shown.browse ? (
                <IconButton
                    icon="queue"
                    className="queue-button"
                    label={word('queue')}
                    onClick={() => open({ type: 'queue' })}
                />
            ) : null}
        </>
    );
}

/** One row: what plays on the left, the controls in the middle, volume and devices on the right */
export function Bar({ inApp }: { inApp?: boolean }): JSX.Element {
    const { player, open, shown } = useApp();
    const { image, uri } = player.values;
    const canTap = shown.browse && !inApp;
    const tap = useTap(canTap);
    return (
        <div
            className={`player bar${canTap ? ' tap' : ''}`}
            {...tap}
        >
            <div className="left">
                <Cover
                    image={image}
                    onClick={shown.browse && inApp ? () => open({ type: 'now' }) : undefined}
                />
                <TrackInfo />
                <LikeButton uri={uri} />
            </div>
            <div className="middle">
                <Transport />
                <Progress />
            </div>
            <div className="right">
                <PanelButtons library={!inApp} />
                <DeviceButton />
                <Volume />
            </div>
            <ProgressLine />
        </div>
    );
}

/** The cover on the left, or above in a tile */
export function Card({ tile }: { tile?: boolean }): JSX.Element {
    const { player, shown } = useApp();
    const { image, uri } = player.values;
    const tap = useTap(shown.browse);
    return (
        <div
            className={`player ${tile ? 'tile' : 'card'}${shown.browse ? ' tap' : ''}`}
            {...tap}
        >
            <div className="art">
                <Cover image={image} />
            </div>
            <div className="side">
                <div className="title-row">
                    <TrackInfo />
                    <LikeButton uri={uri} />
                </div>
                <Progress />
                <Transport />
                <div className="extra">
                    <DeviceButton named />
                    <Volume />
                    <PanelButtons library />
                </div>
            </div>
        </div>
    );
}

/** What plays over the whole height, as on a phone */
export function NowPlaying({ onDown }: { onDown?: () => void }): JSX.Element {
    const { player, word, open, openCurrent, openMenu, api, toast, errorText } = useApp();
    const { image, uri, contextName, contextType, title } = player.values;
    const context = contextType === 'collection' ? word('likedSongs') : contextName;
    return (
        <div className="player now-playing">
            <div className="top-row">
                {onDown ? (
                    <IconButton
                        icon="down"
                        label={word('home')}
                        onClick={onDown}
                    />
                ) : (
                    <span className="spacer" />
                )}
                <div className="from">
                    {context ? (
                        <>
                            <span>{word('playingFrom')}</span>
                            <Marquee title={context}>{context}</Marquee>
                        </>
                    ) : null}
                </div>
                {uri ? (
                    <IconButton
                        icon="more"
                        label={word('more')}
                        onClick={event => {
                            const { clientX, clientY } = event;
                            // the states do not name the album and the artists by their URI, the queue does
                            api.call<{ current: Parameters<typeof openMenu>[0] | null }>('getQueue', {}).then(
                                ({ current }) =>
                                    openMenu(
                                        current || { type: 'track', uri, id: player.values.trackId, name: title },
                                        { clientX, clientY },
                                    ),
                                error => toast(errorText(error)),
                            );
                        }}
                    />
                ) : (
                    <span className="spacer" />
                )}
            </div>
            <div className="art">
                <Cover
                    image={image}
                    onClick={uri && onDown ? () => openCurrent('album') : undefined}
                />
            </div>
            <div className="title-row">
                <TrackInfo />
                <LikeButton
                    uri={uri}
                    className="big"
                />
            </div>
            <Progress />
            <Transport />
            <div className="extra">
                <DeviceButton named />
                <Volume />
                <IconButton
                    icon="queue"
                    label={word('queue')}
                    onClick={() => open({ type: 'queue' })}
                />
            </div>
        </div>
    );
}

/** The small player above the navigation of the phone */
export function MiniPlayer({ onOpen }: { onOpen: () => void }): JSX.Element | null {
    const { player, togglePlay } = useApp();
    const { image, uri, title, artist, deviceName, playing } = player.values;
    if (!uri) {
        return null;
    }
    return (
        <div
            className="player mini"
            role="button"
            tabIndex={0}
            onClick={onOpen}
            onKeyDown={event => event.key === 'Enter' && event.target === event.currentTarget && onOpen()}
        >
            <Cover image={image} />
            <div className="track-info">
                <Marquee className="track-title">{artist ? `${title} • ${artist}` : title}</Marquee>
                <span className="track-device">{deviceName}</span>
            </div>
            <LikeButton uri={uri} />
            <PlayButton
                playing={playing}
                onClick={togglePlay}
            />
            <ProgressLine />
        </div>
    );
}

/** The panel on the right of the desktop app: the big cover and who plays */
export function NowPanel(): JSX.Element {
    const { player, word } = useApp();
    const { image, artistImage, artist, uri, contextType } = player.values;
    return (
        <div className="now-panel">
            <Cover image={image} />
            <div className="title-row">
                <TrackInfo />
                <LikeButton uri={uri} />
            </div>
            {artistImage && artist ? (
                <div className="artist-box">
                    <Cover
                        image={artistImage}
                        icon="artist"
                    />
                    <div className="below">
                        <span className="second">
                            {word(contextType === 'show' || contextType === 'episode' ? 'type_show' : 'type_artist')}
                        </span>
                        <span className="name">{artist}</span>
                    </div>
                </div>
            ) : null}
        </div>
    );
}
