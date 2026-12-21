/** The parts every layout uses: buttons, sliders, cover, running text */
import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    type CSSProperties,
    type JSX,
    type MouseEvent,
    type ReactNode,
} from 'react';

import { isSavable } from './api';
import { formatTime } from './constants';
import { useApp, useSaved } from './context';
import type { WordKey } from './i18n';
import { getDeviceIcon, Icon, type IconName } from './icons';

interface IconButtonProps {
    icon: IconName;
    label: string;
    onClick: (event: MouseEvent<HTMLButtonElement>) => void;
    /** Shown in the accent color */
    active?: boolean;
    /** A dot below an active button, as shuffle and repeat have */
    dot?: boolean;
    disabled?: boolean;
    className?: string;
}

export function IconButton(props: IconButtonProps): JSX.Element {
    const { icon, label, onClick, active, dot, disabled, className = '' } = props;
    return (
        <button
            type="button"
            className={`icon-button${active ? ' active' : ''}${active && dot ? ' dot' : ''} ${className}`}
            title={label}
            aria-label={label}
            aria-pressed={active}
            disabled={disabled}
            onClick={onClick}
        >
            <Icon name={icon} />
        </button>
    );
}

/** The round button: white in the player, in the accent color on the pages */
export function PlayButton({
    playing,
    onClick,
    accent,
    label,
}: {
    playing: boolean;
    onClick: () => void;
    accent?: boolean;
    label?: string;
}): JSX.Element {
    const { word } = useApp();
    const text = label || word(playing ? 'pause' : 'play');
    return (
        <button
            type="button"
            className={`play-button${accent ? ' accent' : ''}`}
            title={text}
            aria-label={text}
            onClick={event => {
                event.stopPropagation();
                onClick();
            }}
        >
            <Icon name={playing ? 'pause' : 'play'} />
        </button>
    );
}

const REPEAT_WORDS: WordKey[] = ['repeatOff', 'repeatAll', 'repeatOne'];

/** Shuffle, previous, play, next, repeat */
export function Transport(): JSX.Element {
    const { player, shown, word, command, togglePlay } = useApp();
    const { shuffle, repeat, playing, uri } = player.values;
    const mode = repeat === 1 || repeat === 2 ? repeat : 0;
    return (
        <div className="transport">
            {shown.modes ? (
                <IconButton
                    icon="shuffle"
                    className="mode"
                    label={word('shuffle')}
                    active={shuffle}
                    dot
                    onClick={() => {
                        player.expect('shuffle', !shuffle);
                        command('player.shuffleBool', !shuffle);
                    }}
                />
            ) : null}
            <IconButton
                icon="previous"
                className="skip"
                label={word('previous')}
                disabled={!uri}
                onClick={() => command('player.skipMinus', true)}
            />
            <PlayButton
                playing={playing}
                onClick={togglePlay}
            />
            <IconButton
                icon="next"
                className="skip"
                label={word('next')}
                disabled={!uri}
                onClick={() => command('player.skipPlus', true)}
            />
            {shown.modes ? (
                <IconButton
                    icon={mode === 2 ? 'repeatOne' : 'repeat'}
                    className="mode"
                    label={word(REPEAT_WORDS[mode])}
                    active={mode > 0}
                    dot
                    onClick={() => {
                        const next = (mode + 1) % 3;
                        player.expect('repeat', next);
                        command('player.repeatMode', next);
                    }}
                />
            ) : null}
        </div>
    );
}

interface SliderProps {
    value: number;
    max: number;
    label: string;
    disabled?: boolean;
    /** While the user drags; null when it is over */
    onDrag?: (value: number | null) => void;
    /** Once the user lets go */
    onCommit: (value: number) => void;
}

/** A slider that writes when the user lets go */
export function Slider({ value, max, label, disabled, onDrag, onCommit }: SliderProps): JSX.Element {
    const [local, setLocal] = useState<number | null>(null);
    const ref = useRef<HTMLInputElement>(null);
    const callbacks = useRef({ onDrag, onCommit });
    useEffect(() => {
        callbacks.current = { onDrag, onCommit };
    });

    useEffect(() => {
        const input = ref.current;
        if (!input) {
            return undefined;
        }
        // `change` of the DOM fires when the user lets go (or with each key), unlike `onChange` of React
        const onChange = (): void => {
            callbacks.current.onCommit(Number(input.value));
            callbacks.current.onDrag?.(null);
            setLocal(null);
        };
        input.addEventListener('change', onChange);
        return () => input.removeEventListener('change', onChange);
    }, []);

    const position = Math.min(max, Math.max(0, local ?? value));
    return (
        <input
            ref={ref}
            type="range"
            min={0}
            max={max || 1}
            step={1}
            value={position}
            disabled={disabled}
            aria-label={label}
            style={{ '--fill': `${max > 0 ? (position / max) * 100 : 0}%` } as CSSProperties}
            onClick={event => event.stopPropagation()}
            onChange={event => {
                const next = Number(event.currentTarget.value);
                setLocal(next);
                onDrag?.(next);
            }}
        />
    );
}

/** The position in ms, moving on while something plays */
function usePosition(): number {
    const { player, editMode } = useApp();
    const { clock, values } = player;
    const [position, setPosition] = useState(0);
    const running = values.playing && !editMode;
    useLayoutEffect(() => {
        const read = (): void => setPosition(clock.get());
        read();
        const unsubscribe = clock.subscribe(read);
        const timer = running ? setInterval(read, 500) : undefined;
        return () => {
            unsubscribe();
            clearInterval(timer);
        };
    }, [clock, running]);
    return position;
}

/** Where the track is, to drag */
export function Progress(): JSX.Element {
    const { player, word } = useApp();
    const { durationMs, uri } = player.values;
    const position = usePosition();
    const [dragged, setDragged] = useState<number | null>(null);
    const shown = dragged === null ? position : dragged * 1000;
    return (
        <div className="progress">
            <span className="time">{uri ? formatTime(shown) : '-:--'}</span>
            <Slider
                value={position / 1000}
                max={Math.floor(durationMs / 1000)}
                label={word('position')}
                disabled={!uri || !durationMs}
                onDrag={setDragged}
                onCommit={seconds => player.seek(seconds * 1000)}
            />
            <span className="time">{uri ? formatTime(durationMs) : '-:--'}</span>
        </div>
    );
}

/** The position as a thin line, only to look at */
export function ProgressLine(): JSX.Element {
    const { player } = useApp();
    const { durationMs } = player.values;
    const position = usePosition();
    return (
        <div className="progress-line">
            <div style={{ width: `${durationMs ? (position / durationMs) * 100 : 0}%` }} />
        </div>
    );
}

export function Volume(): JSX.Element | null {
    const { player, shown, word, command } = useApp();
    const { volume, playing } = player.values;
    const before = useRef(30);
    if (!shown.volume) {
        return null;
    }
    const set = (value: number): void => {
        if (value === 0 && volume > 0) {
            before.current = volume;
        }
        player.expect('volume', value);
        command('player.volume', value);
    };
    return (
        <div className="volume">
            <IconButton
                icon={volume <= 0 ? 'volumeOff' : volume < 50 ? 'volumeLow' : 'volume'}
                label={word(volume <= 0 ? 'unmute' : 'mute')}
                // Spotify changes the volume of a device that plays only
                disabled={!playing}
                onClick={() => set(volume > 0 ? 0 : before.current)}
            />
            <Slider
                value={volume}
                max={100}
                label={word('volume')}
                disabled={!playing}
                onCommit={set}
            />
        </div>
    );
}

/** The plus that becomes a check: like a song, save an album, follow an artist */
export function LikeButton({ uri, className = '' }: { uri: string; className?: string }): JSX.Element | null {
    const { word, toggleSaved, shown } = useApp();
    const canSave = shown.like && !!uri && isSavable(uri);
    const isSaved = useSaved(canSave ? [uri] : []);
    if (!canSave) {
        return null;
    }
    const saved = isSaved(uri);
    const song = uri.includes(':track:');
    return (
        <IconButton
            icon={saved ? 'added' : 'add'}
            className={`like ${className}`}
            active={saved}
            label={word(saved ? (song ? 'unlike' : 'unsave') : song ? 'like' : 'save')}
            onClick={event => {
                event.stopPropagation();
                toggleSaved(uri);
            }}
        />
    );
}

/** The button for the devices, with the name of the one that plays if there is room */
export function DeviceButton({ named }: { named?: boolean }): JSX.Element | null {
    const { player, shown, word, open } = useApp();
    if (!shown.device) {
        return null;
    }
    const { deviceName, deviceType } = player.values;
    return (
        <button
            type="button"
            className={`icon-button device-button${deviceName ? ' active' : ''}`}
            title={deviceName || word('devices')}
            aria-label={word('devices')}
            onClick={() => open({ type: 'devices' })}
        >
            <Icon name={deviceName ? getDeviceIcon(deviceType) : 'devices'} />
            {named && deviceName ? <span>{deviceName}</span> : null}
        </button>
    );
}

/** A picture as Spotify gives it - never cropped by a text or a button on it - or an icon if there is none */
export function Cover({
    image,
    round,
    icon = 'music',
    onClick,
}: {
    image?: string;
    round?: boolean;
    icon?: IconName;
    onClick?: () => void;
}): JSX.Element {
    const [failed, setFailed] = useState('');
    return (
        <div
            className={`cover${round ? ' round' : ''}${onClick ? ' link' : ''}`}
            onClick={onClick}
        >
            {image && failed !== image ? (
                <img
                    src={image}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    referrerPolicy="no-referrer"
                    onError={() => setFailed(image)}
                />
            ) : (
                <Icon name={icon} />
            )}
        </div>
    );
}

/** The gradient with the heart, for the liked songs */
export function LikedCover(): JSX.Element {
    return (
        <div className="cover liked">
            <Icon name="heart" />
        </div>
    );
}

/** One line of text that runs through if it is too long */
export function Marquee({
    children,
    className = '',
    title,
    onClick,
}: {
    children: ReactNode;
    className?: string;
    title?: string;
    onClick?: () => void;
}): JSX.Element {
    const ref = useRef<HTMLDivElement>(null);
    const [shift, setShift] = useState(0);
    useLayoutEffect(() => {
        const box = ref.current;
        const text = box?.firstElementChild as HTMLElement | null;
        if (!box || !text) {
            return undefined;
        }
        const measure = (): void => setShift(Math.max(0, text.offsetWidth - box.clientWidth));
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(box);
        observer.observe(text);
        return () => observer.disconnect();
    }, [children]);
    return (
        <div
            ref={ref}
            className={`marquee${shift > 2 ? ' moving' : ''} ${className}`}
            title={title}
            style={{ '--shift': `${-shift}px`, '--time': `${6 + shift / 20}s` } as CSSProperties}
        >
            <span
                className={onClick ? 'link' : undefined}
                onClick={onClick}
            >
                {children}
            </span>
        </div>
    );
}

/** The bars that move beside the track that plays */
export function Equalizer({ playing }: { playing: boolean }): JSX.Element {
    return (
        <span
            className={`equalizer${playing ? ' playing' : ''}`}
            aria-hidden="true"
        >
            <i />
            <i />
            <i />
            <i />
        </span>
    );
}

/** Title and artist of what plays; a click opens the album and the artist */
export function TrackInfo(): JSX.Element {
    const { player, word, shown, openCurrent } = useApp();
    const { uri, title, artist, ready } = player.values;
    const link = shown.browse && uri;
    return (
        <div className="track-info">
            <Marquee
                className="track-title"
                title={title}
                onClick={link ? () => openCurrent('album') : undefined}
            >
                {title || (ready ? word('nothingPlaying') : ' ')}
            </Marquee>
            <Marquee
                className="track-artist"
                title={artist}
                onClick={link && artist ? () => openCurrent('artist') : undefined}
            >
                {artist || ' '}
            </Marquee>
        </div>
    );
}
