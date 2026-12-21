import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';

const here = dirname(fileURLToPath(import.meta.url));

/** The logo of the adapter: the module looks for it beside its folder */
function logo(): Plugin {
    return {
        name: 'demo-logo',
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                if (req.url?.endsWith('/spotify-premium.png')) {
                    res.setHeader('Content-Type', 'image/png');
                    res.end(readFileSync(resolve(here, '../../admin/spotify-premium.png')));
                } else {
                    next();
                }
            });
        },
    };
}

/** The element with invented data, without ioBroker and without Spotify: `npm run demo` */
export default {
    root: here,
    plugins: [react(), logo()],
    server: { port: 5199, fs: { allow: [resolve(here, '..')] } },
};
