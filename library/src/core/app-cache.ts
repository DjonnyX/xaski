/**
 * AppCache
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export class AppCache {
    private _pool: { [poolName: string]: Array<any>; } = {};

    fromCache<R = any>(poolName: string): R | undefined {
        if (!!this._pool[poolName]) {
            if (this._pool[poolName].length > 0) {
                return this._pool[poolName].shift();
            }
        }
        return undefined;
    }

    toCache<R = any>(poolName: string, obj: R) {
        if (!this._pool[poolName]) {
            this._pool[poolName] = [];
        }
        if (!this._pool[poolName].includes(obj)) {
            this._pool[poolName].push(obj);
        }
    }

    dispose() {
        this._pool = undefined;
    }
}
