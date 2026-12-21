/**
 * The queue of all requests to the Spotify Web API: one after the other with a pause in between, so that Spotify does
 * not answer with 429. What a user waits for (a player command, a page of the web component) overtakes the polling and
 * needs a shorter pause only.
 */

/** Pause before a request of the polling (~24 requests per minute, ultra-conservative for Spotify) */
export const BACKGROUND_DELAY_MS = 2500;
/** Pause before a request a user waits for */
export const INTERACTIVE_DELAY_MS = 350;

/** The timers of the adapter, so that they are cleared when it stops */
export interface QueueTimers {
    setTimeout(callback: () => void, ms: number): any;
    clearTimeout(timer: any): void;
}

interface QueueItem {
    fn: () => Promise<any>;
    resolve: (result: any) => void;
    reject: (error: Error) => void;
    interactive: boolean;
}

export class RequestQueue {
    private readonly queue: QueueItem[] = [];
    private isProcessing = false;
    /** When the last request was finished */
    private lastFinished = 0;
    private timer: any = null;

    /**
     * @param timers the adapter
     * @param backgroundDelayMs pause before a request of the polling
     * @param interactiveDelayMs pause before a request a user waits for
     */
    constructor(
        private readonly timers: QueueTimers,
        private readonly backgroundDelayMs = BACKGROUND_DELAY_MS,
        private readonly interactiveDelayMs = INTERACTIVE_DELAY_MS,
    ) {}

    /**
     * Add a request
     *
     * A request must not add another one and wait for it: the queue goes on only when the first one is finished.
     *
     * @param fn sends the request
     * @param interactive a user waits for it: it goes before the polling, after the other ones of this kind
     */
    add<T>(fn: () => Promise<T>, interactive = false): Promise<T> {
        return new Promise<T>((resolve, reject) => {
            const item: QueueItem = { fn, resolve, reject, interactive };
            const firstBackground = interactive ? this.queue.findIndex(entry => !entry.interactive) : -1;
            if (firstBackground === -1) {
                this.queue.push(item);
            } else {
                this.queue.splice(firstBackground, 0, item);
            }
            this.process();
        });
    }

    private process(): void {
        if (this.isProcessing || !this.queue.length) {
            return;
        }
        if (this.timer) {
            // the first one may have changed, and with it the pause
            this.timers.clearTimeout(this.timer);
            this.timer = null;
        }
        const pause = this.queue[0].interactive ? this.interactiveDelayMs : this.backgroundDelayMs;
        const wait = this.lastFinished + pause - Date.now();
        // a clock that was set back must not stop the queue
        if (this.lastFinished && wait > 0) {
            this.timer = this.timers.setTimeout(
                () => {
                    this.timer = null;
                    this.process();
                },
                Math.min(wait, pause),
            );
            return;
        }

        this.isProcessing = true;
        const { fn, resolve, reject } = this.queue.shift()!;
        const finished = (): void => {
            this.lastFinished = Date.now();
            this.isProcessing = false;
            this.process();
        };
        fn().then(
            result => {
                resolve(result);
                finished();
            },
            error => {
                reject(error);
                finished();
            },
        );
    }
}
