"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TtlCache = void 0;
/**
 * Keeps answers of Spotify for a while: several dashboards show the same playlist, and Spotify counts every request of
 * an account. The same question asked twice at once is sent once.
 */
class TtlCache {
    maxEntries;
    entries = new Map();
    /**
     * @param maxEntries the oldest answers are dropped above this number
     */
    constructor(maxEntries = 200) {
        this.maxEntries = maxEntries;
    }
    /**
     * The kept answer, or a new one
     *
     * @param key what is asked
     * @param ttlMs how long the answer is kept
     * @param load asks Spotify; a failure is not kept
     */
    get(key, ttlMs, load) {
        const known = this.entries.get(key);
        if (known && known.expires > Date.now()) {
            return known.value;
        }
        const value = load();
        const entry = { expires: Date.now() + ttlMs, value };
        // set anew, so that the order of the map is the age
        this.entries.delete(key);
        this.entries.set(key, entry);
        value.catch(() => {
            if (this.entries.get(key) === entry) {
                this.entries.delete(key);
            }
        });
        while (this.entries.size > this.maxEntries) {
            this.entries.delete(this.entries.keys().next().value);
        }
        return value;
    }
    /**
     * Forget answers
     *
     * @param prefix the beginning of their keys; all without it
     */
    clear(prefix = '') {
        for (const key of [...this.entries.keys()]) {
            if (key.startsWith(prefix)) {
                this.entries.delete(key);
            }
        }
    }
}
exports.TtlCache = TtlCache;
//# sourceMappingURL=ttlCache.js.map