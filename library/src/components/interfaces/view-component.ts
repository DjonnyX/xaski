import { IProviderList } from "../../core/interfaces/providers";
import { TEventHandler } from "../../types";
import { IEventEmitter } from "../../utils/event-emitter";
import { IInputProperty, IOutputProperty } from "../utils";
import { ShadowElement } from "../utils/shadow-element";
import { ViewComponent } from "../view-component";
import { IBaseComponent } from "./base-component";
import { IViewComponentOptions } from "./view-component-options";
import { IViewComponentTemplate } from "./view-component-template";

/**
 * IViewComponent
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IViewComponent<Element = HTMLElement, T extends IViewComponentTemplate<any> = any, Events = string, Handlers = TEventHandler>
    extends IBaseComponent<Events, Handlers> {
    /**
     * Service property
     */
    get __output__(): IEventEmitter<Events, Handlers> | undefined;

    get numberId(): number;

    get id(): string;

    get providers(): IProviderList;

    get isMounted(): boolean;

    get isRoot(): boolean;

    get useShadow(): boolean;

    get nativeElement(): Element | undefined;

    get template(): T;

    get shadow(): ShadowElement | undefined;

    get inputs(): Array<IInputProperty>;

    get outputs(): Array<IOutputProperty>;

    get recovered(): boolean;

    get initialized(): boolean;

    get cached(): boolean;

    get parent(): IViewComponent;

    set parent(v: IViewComponent);

    get disposed(): boolean;

    /**
     * Get cache
     */
    fromCache(cacheName: string): IViewComponent;

    /**
     * To cache
     */
    toCache<R = any>(poolName: string, obj: R): void;

    /**
     * Reset the component structure
     */
    recovery<C = any>(options?: IViewComponentOptions): C;

    /**
     * Attach the component
     */
    appendTo(element: IViewComponent<any> | Element): void;

    /**
     * Deattach the component
     */
    deattach(): void;

    /**
     * Start the detection changes
     */
    start(): void;

    /**
     * Fires when template initialized
     */
    initialize(): void;

    /**
     * Fires when template mounted
     */
    mounted(): void;
}
