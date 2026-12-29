import { Component$1 } from "../utils/component-class";
import { IProvider } from "./provider";
import { ISteroid } from "./steroid";

/**
 * ISteroidParam
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface ISteroidParam {
    value: Component$1<ISteroid>;
    args?: Array<any>;
    providers?: Array<IProvider>;
}
