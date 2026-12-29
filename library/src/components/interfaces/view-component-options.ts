import { Component$1 } from "../utils/component-class";
import { IProvider } from "./provider";
import { IModifierParam } from "./modifier-param";
import { ISteroidParam } from "./steroid-param";
import { IViewComponentTemplate } from "./view-component-template";

/**
 * IViewComponentOptions
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IViewComponentOptions<T extends IViewComponentTemplate = any> {
    /**
     * HTML tag name
     */
    tagName?: string;
    /**
     * HTML selector
     */
    selector?: string;
    /**
     * HTML class
     */
    class?: string;
    /**
     * HTML attributes
     */
    attributes?: { [attrName: string]: string; };
    /**
     * Is SVG
     */
    isSvg?: boolean;
    /**
     * Enabled shadow
     */
    useShadow?: boolean;
    /**
     * Template
     */
    template?: Component$1<T>;
    /**
     * Style
     */
    style?: string;
    /**
     * Styles
     */
    styles?: string;
    /**
     * Enable cache for reusable component instance
     */
    useCache?: boolean;
    /**
     * Cache name
     */
    cacheName?: string;
    /**
     * Modifiers
     */
    modifiers?: Array<IModifierParam>;
    /**
     * Steroids
     */
    steroids?: Array<ISteroidParam>;
    /**
     * Providers
     */
    providers?: Array<IProvider>;
}
