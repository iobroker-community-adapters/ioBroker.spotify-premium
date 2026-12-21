// The messages of the web component: library, content, queue, likes (build/lib/browse.js, the compiled code)
const { expect } = require('chai');
const jsonConfig = require('../admin/jsonConfig.json');
const {
    LIBRARY_LISTS,
    contentRequests,
    isBrowseEndpoint,
    libraryRequest,
    normalizeContentItems,
    normalizeLibrary,
    normalizeQueue,
    savedScopes,
    savedUris,
} = require('../build/lib/browse');
const { messageError, spotifyError } = require('../build/lib/messages');

const ID = '4uLU6hMCjMI75M1A2tKUQC';
const params = endpoint => Object.fromEntries(new URL(`https://api.spotify.com${endpoint}`).searchParams);
const track = (id, more) => ({ type: 'track', id, uri: `spotify:track:${id}`, name: `Song ${id}`, ...more });

describe('browse: library', () => {
    it('asks for the lists with their scopes', () => {
        expect(libraryRequest({ list: 'tracks' }).endpoint).to.equal('/v1/me/tracks?limit=50');
        expect(params(libraryRequest({ list: 'albums', limit: 200, offset: '50' }).endpoint)).to.deep.equal({
            limit: '50',
            offset: '50',
        });
        expect(libraryRequest({ list: 'recent' })).to.have.property('scope', 'user-read-recently-played');
        expect(libraryRequest({ list: 'videos' })).to.have.property('reason', 'BAD_REQUEST');
        expect(libraryRequest(null)).to.have.property('reason', 'BAD_REQUEST');
    });

    it('pages the followed artists with the ID of the last one', () => {
        const request = libraryRequest({ list: 'artists', offset: ID });
        expect(params(request.endpoint)).to.deep.equal({ type: 'artist', limit: '50', after: ID });
        const data = {
            artists: {
                items: [{ id: 'a', uri: 'spotify:artist:a', name: 'A' }],
                next: 'https://...',
                cursors: { after: 'a' },
                total: 7,
            },
        };
        expect(normalizeLibrary(request, data)).to.deep.equal({
            items: [{ type: 'artist', uri: 'spotify:artist:a', id: 'a', name: 'A' }],
            total: 7,
            next: 'a',
        });
    });

    it('reads saved items, top items and what was played last', () => {
        const liked = normalizeLibrary(libraryRequest({ list: 'tracks', limit: 2, offset: 2 }), {
            items: [{ added_at: '', track: track('a') }, { track: null }],
            next: 'https://...',
            limit: 2,
            total: 9,
        });
        expect(liked.items.map(i => i.id)).to.deep.equal(['a']);
        expect(liked.next).to.equal(4);
        expect(liked.total).to.equal(9);
        const top = normalizeLibrary(libraryRequest({ list: 'topTracks' }), { items: [track('b')], next: null });
        expect(top.items[0].uri).to.equal('spotify:track:b');
        expect(top.next).to.equal(null);
        // the same song three times in a row is shown once
        const recent = normalizeLibrary(libraryRequest({ list: 'recent' }), {
            items: ['a', 'a', 'b', 'a'].map(id => ({ played_at: '', track: track(id) })),
            next: 'https://...',
        });
        expect(recent).to.deep.include({ next: null });
        expect(recent.items.map(i => i.id)).to.deep.equal(['a', 'b']);
    });

    it('asks for no scope the settings do not request', () => {
        const requested = jsonConfig.items._settings.items._oauth.scope.split(' ');
        for (const list of LIBRARY_LISTS) {
            expect(requested, list).to.include(libraryRequest({ list }).scope);
        }
        const uris = [`spotify:track:${ID}`, `spotify:artist:${ID}`];
        expect(savedScopes(uris, false)).to.deep.equal(['user-library-read', 'user-follow-read']);
        expect(savedScopes(uris, true)).to.deep.equal(['user-library-modify', 'user-follow-modify']);
        expect(requested).to.include.members([...savedScopes(uris, false), ...savedScopes(uris, true)]);
        expect(requested).to.include('user-read-playback-state');
    });
});

describe('browse: content', () => {
    it('uses the endpoints and limits Spotify has since February 2026', () => {
        const playlist = contentRequests({ uri: `https://open.spotify.com/playlist/${ID}?si=x` });
        expect(playlist.uri).to.equal(`spotify:playlist:${ID}`);
        expect(playlist.items.endpoint).to.match(new RegExp(`^/v1/playlists/${ID}/items\\?`));
        const artist = contentRequests({ uri: `spotify:artist:${ID}`, limit: 50 });
        expect(params(artist.items.endpoint)).to.deep.equal({ limit: '10', include_groups: 'album,single' });
        expect(contentRequests({ uri: `spotify:show:${ID}`, offset: 50 }).items.endpoint).to.equal(
            `/v1/shows/${ID}/episodes?limit=50&offset=50`,
        );
        expect(contentRequests({ uri: `spotify:track:${ID}` })).to.have.property('reason', 'BAD_REQUEST');
        expect(contentRequests({})).to.have.property('reason', 'BAD_REQUEST');
    });

    it('reads the entries of a playlist in the new and the old form', () => {
        const request = contentRequests({ uri: `spotify:playlist:${ID}` });
        const page = normalizeContentItems(request, {
            items: [
                { item: track('a', { artists: [{ name: 'X', uri: 'spotify:artist:x' }] }) },
                { track: track('b') },
                { item: null },
                // a local file cannot be played over the API
                { item: { type: 'track', id: null, uri: 'spotify:local:x', name: 'File' } },
                { item: { type: 'episode', id: 'e', uri: 'spotify:episode:e', name: 'Talk' } },
            ],
            next: null,
            total: 5,
        });
        expect(page.items.map(i => i.uri)).to.deep.equal(['spotify:track:a', 'spotify:track:b', 'spotify:episode:e']);
        expect(page.items[0].artistUris).to.deep.equal(['spotify:artist:x']);
        expect(page.next).to.equal(null);
    });

    it('reads the queue', () => {
        const queue = normalizeQueue({
            currently_playing: track('a'),
            queue: [
                track('b'),
                { type: 'episode', id: 'e', uri: 'spotify:episode:e', name: 'Talk', show: { name: 'Show', uri: 'u' } },
            ],
        });
        expect(queue.current.id).to.equal('a');
        expect(queue.items.map(i => i.type)).to.deep.equal(['track', 'episode']);
        expect(queue.items[1]).to.include({ album: 'Show', albumUri: 'u' });
        expect(normalizeQueue(null)).to.deep.equal({ current: null, items: [] });
    });
});

describe('browse: likes and errors', () => {
    it('checks the URIs', () => {
        expect(savedUris({ uri: `spotify:track:${ID}` })).to.deep.equal([`spotify:track:${ID}`]);
        expect(savedUris({ uris: [`spotify:track:${ID}`, `spotify:track:${ID}`] })).to.have.length(1);
        // the adapter does not ask for the scope to change playlists
        expect(savedUris({ uri: `spotify:playlist:${ID}` })).to.have.property('reason', 'BAD_REQUEST');
        expect(savedUris({})).to.have.property('reason', 'BAD_REQUEST');
        const many = Array.from({ length: 41 }, (_, i) => `spotify:track:${ID}${i}`);
        expect(savedUris({ uris: many })).to.have.property('reason', 'BAD_REQUEST');
    });

    it('tells a refused page from a broken connection', () => {
        for (const endpoint of [
            '/v1/me/tracks?limit=50',
            '/v1/me/library/contains?uris=x',
            '/v1/me/player/queue',
            '/v1/artists/x/albums?limit=10',
            '/v1/search?q=x',
        ]) {
            expect(isBrowseEndpoint(endpoint), endpoint).to.equal(true);
        }
        for (const endpoint of ['/v1/me', '/v1/me/player', '/v1/me/player/devices', '/v1/me/player/play?device_id=x']) {
            expect(isBrowseEndpoint(endpoint), endpoint).to.equal(false);
        }
    });

    it('names a missing scope', () => {
        const refused = spotifyError(403, { error: { status: 403, message: 'Insufficient client scope' } });
        expect(messageError(refused)).to.include({ reason: 'INSUFFICIENT_SCOPE', status: 403 });
        expect(messageError(spotifyError(403, { error: { message: 'x' } }))).to.include({ reason: 'FORBIDDEN' });
    });
});
