/**
 * The color of a cover for the background, as the Spotify app has it. Spotify allows other pages to read its covers
 * (`Access-Control-Allow-Origin: *`); if a cover cannot be read, the background stays dark.
 */

const SIZE = 24;
const cache = new Map<string, Promise<string | null>>();

function toHsl(r: number, g: number, b: number): [number, number, number] {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    const d = max - min;
    if (!d) {
        return [0, 0, l];
    }
    const s = d / (1 - Math.abs(2 * l - 1));
    const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
}

/**
 * The color that fills most of a picture, colorful ones before grey ones - dark enough for white text on it
 *
 * @param data RGBA values
 * @returns a CSS color
 */
export function pickColor(data: ArrayLike<number>): string {
    // 12 hues and one bucket for grey
    const buckets = Array.from({ length: 13 }, () => ({ weight: 0, h: 0, s: 0, l: 0 }));
    for (let i = 0; i + 3 < data.length; i += 4) {
        if (data[i + 3] < 128) {
            continue;
        }
        const [h, s, l] = toHsl(data[i], data[i + 1], data[i + 2]);
        const colorful = s > 0.2 && l > 0.12 && l < 0.92;
        const bucket = buckets[colorful ? Math.floor(h / 30) % 12 : 12];
        const weight = colorful ? 0.3 + s : 0.12;
        bucket.weight += weight;
        bucket.h += h * weight;
        bucket.s += s * weight;
        bucket.l += l * weight;
    }
    const best = buckets.reduce((a, b) => (b.weight > a.weight ? b : a));
    if (!best.weight) {
        return 'hsl(0 0% 24%)';
    }
    const h = Math.round(best.h / best.weight);
    const s = Math.round(Math.min(0.7, best.s / best.weight) * 100);
    // white text needs a dark background, and black would not be seen on the dark page
    const l = Math.round(Math.min(0.34, Math.max(0.2, best.l / best.weight)) * 100);
    return `hsl(${h} ${s}% ${l}%)`;
}

/**
 * The color of a cover
 *
 * @param url of the picture
 * @returns a CSS color, null if the picture cannot be read
 */
export function getCoverColor(url: string): Promise<string | null> {
    let color = cache.get(url);
    if (!color) {
        color = new Promise<string | null>(resolve => {
            const image = new Image();
            image.crossOrigin = 'anonymous';
            image.referrerPolicy = 'no-referrer';
            image.onload = () => {
                try {
                    const canvas = document.createElement('canvas');
                    canvas.width = SIZE;
                    canvas.height = SIZE;
                    const context = canvas.getContext('2d', { willReadFrequently: true });
                    context!.drawImage(image, 0, 0, SIZE, SIZE);
                    resolve(pickColor(context!.getImageData(0, 0, SIZE, SIZE).data));
                } catch {
                    resolve(null);
                }
            };
            image.onerror = () => resolve(null);
            image.src = url;
        });
        cache.set(url, color);
        if (cache.size > 200) {
            cache.delete(cache.keys().next().value!);
        }
    }
    return color;
}
