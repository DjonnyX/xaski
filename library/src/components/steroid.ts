import { IProviderList } from "../core/interfaces/providers";
import { TEventHandler } from "../types";
import { IViewComponent, ISteroid, IViewComponentTemplate } from "./interfaces";
import { IInputProperty, IOutputProperty } from "./utils";

/**
 * Steroid
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export class Steroid<Element = HTMLElement, Template extends IViewComponentTemplate<any> = any, Events = string, Handlers = TEventHandler>
    implements ISteroid<Element, Template, Events, Handlers> {
    get component(): IViewComponent<Element, Template, Events, Handlers> {
        return this._component;
    }

    get providers() { return this._providers; };

    private _inputs: Array<IInputProperty> | undefined = [];
    get inputs() { return this._inputs; }

    private _outputs: Array<IOutputProperty> | undefined = [];
    get outputs() { return this._outputs; }

    constructor(private _component: IViewComponent<Element, Template, Events, Handlers>, private _providers: IProviderList) { }

    recovery(): void {
        for (const input of this._inputs) {
            input.recovery();
        }

        for (const output of this._outputs) {
            output.recovery();
        }
    }

    initialize() { }

    mounted() { }

    dispose(deleteCache?: boolean): void {
        const deleteLinks = !this._component?.cached || deleteCache;

        if (!!this._inputs) {
            for (const input of this._inputs) {
                input.dispose(deleteCache);
            }
        }
        if (deleteLinks) {
            this._inputs = undefined;
        }

        if (!!this._outputs) {
            for (const output of this._outputs) {
                output.dispose(deleteCache);
            }
        }
        if (deleteLinks) {
            this._outputs = undefined;
        }

        if (deleteLinks) {
            this._component = this._providers = undefined;
        }
    }
}
