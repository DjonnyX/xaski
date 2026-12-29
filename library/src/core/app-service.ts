import { IViewComponent } from "../components";
import { AppCache } from "./app-cache";

/**
 * AppService
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export class AppService extends AppCache {
    private _isMounted: boolean = false;
    get isMointed() { return this._isMounted; }

    private _nextId: number = 0;
    get nextId() { return this._nextId; }

    get root() { return this._root; }

    private _id: number = 0;
    get id() { return this._id; }

    constructor(private _root: IViewComponent) {
        super();
    }

    generateId() {
        if (this._nextId === Number.MAX_SAFE_INTEGER) {
            this._nextId = 0;
        }
        this._nextId++;
        return this._nextId;
    }

    mount() {
        this._isMounted = true;
    }

    override dispose() {
        super.dispose();
    }
}
