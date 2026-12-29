import { TEventHandler } from "../../types";
import { ICachable } from "../cachable";

/**
 * Simple event emitter
 * @link The commertial fork of https://github.com/DjonnyX/ng-virtual-list/blob/19.x/projects/ng-virtual-list/src/lib/utils/event-emitter.ts
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * The commertial fork https://github.com/djonnyx/ng-virtual-list
 * All rights reserved.
 */
export class EventEmitter<E = string, H = TEventHandler> implements ICachable {
    protected _listeners: {
        [eventName: string]: Array<TEventHandler>,
    } = {};

    protected _disposed: boolean = false;

    constructor() { }

    recovery<C = any>(...args: Array<any>) {
        this._listeners = {};
        this._disposed = false;
        return this as unknown as C;
    }

    free(): void {
        this.dispose();
    }

    /**
     * Emits the event
     */
    dispatch(event: E, ...args: Array<any>): void {
        if (!this._listeners) {
            return;
        }
        const ctx = this;
        const listeners = this._listeners[event as string];
        if (!!listeners) {
            for (let i = 0, l = listeners.length; i < l; i++) {
                const listener = listeners[i];
                if (listener) {
                    listener.apply(ctx, args);
                }
            }
        }
    }

    /**
     * Emits the event async
     */
    dispatchAsync(event: E, ...args: Array<any>): void {
        if (!this._listeners) {
            return;
        }
        queueMicrotask(() => {
            if (!this._listeners) {
                return;
            }
            this.dispatch(event, ...args);
        });
    }

    /**
     * Returns true if the event listener is already subscribed.
     */
    hasEventListener(eventName: E, handler: H): boolean {
        if (!this._listeners) {
            return;
        }
        const event = eventName as string;
        if (this._listeners.hasOwnProperty(event)) {
            const listeners = this._listeners[event];
            const index = listeners.findIndex(v => v === handler);
            if (index > -1) {
                return true;
            }
        }
        return false
    }

    /**
     * Add event listener
     */
    addEventListener(eventName: E, handler: H): void {
        if (!this._listeners) {
            return;
        }
        const event = eventName as string;
        if (!this._listeners.hasOwnProperty(event)) {
            this._listeners[event] = [];
        }
        this._listeners[event].push(handler as TEventHandler);
    }

    /**
     * Remove event listener
     */
    removeEventListener(eventName: E, handler: H): void {
        if (!this._listeners) {
            return;
        }
        const event = eventName as string;
        if (!this._listeners.hasOwnProperty(event)) {
            return;
        }
        const listeners = this._listeners[event], index = listeners.findIndex(v => v === handler);
        if (index > -1) {
            listeners.splice(index, 1);

            if (listeners.length === 0) {
                delete this._listeners[event];
            }
        }
    }

    /**
     * Remove all listeners
     */
    removeAllListeners() {
        if (!this._listeners) {
            return;
        }
        const events = Object.keys(this._listeners);
        while (events.length > 0) {
            const event = events.pop();
            if (!!event) {
                const listeners = this._listeners[event];
                if (!!listeners) {
                    while (listeners.length > 0) {
                        const listener = listeners.pop();
                        if (listener !== undefined) {
                            this.removeEventListener(event as E, listener as H);
                        }
                    }
                }
            }
        }
    }

    /**
     * Method of destroying handlers
     */
    dispose(deleteCache?: boolean) {
        this._disposed = true;

        this.removeAllListeners();

        this._listeners = undefined;
    }
}
