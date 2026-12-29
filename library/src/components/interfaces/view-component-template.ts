import { IProviderList } from "../../core/interfaces/providers";
import { IComponentsAccessor } from "./components-accessor";
import { IIterableComponentsAccessor } from "./iterable-components-accessor";
import { IViewComponent } from "./view-component";
import { IViewComponentTemplateMethods } from "./view-component-template-methods";

/**
 * IViewComponentTemplate
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IViewComponentTemplate<C extends IViewComponent = any> extends IViewComponentTemplateMethods<C> {
    get iterableComponents(): IIterableComponentsAccessor;
    set iterableComponents(v: IIterableComponentsAccessor);

    get components(): IComponentsAccessor;

    get providers(): IProviderList;

    get context(): IViewComponent;

    get props(): { [propName: string]: any };
}
