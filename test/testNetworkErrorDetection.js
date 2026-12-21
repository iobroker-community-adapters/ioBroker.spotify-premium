// Detection of network errors and the DNS lookup with fallback (build/lib/network.js, the compiled code)

const { expect } = require('chai');
const { getErrorMessage, isTransientNetworkError, lookupWithFallback } = require('../build/lib/network');

describe('Transient network error detection', () => {
    it('detects code-based transient DNS errors (EAI_AGAIN)', () => {
        const err = new Error('getaddrinfo EAI_AGAIN accounts.spotify.com');
        err.code = 'EAI_AGAIN';

        expect(isTransientNetworkError(err)).to.equal(true);
    });

    it('detects message-based transient connection errors (ECONNREFUSED)', () => {
        const err = new Error('queryA ECONNREFUSED api.spotify.com');

        expect(isTransientNetworkError(err)).to.equal(true);
    });

    it('detects timeout errors (ETIMEDOUT)', () => {
        const err = new Error('Connection timeout');
        err.code = 'ETIMEDOUT';

        expect(isTransientNetworkError(err)).to.equal(true);
    });

    it('detects connection reset errors', () => {
        const err = new Error('socket hang up');

        expect(isTransientNetworkError(err)).to.equal(true);
    });

    it('detects ENOTFOUND DNS errors', () => {
        const err = new Error('getaddrinfo ENOTFOUND api.spotify.com');
        err.code = 'ENOTFOUND';

        expect(isTransientNetworkError(err)).to.equal(true);
    });

    it('does not classify auth failures as transient network errors', () => {
        const err = new Error('Request failed with status code 401');

        expect(isTransientNetworkError(err)).to.equal(false);
    });

    it('does not classify Spotify API errors as transient network errors', () => {
        const err = new Error('Bad Request');
        err.statusCode = 400;

        expect(isTransientNetworkError(err)).to.equal(false);
    });

    it('returns safe string message for string errors', () => {
        expect(getErrorMessage('simple error message')).to.equal('simple error message');
    });

    it('returns safe string message for Error objects', () => {
        const err = new Error('test error message');
        expect(getErrorMessage(err)).to.equal('test error message');
    });

    it('returns empty string for null/undefined errors', () => {
        expect(getErrorMessage(null)).to.equal('');
        expect(getErrorMessage(undefined)).to.equal('');
    });

    it('handles errors without message property', () => {
        const err = { code: 'ECONNREFUSED' };
        expect(isTransientNetworkError(err)).to.equal(true);
    });

    it('detects errors of the DNS server (ENOTIMP, ESERVFAIL, EREFUSED)', () => {
        const err = new Error('queryAaaa ENOTIMP api.spotify.com');
        err.code = 'ENOTIMP';
        expect(isTransientNetworkError(err)).to.equal(true);
        expect(isTransientNetworkError(new Error('queryA ESERVFAIL api.spotify.com'))).to.equal(true);
        expect(isTransientNetworkError({ code: 'EREFUSED' })).to.equal(true);
    });

    it('detects every request of axios without an answer of the server', () => {
        const err = new Error('certificate has expired');
        err.isAxiosError = true;
        err.code = 'CERT_HAS_EXPIRED';
        expect(isTransientNetworkError(err)).to.equal(true);
    });

    it('does not classify an axios error with an answer of the server as transient', () => {
        const err = new Error('Request failed with status code 403');
        err.isAxiosError = true;
        err.response = { status: 403 };
        expect(isTransientNetworkError(err)).to.equal(false);
    });

    it('does not classify the status 202 of Spotify as transient', () => {
        expect(isTransientNetworkError(new Error('202'))).to.equal(false);
    });
});

describe('DNS lookup with fallback', () => {
    const ok = (address, family) => (hostname, options, callback) =>
        setImmediate(() => callback(null, address, family));
    const fail = code => (hostname, options, callback) =>
        setImmediate(() => callback(Object.assign(new Error(`queryAaaa ${code} ${hostname}`), { code })));

    it('answers from the cache without asking the system', done => {
        const system = () => done(new Error('system asked'));
        lookupWithFallback(ok('1.2.3.4', 4), system)('api.spotify.com', {}, (err, address, family) => {
            expect(err).to.equal(null);
            expect([address, family]).to.deep.equal(['1.2.3.4', 4]);
            done();
        });
    });

    it('asks the system with the same options when the cache fails', done => {
        let reported;
        const system = (hostname, options, callback) => {
            expect(hostname).to.equal('api.spotify.com');
            expect(options).to.deep.equal({ all: true, hints: 0 });
            callback(null, [{ address: '5.6.7.8', family: 4 }]);
        };
        const lookup = lookupWithFallback(fail('ENOTIMP'), system, (hostname, error) => (reported = error.code));
        lookup('api.spotify.com', { all: true, hints: 0 }, (err, addresses) => {
            expect(err).to.equal(null);
            expect(addresses).to.deep.equal([{ address: '5.6.7.8', family: 4 }]);
            expect(reported).to.equal('ENOTIMP');
            done();
        });
    });

    it('asks the system when the cache throws', done => {
        const cached = () => {
            throw new Error('invalid family number, must be one of the {4, 6} or undefined');
        };
        lookupWithFallback(cached, ok('5.6.7.8', 4))('api.spotify.com', { family: 0 }, (err, address) => {
            expect(err).to.equal(null);
            expect(address).to.equal('5.6.7.8');
            done();
        });
    });

    it('passes the error of the system on', done => {
        lookupWithFallback(fail('ENOTIMP'), fail('ENOTFOUND'))('api.spotify.com', {}, err => {
            expect(err.code).to.equal('ENOTFOUND');
            expect(isTransientNetworkError(err)).to.equal(true);
            done();
        });
    });

    it('works with the real lookup of node', done => {
        const dns = require('node:dns');
        lookupWithFallback(fail('ENOTIMP'), dns.lookup)('localhost', { all: true }, (err, addresses) => {
            expect(err).to.equal(null);
            expect(addresses).to.be.an('array').that.is.not.empty;
            done();
        });
    });
});
