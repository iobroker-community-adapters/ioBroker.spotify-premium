import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

import type { ApiError, SpotifyApi } from './api';
import { getCoverColor } from './color';

/** So long an answer is shown again without asking */
const FRESH = 60000;

export interface Loaded<T> {
    data: T | undefined;
    error: ApiError | null;
    loading: boolean;
    reload: () => void;
}

/**
 * What a page shows. An answer the page had before is shown at once, and asked again if it is older than a minute.
 *
 * @param api the connection
 * @param key what is asked; null asks nothing
 * @param load asks the instance
 */
export function useLoad<T>(api: SpotifyApi, key: string | null, load: () => Promise<T>): Loaded<T> {
    const [round, setRound] = useState(0);
    const [answer, setAnswer] = useState<{ key: string; round: number; data?: T; error: ApiError | null } | null>(null);
    const loadRef = useRef(load);
    useEffect(() => {
        loadRef.current = load;
    });

    useEffect(() => {
        if (!key) {
            return undefined;
        }
        let active = true;
        const known = api.pages.get(key) as { ts: number; data: T } | undefined;
        const fresh = known && Date.now() - known.ts < FRESH;
        (fresh ? Promise.resolve(known.data) : loadRef.current()).then(
            data => {
                if (!fresh) {
                    api.keepPage(key, data);
                }
                if (active) {
                    setAnswer({ key, round, data, error: null });
                }
            },
            (error: ApiError) => active && setAnswer({ key, round, data: known?.data, error }),
        );
        return () => {
            active = false;
        };
    }, [api, key, round]);

    const reload = useCallback(() => {
        const known = key ? api.pages.get(key) : undefined;
        if (known) {
            known.ts = 0;
        }
        setRound(old => old + 1);
    }, [api, key]);

    if (answer && answer.key === key && answer.round === round) {
        return { data: answer.data, error: answer.error, loading: false, reload };
    }
    // asked, but not answered yet
    const known = key ? (api.pages.get(key) as { data: T } | undefined) : undefined;
    return { data: known?.data, error: null, loading: !!key, reload };
}

export interface BoxSize {
    width: number;
    height: number;
}

/**
 * The size of the element in px, measured before the first paint and again whenever it changes. `offsetWidth` ignores a
 * CSS transform, so a scaled view of vis-2 keeps its layout.
 *
 * @param ref the element
 */
export function useBoxSize(ref: RefObject<HTMLElement | null>): BoxSize | null {
    const [size, setSize] = useState<BoxSize | null>(null);
    useLayoutEffect(() => {
        const element = ref.current;
        if (!element) {
            return undefined;
        }
        const measure = (): void => {
            const width = element.offsetWidth;
            const height = element.offsetHeight;
            setSize(old => (old?.width === width && old.height === height ? old : { width, height }));
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(element);
        return () => observer.disconnect();
    }, [ref]);
    return size;
}

/**
 * The color of a cover, null while it is not known. The last one stays until the next is there, so that the background
 * does not flash.
 *
 * @param image URL of the cover
 */
export function useCoverColor(image: string | undefined): string | null {
    const [color, setColor] = useState<string | null>(null);
    useEffect(() => {
        if (!image) {
            return undefined;
        }
        let active = true;
        void getCoverColor(image).then(value => active && setColor(value));
        return () => {
            active = false;
        };
    }, [image]);
    return image ? color : null;
}

/**
 * A value that follows after the user has stopped typing
 *
 * @param value what the user types
 * @param ms how long to wait
 */
export function useDebounced<T>(value: T, ms: number): T {
    const [shown, setShown] = useState(value);
    useEffect(() => {
        const timer = setTimeout(() => setShown(value), ms);
        return () => clearTimeout(timer);
    }, [value, ms]);
    return shown;
}
