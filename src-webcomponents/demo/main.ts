/**
 * Shows the element in all its sizes, or in one: `?w=1200&h=700&layout=app&startPage=home`. Other parameters:
 * `background`, `accent`, `browse=0`, `device`, `theme=light`, `lang=de`, `edit`, `noScope`, `idle`, `offline`.
 */
import type { WebComponentElement, WebComponentTheme } from '@iobroker/web-components';

import '../src/index';
import { TAG } from '../src/constants';
import { DemoSocket } from './socket';

const params = new URLSearchParams(location.search);
const light = params.get('theme') === 'light';
document.body.classList.toggle('light', light);

const socket = new DemoSocket({
    noScope: params.has('noScope'),
    idle: params.has('idle'),
    offline: params.has('offline'),
    lang: (params.get('lang') as ioBroker.Languages) || 'en',
});
(window as unknown as { demo: DemoSocket }).demo = socket;

const settings: Record<string, string | boolean> = {};
for (const name of ['layout', 'background', 'accent', 'startPage', 'device']) {
    const value = params.get(name);
    if (value) {
        settings[name] = value;
    }
}
if (params.get('browse') === '0') {
    settings.browse = false;
}

const SIZES = [
    [900, 80],
    [560, 64],
    [380, 56],
    [280, 56],
    [400, 190],
    [320, 140],
    [560, 260],
    [760, 380],
    [240, 240],
    [180, 220],
    [260, 380],
    [320, 560],
    [390, 760],
];

const sizes = params.has('w') ? [[Number(params.get('w')), Number(params.get('h')) || 400]] : SIZES;
for (const [width, height] of sizes) {
    const figure = document.createElement('figure');
    const caption = document.createElement('figcaption');
    caption.textContent = `${width} x ${height}`;
    const element = document.createElement(TAG) as WebComponentElement;
    element.style.width = `${width}px`;
    element.style.height = `${height}px`;
    element.settings = settings;
    element.theme = { type: light ? 'light' : 'dark' } as WebComponentTheme;
    element.editMode = params.has('edit');
    element.socket = socket;
    if (!params.has('w')) {
        figure.append(caption);
    }
    figure.append(element);
    document.getElementById('all')!.append(figure);
}
