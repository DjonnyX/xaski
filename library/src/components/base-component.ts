import { TEventHandler } from "../types";
import { EventEmitter } from "../utils/event-emitter";
import { IBaseComponent } from "./interfaces/base-component";

/**
 * BaseComponent
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export class BaseComponent<Events = string, Handlers = TEventHandler>
    extends EventEmitter<Events, Handlers>
    implements IBaseComponent<Events, Handlers> {
    override recovery<C = any>(...args: Array<C>) {
        super.recovery(args);
        return this as unknown as C;
    }

    override free(): void {
        super.free();
    }

    override dispose(deleteCache?: boolean) {
        super.dispose(deleteCache);
    }
}
