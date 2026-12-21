// The queue of all requests to Spotify (src/lib/requestQueue.ts) and the cache of its answers (src/lib/ttlCache.ts)
const { expect } = require('chai');
const fs = require('node:fs');
const path = require('node:path');
const { RequestQueue } = require('../build/lib/requestQueue');
const { TtlCache } = require('../build/lib/ttlCache');

const timers = { setTimeout: (cb, ms) => setTimeout(cb, ms), clearTimeout: t => clearTimeout(t) };

describe('request queue', () => {
    it('sends one request after the other and goes on after an error', async () => {
        const queue = new RequestQueue(timers, 5, 1);
        const order = [];
        const job = (name, fail) => async () => {
            order.push(`${name} start`);
            await new Promise(resolve => setTimeout(resolve, 5));
            order.push(`${name} end`);
            if (fail) {
                throw new Error(name);
            }
            return name;
        };
        const a = queue.add(job('a'));
        const b = queue.add(job('b', true)).catch(e => `failed: ${e.message}`);
        const c = queue.add(job('c'));
        expect(await Promise.all([a, b, c])).to.deep.equal(['a', 'failed: b', 'c']);
        expect(order).to.deep.equal(['a start', 'a end', 'b start', 'b end', 'c start', 'c end']);
    });

    it('lets what a user waits for overtake the polling, in its own order', async () => {
        const queue = new RequestQueue(timers, 20, 1);
        const order = [];
        const add = (name, interactive) => queue.add(async () => void order.push(name), interactive);
        await Promise.all([
            add('first', false),
            add('poll 1', false),
            add('poll 2', false),
            add('next', true),
            add('volume', true),
        ]);
        expect(order).to.deep.equal(['first', 'next', 'volume', 'poll 1', 'poll 2']);
    });

    it('does not let a command wait for the long pause of the polling', async () => {
        const queue = new RequestQueue(timers, 1000, 1);
        await queue.add(async () => {});
        const poll = queue.add(async () => 'poll');
        const start = Date.now();
        await queue.add(async () => {}, true);
        expect(Date.now() - start).to.be.lessThan(500);
        // the polling still keeps its pause
        const winner = await Promise.race([poll, new Promise(resolve => setTimeout(() => resolve('pause'), 50))]);
        expect(winner).to.equal('pause');
    });

    it('is never entered again by a request that is in it (it would wait for itself forever)', () => {
        const source = fs.readFileSync(path.join(__dirname, '../src/main.ts'), 'utf8');
        const start = source.indexOf('async sendRequestDirect(');
        const end = source.indexOf('\n    }\n', start);
        expect(start).to.be.greaterThan(0);
        expect(source.slice(start, end)).to.not.match(/this\.sendRequest(<[^>]*>)?\(/);
    });
});

describe('cache of answers', () => {
    it('asks once within the time, also for two questions at once', async () => {
        const cache = new TtlCache();
        let asked = 0;
        const load = async () => ++asked;
        expect(await Promise.all([cache.get('a', 1000, load), cache.get('a', 1000, load)])).to.deep.equal([1, 1]);
        expect(await cache.get('a', 1000, load)).to.equal(1);
        expect(await cache.get('b', 0, load)).to.equal(2);
        expect(await cache.get('b', 0, load)).to.equal(3);
    });

    it('does not keep a failure', async () => {
        const cache = new TtlCache();
        await cache.get('a', 1000, () => Promise.reject(new Error('429'))).catch(() => {});
        expect(await cache.get('a', 1000, async () => 'ok')).to.equal('ok');
    });

    it('forgets by prefix and drops the oldest', async () => {
        const cache = new TtlCache(2);
        let asked = 0;
        const load = async () => ++asked;
        await cache.get('library:a', 1000, load);
        await cache.get('content:a', 1000, load);
        cache.clear('library:');
        expect(await cache.get('content:a', 1000, load)).to.equal(2);
        expect(await cache.get('library:a', 1000, load)).to.equal(3);
        await cache.get('c', 1000, load); // drops content:a
        expect(await cache.get('content:a', 1000, load)).to.equal(5);
    });
});
