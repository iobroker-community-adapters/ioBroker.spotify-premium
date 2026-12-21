import type { LookupAddress } from 'node:dns';

/** Codes of errors after which a request may succeed again: no connection, no answer, DNS server failed */
const TRANSIENT_CODES = new Set([
    'EAI_AGAIN',
    'ECONNABORTED',
    'ECONNREFUSED',
    'ECONNRESET',
    'EHOSTUNREACH',
    'ENETUNREACH',
    'ENOTFOUND',
    'EPIPE',
    'ETIMEDOUT',
    // answers of the DNS server (node:dns)
    'EBADRESP',
    'ENODATA',
    'ENOTIMP',
    'EREFUSED',
    'ESERVFAIL',
    'ETIMEOUT',
]);

/**
 * The text of an error of any kind
 *
 * @param error an Error, a string or anything else
 */
export function getErrorMessage(error: any): string {
    if (!error) {
        return '';
    }
    if (typeof error === 'string') {
        return error;
    }
    if (error.message) {
        return error.message;
    }
    return `${error}`;
}

/**
 * True for an error after which the same request may succeed later: a request that got no answer of the server at
 * all (DNS, connection, timeout) is always such an error. An answer of Spotify with an HTTP status is not.
 *
 * @param error the error of the request
 */
export function isTransientNetworkError(error: any): boolean {
    if (!error) {
        return false;
    }
    if (error.isAxiosError === true && !error.response) {
        return true;
    }

    const code = error.code || error.cause?.code;
    if (typeof code === 'string' && TRANSIENT_CODES.has(code)) {
        return true;
    }

    const message = getErrorMessage(error).toUpperCase();
    return (
        message.split(/[^A-Z_]+/).some(word => TRANSIENT_CODES.has(word)) ||
        message.includes('SOCKET HANG UP') ||
        message.includes('TIMEOUT')
    );
}

export type LookupCallback = (
    error: NodeJS.ErrnoException | null,
    address?: string | LookupAddress[],
    family?: number,
) => void;
export type LookupFunction = (hostname: string, options: any, callback: LookupCallback) => void;

/**
 * A lookup for axios that asks the cache first and the resolver of the system if the cache fails.
 *
 * dns-lookup-cache asks the DNS server for the IPv4 and the IPv6 addresses itself, and fails if one of the two
 * questions fails, even if the other one gave addresses: e.g. a router answers the IPv6 question with ENOTIMP.
 *
 * @param cached the lookup of dns-lookup-cache
 * @param system the lookup of node:dns (the resolver of the system)
 * @param onFallback called before the resolver of the system is asked
 */
export function lookupWithFallback(
    cached: LookupFunction,
    system: LookupFunction,
    onFallback?: (hostname: string, error: Error) => void,
): LookupFunction {
    return (hostname, options, callback) => {
        if (typeof options === 'function') {
            callback = options;
            options = {};
        }
        const fallback = (error: Error): void => {
            onFallback?.(hostname, error);
            system(hostname, options, callback);
        };
        try {
            cached(hostname, options, (error, address, family) => {
                if (error) {
                    fallback(error);
                } else {
                    callback(null, address, family);
                }
            });
        } catch (error) {
            // e.g. options that dns-lookup-cache does not know
            fallback(error as Error);
        }
    };
}
