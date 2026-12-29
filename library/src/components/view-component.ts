import { BaseComponent } from "./base-component";
import { IService, IViewComponent, IViewComponentTemplate } from "./interfaces";
import { IViewComponentOptions } from "./interfaces/view-component-options";
import {
    IInputProperty, Input, INPUT_CHANGE_EVENT_NAME, IOutputProperty, OUTPUT_EMIT_EVENT_NAME,
} from "./utils";
import { ViewComponentTemplate } from "./view-component-template";
import { ShadowElement } from './utils/shadow-element';
import { IProviderList } from "../core/interfaces/providers";
import { IProvider } from "./interfaces/provider";
import { AppService, ENABLED_CACHE_OF_CHAIN } from "../core";
import { IStyles } from "../core/interfaces/styles";
import { combineProviders, createProvider, createSelfProviders, providerInstanceAsService } from "../utils/provider";
import { VIEW_COMPONENT_CLASS_NAME } from "./const";
import { removeAttributes } from "../utils/element";
import { IModifiersList } from "../core/interfaces/modifiers";
import { createModifiers } from "../utils/modifier";
import { TEventHandler } from "../types";
import { ISteroidList } from "../core/interfaces/steroids";
import { createSteroids } from "../utils/steroid";
import { LogicalService } from "./service/logical-service";
import { EventEmitter, IEventEmitter } from "../utils/event-emitter";

customElements.define('x-shadow', ShadowElement);

const HTML_NAMESPACE_URI = "http://www.w3.org/1999/xhtml",
    SVG_NAMESPACE_URI = "http://www.w3.org/2000/svg",
    STYLE_TAG = 'style',
    DEFAULT_TAG_NAME = 'div',
    DEFAULT_USE_CACHE = false,
    DEFAULT_IS_SVG = false,
    DEFAULT_USE_SHADOW = false;

type TEvents = typeof OUTPUT_EMIT_EVENT_NAME | string;

type TOutputEventHandler = (name: string, value: any) => void;

type THandler = TEventHandler | TOutputEventHandler;

const createElement = (isSvg: boolean, selector: string, tagName: string) => {
    return document.createElementNS(isSvg ? SVG_NAMESPACE_URI : HTML_NAMESPACE_URI, selector,
        { is: tagName }) as unknown as Omit<HTMLElement, 'addEventListener' | 'removeEventListener'>;
};

const createStyleElement = () => {
    return document.createElementNS(HTML_NAMESPACE_URI, STYLE_TAG) as HTMLStyleElement;
};

/**
 * ViewComponent
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export class ViewComponent<E = HTMLElement, T extends IViewComponentTemplate<any> = any, Events = TEvents, Handlers = THandler>
    extends BaseComponent<Events, Handlers>
    implements IViewComponent<E, T, Events, Handlers> {

    static is(value: any) {
        let constructor = value?.constructor;
        while (!!constructor?.name) {
            if (constructor?.name === VIEW_COMPONENT_CLASS_NAME) {
                return true;
            }
            constructor = constructor?.prototype?.__proto__?.constructor;
        }
        return false;
    }

    private _output: IEventEmitter<Events, Handlers>;
    get __output__() { return this._output; }

    get isRoot(): boolean {
        return !this._appService || this._appService?.root === this;
    }

    private _className: string = VIEW_COMPONENT_CLASS_NAME;

    private _id: string;
    get id() { return this._id; }

    private _numberId: number;
    get numberId() { return this._numberId; }

    private _isMounted: boolean = false;
    get isMounted() { return this._isMounted; }

    private _providers: IProviderList;
    get providers() { return this._providers; }

    private _selfProviders: IProviderList;

    private _modifiers: IModifiersList;

    private _steroids: ISteroidList;

    private _parent: IViewComponent | undefined;
    set parent(v: IViewComponent | undefined) {
        if (this._parent === v) {
            return;
        }
        this._parent = v;
    }
    get parent() { return this._parent; }

    private _cached = DEFAULT_USE_CACHE;
    get cached() { return this._cached; }

    get disposed() { return this._disposed; }

    private _nativeElement: E;
    get nativeElement() {
        return this._nativeElement;
    }

    private _shadow: ShadowElement | undefined;
    get shadow() {
        return this._shadow;
    }

    _injectedShadow: boolean = false;

    _injectedLogicalService: LogicalService;

    _cacheName: string;

    private _appService: AppService;

    private _template: T;
    get template() {
        return this._template;
    }

    private _styles: HTMLStyleElement;
    get styles() { return this._styles; }

    private _isSvg: boolean = DEFAULT_IS_SVG;
    get isSvg() { return this._isSvg; }

    private _tagName: string = DEFAULT_TAG_NAME;
    get tagName() { return this._tagName; }

    private _selector: string = this._tagName;
    get selector() { return this._selector; }

    private _useShadow: boolean = DEFAULT_USE_SHADOW;
    get useShadow() { return this._useShadow; }

    private _inputs: Array<IInputProperty> | undefined = [];
    get inputs() { return this._inputs; }

    private _outputs: Array<IOutputProperty> | undefined = [];
    get outputs() { return this._outputs; }

    private _initialized: boolean = false;
    get initialized() { return this._initialized; }

    private _recovered: boolean = false;
    get recovered() { return this._recovered; }

    private _changesHandler: TOutputEventHandler = <V = any>(name: string, value: V) => {
        this.updateTemplate(name, value);
    }

    private _eventHandler: TOutputEventHandler = (name: string, value: any) => {
        const template = this._template;

        if (!!template) {
            template.updateEvent(name, value);

            if (this !== this._injectedLogicalService?.context && !!this._injectedLogicalService?.output) {
                this._injectedLogicalService.output.dispatch(OUTPUT_EMIT_EVENT_NAME, name, value);
            }

            if (!!this._modifiers) {
                for (const modifier of this._modifiers) {
                    modifier.updateEvent(name, value);
                }
            }
        }
    };

    constructor(providers: IProviderList, private _options: IViewComponentOptions) {
        super();

        const ctx = this as IViewComponent;

        this._className = ctx.constructor.name;

        const providerMap = _options.providers ?? [];

        this._useShadow = _options?.useShadow ?? DEFAULT_USE_SHADOW;
        if (this._useShadow) {
            providerMap.push({
                value: ShadowElement,
            });
        }
        const selfProviders = createSelfProviders(providerMap, providers);
        this._providers = combineProviders(providers, selfProviders);
        this._selfProviders = { ...selfProviders };

        this._appService = this._providers[AppService.name];
        this._cached = this._providers[ENABLED_CACHE_OF_CHAIN] ?? DEFAULT_USE_CACHE;

        let appProvider: IProvider;
        if (this.isRoot) {
            appProvider = {
                value: AppService,
                args: [this],
            };
        }

        if (!!appProvider) {
            const appProviderInjector = createProvider(appProvider);
            if (!!appProviderInjector) {
                this._providers[appProviderInjector.name] = appProviderInjector.value;
            }
            this._appService = this._providers[AppService.name];
        }

        let cacheProvider: IProvider;
        if (!this._cached && _options.useCache) {
            cacheProvider = {
                value: ENABLED_CACHE_OF_CHAIN,
                use: true,
            };
        }

        if (!!cacheProvider) {
            const cacheProviderInjector = createProvider(cacheProvider);
            if (!!cacheProviderInjector) {
                this._providers[cacheProviderInjector.name] = cacheProviderInjector.value;
            }
            this._cached = true;
        }

        const isLogicalComponent = _options?.template !== undefined && _options?.template !== null;
        if (isLogicalComponent) {
            this._output = new EventEmitter<Events, Handlers>();
            const logicalProvider: IProvider = {
                value: LogicalService,
                args: [this],
            }
            const logicalProviderInjector = createProvider(logicalProvider);
            this._providers[logicalProviderInjector.name] = logicalProviderInjector.value;
            this._selfProviders[logicalProviderInjector.name] = logicalProviderInjector.value;
        }

        this._injectedLogicalService = this._providers[LogicalService.name];

        if (isLogicalComponent) {
            this._template = new _options.template(this._providers);
        } else {
            this._template = new ViewComponentTemplate(this._providers) as unknown as T;
        }

        this._shadow = this._providers[ShadowElement.name];
        this._injectedShadow = !!this._shadow && !this._useShadow;

        this._numberId = this._appService.generateId();
        this._id = `${this._className}_${this._numberId}`;

        this._modifiers = createModifiers(_options.modifiers, this._template);

        this._steroids = createSteroids(_options.steroids, this as IViewComponent);

        this._cacheName = _options?.cacheName ?? isLogicalComponent ? this._className : _options.selector;

        this._tagName = _options?.tagName ?? DEFAULT_TAG_NAME;

        this._isSvg = _options?.isSvg ?? DEFAULT_IS_SVG;

        this._selector = _options?.selector ?? this._tagName;
    }

    recovery<C = any>(options?: IViewComponentOptions) {
        super.recovery();

        const ctx = this as IViewComponent, opts = this._options ?? options;

        this.createElement(opts?.style, opts?.styles, opts?.class, opts?.attributes, this._useShadow);

        if (!!this._template) {
            this._template.recovery(ctx);

            if (!!this._modifiers) {
                for (const modifier of this._modifiers) {
                    modifier.recovery(ctx);
                }
            }
        }

        if (!!this._steroids) {
            for (const steroid of this._steroids) {
                steroid.recovery();
            }
        }

        this._recovered = true;

        this.mountTemplate();

        return this as unknown as C;
    }

    start() {
        this.subscribeProps();

        this.subscribeOutputs();

        this._initialized = true;

        this.initialize();

        for (const providerName in this._selfProviders) {
            const provider = this._selfProviders[providerName];
            if (provider !== undefined && providerInstanceAsService(provider)) {
                (provider as IService).initialize();
            }
        }

        if (!!this._steroids) {
            for (const steroid of this._steroids) {
                steroid.initialize();
            }
        }
    }

    protected mountTemplate() {
        const template = this._template;
        if (!!template) {
            const props: { [name: string]: any; } = {};
            for (const input of this._inputs) {
                props[input.name] = input.get();
            }

            template.mounted(props);

            if (!!this._modifiers) {
                for (const modifier of this._modifiers) {
                    modifier.mounted(props);
                }
            }
        }
    }

    protected subscribeOutputs() {
        this._output?.addEventListener?.(OUTPUT_EMIT_EVENT_NAME as Events, this._eventHandler as Handlers);

        const template = this._template;
        if (!!template) {
            for (const id in template.components) {
                const component = template.components[id];
                if (!!component) {
                    const outputs = component.outputs;
                    if (!!outputs) {
                        for (const output of outputs) {
                            output.recovery();
                            output.addEventListener(OUTPUT_EMIT_EVENT_NAME, this._eventHandler);
                        }
                    }
                }
            }
        }

        if (!!this._steroids) {
            for (const steroid of this._steroids) {
                const outputs = steroid.outputs;
                if (!!outputs) {
                    for (const output of outputs) {
                        output.recovery();
                        output.addEventListener(OUTPUT_EMIT_EVENT_NAME, this._eventHandler);
                    }
                }
            }
        }
    }

    protected subscribeProps() {
        if (!!this._inputs) {
            for (const input of this._inputs) {
                input.recovery();
                input.addEventListener(INPUT_CHANGE_EVENT_NAME, this._changesHandler);
                (input as Input).emit();
            }
        }

        if (!!this._steroids) {
            for (const steroid of this._steroids) {
                const inputs = steroid.inputs;
                if (!!inputs) {
                    for (const input of inputs) {
                        input.recovery();
                        input.addEventListener(INPUT_CHANGE_EVENT_NAME, this._changesHandler);
                        (input as Input).emit();
                    }
                }
            }
        }
    }

    private updateTemplate<V = any>(name: string, value: V) {
        if (!!this._template) {
            this._template.update(name, value);

            if (!!this._modifiers) {
                for (const modifier of this._modifiers) {
                    modifier.update(name, value);
                }
            }
        }
    }

    protected createElement(style: string, styles: string, classes: string | undefined, attributes: { [attrName: string]: string; },
        useShadow: boolean) {
        const tagName = this._tagName, selector = this._selector;
        if (!this._nativeElement) {
            this._nativeElement = createElement(this._isSvg, selector, tagName) as E;
        }
        const element = this._nativeElement as HTMLElement;
        if (useShadow && !this._shadow) {
            this._shadow = new ShadowElement();
        }
        if (this._shadow && !this._injectedShadow && !element.contains(this._shadow)) {
            element.append(this._shadow);
        }
        if (!!classes) {
            element.setAttribute('class', classes);
        }
        if (!!style) {
            element.style = style;
        }
        if (!!attributes) {
            for (const attrName in attributes) {
                const attrValue = attributes[attrName];
                element.setAttribute(attrName, attrValue);
            }
        }
        if (styles !== undefined && styles !== null) {
            if (typeof styles !== 'string') {
                (styles as IStyles).use({ target: this._shadow?.shadowRoot ?? document.head });
            }
        }
    }

    initialize() { }

    mounted() { }

    appendTo(element: IViewComponent<any> | HTMLElement | any) {
        (this._nativeElement as HTMLElement)?.remove();
        const component = (element as IViewComponent<HTMLElement>);
        if (!!this.styles && typeof this.styles === 'string') {
            if (component.shadow) {
                component.shadow.shadowRoot.append(this.styles);
            } else {
                document.head.append(this.styles);
            }
        }
        if (!!component.nativeElement || (!!component.shadow?.shadowRoot && component.useShadow)) {
            const node = this.nativeElement as Node;
            if (!!component.shadow?.shadowRoot && component.useShadow) {
                component.shadow.shadowRoot.append(node);
            } else {
                component.nativeElement.append(node);
            }
        } else {
            const nativeElement = element as HTMLElement,
                node = this.nativeElement as Node;
            nativeElement.append(node);
        }

        this._isMounted = true;

        if (this.isRoot && !!this._appService) {
            this._appService.mount();
        }

        this.mounted();

        for (const providerName in this._selfProviders) {
            const provider = this._selfProviders[providerName];
            if (provider !== undefined && providerInstanceAsService(provider)) {
                (provider as IService).mounted();
            }
        }

        if (!!this._steroids) {
            for (const steroid of this._steroids) {
                steroid.mounted();
            }
        }
    }

    deattach() {
        const el = this._nativeElement as HTMLElement;
        el.remove();
        this._parent = undefined;
        this._isMounted = false;
    }

    fromCache(cacheName: string): IViewComponent {
        return this._appService?.fromCache(cacheName);
    }

    toCache<R = any>(cacheName: string, obj: R): void {
        this._appService?.toCache(cacheName, obj);
    }

    free(): void {
        this.dispose();
    }

    override dispose(deleteCache: boolean = false): void {
        super.dispose(deleteCache);

        const deleteLinks = !this._cached || deleteCache;

        this._initialized = this._recovered = this._isMounted = false;

        this._parent = undefined;

        if (deleteLinks) {
            this._options = undefined;

            this._appService = undefined;

            this._providers = undefined;
        }

        if (!!this._template) {
            this._template.dispose(deleteCache);
        }
        if (deleteLinks) {
            this._template = undefined;
        }

        if (!!this._inputs) {
            for (const input of this._inputs) {
                input.dispose(deleteCache);
            }
        }
        if (deleteLinks) {
            this._changesHandler = this._inputs = undefined;
        }

        if (!!this._outputs) {
            for (const output of this._outputs) {
                output.dispose(deleteCache);
            }
        }
        if (deleteLinks) {
            this._eventHandler = this._outputs = undefined;
        }

        if (!!this._steroids) {
            for (const steroid of this._steroids) {
                steroid.dispose(deleteCache);
            }
        }

        if (deleteLinks) {
            this._steroids = undefined;
        }

        if (!!this._modifiers) {
            for (const modifier of this._modifiers) {
                modifier.dispose(deleteCache);
            }
        }

        if (deleteLinks) {
            this._modifiers = undefined;
        }

        if (!!this._shadow) {
            if (!this._injectedShadow) {
                this._shadow.remove();
            }
        }
        if (deleteLinks) {
            this._shadow = undefined;
        }

        const styles = this.styles;
        if (!!styles) {
            styles.remove();
        }
        if (deleteLinks) {
            this._styles = undefined;
        }
        if (deleteLinks) {
            for (const providerName in this._selfProviders) {
                const provider = this._selfProviders[providerName];
                if (provider !== undefined && providerInstanceAsService(provider)) {
                    (provider as IService).dispose(deleteCache);
                }
            }
            this._selfProviders = undefined;
        }

        if (deleteLinks) {
            if (!!this.__output__) {
                this.__output__.dispose(deleteCache);
            }
        }

        const nativeElement = this._nativeElement as HTMLElement;
        if (!!nativeElement) {
            nativeElement.remove();
            removeAttributes(nativeElement);
        }

        if (this._cached && !deleteCache) {
            this.toCache(this._cacheName, this);
        }

        if (deleteLinks) {
            this._nativeElement = undefined;
        }
    }
}
