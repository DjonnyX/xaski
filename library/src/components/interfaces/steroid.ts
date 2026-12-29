import { IViewComponent } from "./view-component";
import { TEventHandler } from "../../types";
import { IInputProperty, IOutputProperty } from "../utils";
import { IProviderList } from "../../core/interfaces/providers";
import { IViewComponentTemplate } from "./view-component-template";

/**
 * ISteroid
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface ISteroid<Element = HTMLElement, Template extends IViewComponentTemplate<any> = any, Events = string, Handlers = TEventHandler> {
    get component(): IViewComponent<Element, Template, Events, Handlers>;

    get providers(): IProviderList;

    get inputs(): Array<IInputProperty>;

    get outputs(): Array<IOutputProperty>;

    recovery(): void;

    /**
     * Fires when template initialized
     */
    initialize(): void;

    /**
     * Fires when template mounted
     */
    mounted(): void;

    /**
     * Method of destroying handlers
     */
    dispose: (deleteCache?: boolean) => void;
}