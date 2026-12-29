import { Component$1 } from "../utils/component-class";
import { IModifier } from "./modifier";

/**
 * IModifierParam
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IModifierParam {
    value: Component$1<IModifier>;
    args?: Array<any>;
}
