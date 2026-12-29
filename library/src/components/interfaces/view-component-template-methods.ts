import { ICachable } from "../../utils/cachable";
import { IViewComponent } from "./view-component";

/**
 * IViewComponentTemplateMethods
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IViewComponentTemplateMethods<C extends IViewComponent = any> extends ICachable {
    get(propName: string): { [propName: string]: any };

    update<V = any>(name: string, value: V): void;

    mounted(props: { [name: string]: any }): void;

    updateEvent<V = any>(name: string, value: V): void;

    recovery<R = any>(ctx: IViewComponent<C>): R;

    toCache<R = any>(poolName: string, obj: R): void;

    dispose(deleteCache?: boolean): void;
}
