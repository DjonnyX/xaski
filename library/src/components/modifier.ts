import { IViewComponentTemplate, IViewComponent, IModifier, IGenericPart } from "./interfaces";

/**
 * Modifier
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export class Modifier implements IModifier {
    get template(): IViewComponentTemplate {
        return this._template;
    }

    private _props: { [propName: string]: any } = {};
    get props() { return this._props; }

    constructor(private _template: IViewComponentTemplate) { }

    get(propName: string) { return this._props[propName]; }

    effectBy(name: string, updater: () => void, ...args: Array<string>) {
        for (const arg of args) {
            switch (name) {
                case arg: {
                    updater();
                    break;
                }
            }
        }
    }

    update<V = any>(name: string, value: V): void {
        this._props[name] = value;
    }

    mounted(props: { [name: string]: any; }): void {
        this._props = props;
    }

    initialize(props: { [name: string]: any; }): void {
        this._props = props;
    }

    updateEvent<V = any>(name: string, value: V): void { }

    recovery<C = any>(ctx: IViewComponent): C { return this._template as unknown as C; }

    toCache<R = any>(poolName: string, obj: R): void { }

    free(): void { }

    dispose(deleteCache?: boolean): void {
        const deleteLinks = !this._template?.context.cached || deleteCache;

        if (deleteLinks) {
            this._template = this._props = undefined;
        }
    }
}
