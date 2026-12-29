import { EventEmitter, IEventEmitter } from "../../utils/event-emitter";
import { IViewComponent } from "../interfaces";

export const OUTPUT_EMIT_EVENT_NAME = 'output-emit';

type Events = typeof OUTPUT_EMIT_EVENT_NAME;

type OutputChangeHandler<in V = any> = (name: string, value: V) => void;

type Handlers = OutputChangeHandler;

/**
 * IOutputProperty
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IOutputProperty<V = any> extends IEventEmitter<Events, Handlers> {
    get value(): V;
}

/**
 * Output property
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export class Output<V = any> extends EventEmitter<Events, Handlers> implements IOutputProperty {
    protected _value: V = undefined;
    set value(v: V) {
        this._value = v;
        this.dispatch(OUTPUT_EMIT_EVENT_NAME, this._name, v);
    }

    get name() {
        return this._name;
    }

    constructor(private _name: string) {
        super();
    }

    emit(v: V) {
        this.value = v;
    }
}

/**
 * Output property
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const output = <V = any>(ctx: any, name: string) => {
    const ref = new Output<V>(name);
    if (!!ctx?.outputs) {
        ctx.outputs.push(ref);
    }
    return ref;
};
