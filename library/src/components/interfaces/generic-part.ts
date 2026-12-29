import { Component$1 } from "../utils/component-class";
import { IViewComponent } from "./view-component";
import { IViewComponentOptions } from "./view-component-options";
import { IViewComponentTemplate } from "./view-component-template";

/**
 * IGenericPart
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IGenericPart<T extends IViewComponentTemplate = any, C extends IViewComponent = any> {
    name: string;
    class?: Component$1<C>;
    options?: IViewComponentOptions<T>;
    children?: Array<IGenericPart>;
}
