import { TEventHandler } from "../../types";
import { IEventEmitter } from "../../utils/event-emitter";

/**
 * IBaseComponent
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IBaseComponent<Events = string, Handlers = TEventHandler> extends IEventEmitter<Events, Handlers> {
    recovery<C = any>(...args: Array<any>): C;
}
