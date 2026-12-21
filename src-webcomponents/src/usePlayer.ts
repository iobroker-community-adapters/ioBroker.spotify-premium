import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';

import type { PlayerCommand } from './constants';

/** What plays, read from the states of the instance */
export interface PlayerValues {
    /** The states have arrived */
    ready: boolean;
    connected: boolean;
    playing: boolean;
    trackId: string;
    /** URI of the track or episode; empty if nothing is there to play */
    uri: string;
    title: string;
    artist: string;
    album: string;
    image: string;
    artistImage: string;
    /** album, artist, playlist, show, collection, track or episode */
    contextType: string;
    /** Name of the playlist, album, ... it plays from */
    contextName: string;
    playlistId: string;
    progressMs: number;
    /** When `progressMs` was written, by the clock of the server */
    progressTs: number;
    durationMs: number;
    shuffle: boolean;
    /** 0 = off, 1 = all, 2 = one */
    repeat: number;
    volume: number;
    deviceId: string;
    deviceName: string;
    deviceType: string;
}

type Changeable = 'playing' | 'shuffle' | 'repeat' | 'volume';

interface Override {
    value: boolean | number;
    /** The value of the state when the user changed it */
    was: boolean | number;
}

/** So long is shown what the user picked, if the state does not follow */
const OVERRIDE_TIME = 7000;
/** The adapter writes the position at least so often while something plays */
const MAX_AGE = 15000;

/**
 * Where the track is, by the clock of this browser: the one of the server may differ. It is not part of the values,
 * because it moves on all the time and only the slider shows it.
 */
export class PositionClock {
    #ms = 0;
    #at = 0;
    #duration = 0;
    #running = false;
    #known = '';
    readonly #listeners = new Set<() => void>();

    /** Position in ms at this moment */
    get(): number {
        const now = this.#ms + (this.#running ? Date.now() - this.#at : 0);
        return Math.max(0, this.#duration > 0 ? Math.min(this.#duration, now) : now);
    }

    /** Take over what the states say; the position only if it was written again */
    update(values: PlayerValues): void {
        const now = Date.now();
        const key = `${values.trackId}.${values.progressTs}`;
        if (this.#known !== key) {
            // the first value may be some seconds old, the next ones arrive when they are written
            const age = this.#known ? 0 : Math.min(MAX_AGE, Math.max(0, now - values.progressTs));
            this.#known = key;
            this.#ms = values.progressMs + (values.playing ? age : 0);
        } else {
            this.#ms = this.get();
        }
        this.#at = now;
        this.#running = values.playing;
        this.#duration = values.durationMs;
        this.#listeners.forEach(listener => listener());
    }

    seek(ms: number): void {
        this.#ms = ms;
        this.#at = Date.now();
        this.#listeners.forEach(listener => listener());
    }

    subscribe(listener: () => void): () => void {
        this.#listeners.add(listener);
        return () => this.#listeners.delete(listener);
    }
}

export interface Player {
    values: PlayerValues;
    clock: PositionClock;
    /** Show a value until the state follows */
    expect: (key: Changeable, value: boolean | number) => void;
    seek: (ms: number) => void;
}

/**
 * The values with what the user has just changed: Spotify takes a second or two until the states follow, and the
 * buttons must not jump back in between.
 *
 * @param values the states
 * @param command writes a state
 */
export function usePlayer(
    values: PlayerValues,
    command: (id: PlayerCommand, value: ioBroker.StateValue) => void,
): Player {
    const [overrides, setOverrides] = useState<Partial<Record<Changeable, Override>>>({});
    const timers = useRef<Partial<Record<Changeable, ReturnType<typeof setTimeout>>>>({});

    const [clock] = useState(() => new PositionClock());

    const drop = useCallback((key: Changeable) => {
        clearTimeout(timers.current[key]);
        setOverrides(old => {
            const next = { ...old };
            delete next[key];
            return next;
        });
    }, []);

    const latest = useRef(values);
    useEffect(() => {
        latest.current = values;
    }, [values]);
    // the state has moved: it shows what is true now
    const moved = (Object.keys(overrides) as Changeable[]).filter(name => overrides[name]!.was !== values[name]);
    if (moved.length) {
        setOverrides(old =>
            Object.fromEntries(Object.entries(old).filter(([name]) => !moved.includes(name as Changeable))),
        );
    }

    useEffect(() => {
        const all = timers.current;
        return () => Object.values(all).forEach(timer => clearTimeout(timer));
    }, []);

    const expect = useCallback(
        (key: Changeable, value: boolean | number) => {
            const was = latest.current[key];
            clearTimeout(timers.current[key]);
            if (was === value) {
                drop(key);
                return;
            }
            setOverrides(old => ({ ...old, [key]: { value, was } }));
            timers.current[key] = setTimeout(() => drop(key), OVERRIDE_TIME);
        },
        [drop],
    );

    const shown = { ...values };
    if (overrides.playing) {
        shown.playing = !!overrides.playing.value;
    }
    if (overrides.shuffle) {
        shown.shuffle = !!overrides.shuffle.value;
    }
    if (overrides.repeat) {
        shown.repeat = Number(overrides.repeat.value);
    }
    if (overrides.volume) {
        shown.volume = Number(overrides.volume.value);
    }

    // the position is written every second, the pages must not be drawn again for that: the clock has it
    const key = JSON.stringify({ ...shown, progressMs: 0, progressTs: 0 });
    const stable = useMemo(() => JSON.parse(key) as PlayerValues, [key]);
    const { progressMs, progressTs } = values;
    useLayoutEffect(() => clock.update({ ...stable, progressMs, progressTs }), [clock, stable, progressMs, progressTs]);

    const seek = useCallback(
        (ms: number) => {
            clock.seek(ms);
            command('player.progressMs', Math.round(ms));
        },
        [clock, command],
    );

    return useMemo(() => ({ values: stable, clock, expect, seek }), [stable, clock, expect, seek]);
}
