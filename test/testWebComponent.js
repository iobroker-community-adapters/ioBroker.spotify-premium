// The web component <iob-spotify-player>: what the package lists, what the build wrote and what the adapter answers must fit

const { expect } = require('chai');
const fs = require('node:fs');
const path = require('node:path');
const { COMMANDS } = require('../build/lib/help');
const ioPackage = require('../io-package.json');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

const LANGUAGES = ['en', 'de', 'ru', 'pt', 'nl', 'fr', 'it', 'es', 'pl', 'uk', 'zh-cn'];
const entry = ioPackage.common.webComponents[0];
const manifest = JSON.parse(read(`admin/${entry.manifest}`));
const sources = fs
    .readdirSync(path.join(root, 'src-webcomponents/src'))
    .map(file => read(`src-webcomponents/src/${file}`))
    .join('\n');

/** Every text object of the manifest, with the path to it */
function texts(value, where = '') {
    if (!value || typeof value !== 'object') {
        return [];
    }
    if (typeof value.en === 'string') {
        return [[where, value]];
    }
    return Object.entries(value).flatMap(([key, child]) => texts(child, `${where}/${key}`));
}

describe('web component', () => {
    it('is listed in io-package.json as its manifest says', () => {
        expect(ioPackage.common.webComponents).to.have.lengthOf(1);
        expect(entry.tag).to.equal(manifest.tag);
        expect(entry.name).to.deep.equal(manifest.name);
        expect(entry.icon).to.equal(manifest.icon);
        expect(entry.size).to.deep.equal(manifest.size);
    });

    it('has its module and its icon where the manifest points to', () => {
        const folder = path.dirname(`admin/${entry.manifest}`);
        expect(fs.existsSync(path.join(root, folder, manifest.icon))).to.equal(true);
        const code = read(path.join(folder, manifest.module));
        expect(code).to.include(manifest.tag);
        // React comes from the host
        expect(code).to.include('../../../lib/esm/react-19.js');
        expect(code).to.not.match(/from\s*["']react/);
    });

    it('has every text of its settings in all languages', () => {
        const all = texts(manifest);
        expect(all.length).to.be.greaterThan(30);
        for (const [where, text] of all) {
            expect(Object.keys(text), where).to.have.members(LANGUAGES);
        }
    });

    it('has every word it shows in all languages', () => {
        const words = [...read('src-webcomponents/src/i18n.ts').matchAll(/^ {4}(\w+): (\[.*\]),$/gm)];
        expect(words.length).to.be.greaterThan(80);
        for (const [, key, list] of words) {
            // the lists hold nothing but strings
            const translations = new Function(`return ${list}`)();
            expect(translations, key).to.have.lengthOf(LANGUAGES.length);
            expect(translations.every(Boolean), key).to.equal(true);
        }
    });

    it('is shown on a tab of the settings of the instance', () => {
        const page = JSON.parse(read('admin/jsonConfig.json'));
        expect(page.type).to.equal('tabs');
        const item = page.items._player.items._webComponent;
        expect(item.webComponent).to.equal(entry.manifest);
        expect(item.settings.instance).to.equal('spotify-premium.${_instance}');
        // a setting the manifest does not know would be ignored
        const known = JSON.stringify(manifest.settings);
        for (const name of Object.keys(item.settings)) {
            expect(known).to.include(`"${name}"`);
        }
        const keys = [...Object.values(page.items).map(tab => tab.label), item.help];
        for (const lang of LANGUAGES) {
            expect(JSON.parse(read(`admin/i18n/${lang}.json`)), lang).to.include.keys(keys);
        }
    });

    it('sends only messages the adapter answers', () => {
        const known = COMMANDS.map(c => c.command);
        const used = [...sources.matchAll(/\.call(?:<[^(]*>)?\(\s*'(\w+)'/g)].map(m => m[1]);
        expect(used.length).to.be.greaterThan(8);
        expect(known).to.include.members([...new Set(used)]);
    });

    it('reads only states the adapter has', () => {
        const ids = ioPackage.instanceObjects.map(obj => obj._id);
        const list = /PLAYER_STATES = \[([^\]]*)\]/.exec(sources)[1];
        const states = [...list.matchAll(/'([\w.]+)'/g)].map(m => m[1]);
        expect(states.length).to.be.greaterThan(15);
        expect(ids).to.include.members(states);
    });
});
