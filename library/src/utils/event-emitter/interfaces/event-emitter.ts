import { TEventHandler } from "../../../types";
import { ICachable } from "../../cachable";

/**
 * Event emitter emitter
 * @link https://github.com/DjonnyX/data-channel-router/blob/main/library/src/utils/interfaces/IEventEmitter.ts
 * @author Evgenii Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IEventEmitter<E = string, H = TEventHandler> extends ICachable {
    /**
     * Emits the event
     */
    dispatch: (event: E, ...args: Array<any>) => void;

    /**
     * Emits the event async
     */
    dispatchAsync: (event: E, ...args: Array<any>) => void;

    /**
     * Returns true if the event listener is already subscribed.
     */
    hasEventListener: (eventName: E, handler: H) => boolean;

    /**
     * Add event listener
     */
    addEventListener: (eventName: E, handler: H) => void;

    /**
     * Remove event listener
     */
    removeEventListener: (eventName: E, handler: H) => void;

    /**
     * Remove all listeners
     */
    removeAllListeners: () => void;

    /**
     * Method of destroying handlers
     */
    dispose: (deleteCache?: boolean) => void;
}
