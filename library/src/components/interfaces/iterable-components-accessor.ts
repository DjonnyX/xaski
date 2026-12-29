import { IViewComponent } from "./view-component";
import { IViewComponentTemplate } from "./view-component-template";

/**
 * IIterableComponentsAccessor
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IIterableComponentsAccessor<E extends Element = any, Template extends IViewComponentTemplate<any> = any,
    Events extends string = any, Handlers extends Function = any> {
    [iteratorName: string]: {
        [id: string]: {
            ref: IViewComponent<E, Template, Events, Handlers>;
            index: number;
        }
    };
}
