import { IInputProperty } from "../utils";
import { IViewComponentTemplate } from "./view-component-template";
import { IViewComponentTemplateMethods } from "./view-component-template-methods";

/**
 * IModifier
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IModifier extends Omit<IViewComponentTemplateMethods, 'generateComponents' | 'generateComponentsForEach'> {
    get template(): IViewComponentTemplate;
}
