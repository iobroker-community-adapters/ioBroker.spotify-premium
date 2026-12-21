/** Tag of the custom element; a host checks that the module defines exactly this one */
export const TAG = 'iob-spotify-player';

/** The built module, next to its manifest */
export const MODULE_FILE = 'spotify-player.js';

/** The manifest the build writes next to the module; `common.webComponents` names this one */
export const MANIFEST_FILE = 'spotify-player.json';

/** Where the build puts the module in the admin folder; the React import is relative to it */
export const MODULE_PATH = `webcomponents/${MODULE_FILE}`;

/** The green of the active buttons, if the settings have no other color */
export const DEFAULT_ACCENT = '#1ed760';

/** The states of `spotify-premium.<n>.` the player shows */
export const PLAYER_STATES = [
    'info.connection',
    'player.isPlaying',
    'player.trackId',
    'player.trackName',
    'player.artistName',
    'player.artistImageUrl',
    'player.album',
    'player.albumImageUrl',
    'player.type',
    'player.contextDescription',
    'player.playlist.id',
    'player.playlist.name',
    'player.progressMs',
    'player.durationMs',
    'player.shuffleBool',
    'player.repeatMode',
    'player.volume',
    'player.device.id',
    'player.device.name',
    'player.device.type',
] as const;

/** The states the player writes */
export type PlayerCommand =
    | 'player.pause'
    | 'player.skipPlus'
    | 'player.skipMinus'
    | 'player.shuffleBool'
    | 'player.repeatMode'
    | 'player.volume'
    | 'player.progressMs';

export const LAYOUTS = ['auto', 'bar', 'card', 'tile', 'phone', 'app'] as const;
export type LayoutSetting = (typeof LAYOUTS)[number];
export type Background = 'cover' | 'dark' | 'transparent';

/** The values of the settings of the manifest; a setting without a value is missing */
export type PlayerSettings = {
    instance?: string;
    layout?: string;
    background?: string;
    startPage?: string;
    browse?: boolean;
    showVolume?: boolean;
    showModes?: boolean;
    showLike?: boolean;
    showDevice?: boolean;
    device?: string;
    accent?: string;
};

/**
 * The instance of the setting: a host gives `spotify-premium.0`, `0` or `system.adapter.spotify-premium.0`
 *
 * @param value the setting; the first instance if empty
 */
export function getInstance(value: string | number | undefined): string {
    const match = String(value ?? '').match(/(\d+)$/);
    return `spotify-premium.${match ? match[1] : 0}`;
}

/**
 * Milliseconds as `m:ss`, or `h:mm:ss` from an hour on
 *
 * @param ms the time
 */
export function formatTime(ms: number): string {
    const total = Math.max(0, Math.floor((ms || 0) / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = String(total % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}
