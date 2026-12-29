import { IViewComponent } from "../interfaces";

/**
 * LogicalService
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export class LogicalService {
    get context() { return this._context; }
    get template() { return this._context?.template; }
    get output() { return this._context?.__output__; }

    constructor(private _context: IViewComponent) { }
}
