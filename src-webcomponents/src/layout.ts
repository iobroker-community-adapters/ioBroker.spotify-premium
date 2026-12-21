import type { LayoutSetting } from './constants';

/**
 * How the player arranges itself:
 * - `bar`: one row, like the bar at the bottom of the desktop app
 * - `card`: the cover on the left, title and controls on the right
 * - `tile`: the cover above title and controls
 * - `phone`: the app of a phone, with the player over the whole height
 * - `app`: the desktop app - library, page, queue and the bar at the bottom
 */
export type LayoutKind = 'bar' | 'card' | 'tile' | 'phone' | 'app';

/**
 * The layout for a box
 *
 * @param width of the element in px
 * @param height of the element in px
 * @param setting what the user chose, `auto` to go by the size
 * @param browse false: only the player, without library and search
 */
export function getLayout(width: number, height: number, setting: LayoutSetting, browse: boolean): LayoutKind {
    if (setting !== 'auto') {
        // the desktop app is nothing but the bar without its pages
        return setting === 'app' && !browse ? 'card' : setting;
    }
    if (height < 130) {
        return 'bar';
    }
    if (width >= 720 && height >= 420) {
        return browse ? 'app' : 'card';
    }
    if (width / height >= 1.25) {
        return 'card';
    }
    return height >= 440 && width >= 240 ? 'phone' : 'tile';
}
