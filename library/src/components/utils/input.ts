import { EventEmitter, IEventEmitter } from "../../utils/event-emitter";

export interface IInputOptions<out V = any> {
    transform?: (value: any) => V;
}

export const INPUT_CHANGE_EVENT_NAME = 'input-change';

type Events = typeof INPUT_CHANGE_EVENT_NAME;

type InputChangeHandler<in V = any> = (name: string, value: V) => void;

type Handlers = InputChangeHandler;

/**
 * IInputProperty
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IInputProperty<V = any> extends IEventEmitter<Events, Handlers> {
    set(v: V): void;

    get(): V;

    get name(): string;
}

/**
 * Input property
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export class Input<V = any> extends EventEmitter<Events, Handlers> implements IInputProperty {
    private _observables: Array<any> = [];

    protected _flow: Array<any> = [];

    protected _value: V = undefined;
    set(v: V) {
        if (v === this._value) {
            return;
        }
        if (this._transform !== undefined) {
            this._value = this._transform(v);
        } else {
            this._value = v;
        }
        this.emitToObservables(this._value);
        this.dispatch(INPUT_CHANGE_EVENT_NAME, this._name, v);
    }
    get() { return this._value; }

    get name() { return this._name; }

    private _transform: ((value: any) => V) | undefined;

    constructor(private _name: string, initialValue: V, options?: IInputOptions) {
        super();

        this._transform = options?.transform;
        this.set(initialValue);
    }

    emit() {
        this.emitToObservables(this._value);
        this.dispatch(INPUT_CHANGE_EVENT_NAME, this._name, this._value);
    }

    private emitToObservables(value: V) {
        for (let i = 0, l = this._observables.length; i < l; i++) {
            const observable = this._observables[i];
            observable.emit(value);
        }
    }

    override dispose(deleteCache: boolean = false) {
        super.dispose(deleteCache);

        while (this._observables.length > 0) {
            const observable = this._observables.shift();
            observable.dispose(deleteCache);
        }

        if (deleteCache) {
            this._observables = undefined;
        }
    }
}

/**
 * Input property
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const input = <V = any>(ctx: any, name: string, initialValue: V, options?: IInputOptions) => {
    const ref = new Input(name, initialValue, options);
    if (!!ctx?.inputs) {
        ctx.inputs.push(ref);
    }
    return ref;
};
