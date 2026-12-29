import { IProviderList } from "../core/interfaces/providers";
import { VIEW_COMPONENT_CLASS_NAME } from "./const";
import {
    ComponentFactory,
    IClassMap, IComponentsAccessor, IGenericPart, IIterableComponentsAccessor, IStyleMap, IViewComponent, IViewComponentOptions,
    IViewComponentTemplate,
} from "./interfaces";
import { ViewComponent } from "./view-component";
import { IGenerateComponentsOptions } from "./interfaces/generate-components-options";
import { IGenerateComponentsForEachOptions } from "./interfaces/generate-components-for-each-options";
import { Id } from "../types";
import { Component$1 } from "./utils/component-class";

interface ICachedComponentOptions {
    iteratorName?: string;
    nodeName?: string;
}

interface ICreateCachedComponentOptions {
    mounted?: boolean;
}

const INDEX = 'index';

export class ViewComponentTemplate<C extends IViewComponent = any> implements IViewComponentTemplate {
    get providers() { return this._providers; }

    private _props: { [propName: string]: any } = {};
    get props() { return this._props; }

    private _factories: { [name: string]: () => void; } = {};

    private _iterableComponents: IIterableComponentsAccessor = {};
    set iterableComponents(v: IIterableComponentsAccessor) {
        if (this._iterableComponents === v) {
            return;
        }
        this._iterableComponents = v;
    }
    get iterableComponents() { return this._iterableComponents; }

    private _components: IComponentsAccessor = {};
    get components() { return this._components; }

    private _context: C;
    get context() { return this._context; };

    constructor(private _providers: IProviderList) { }

    get(propName: string) { return this._props[propName]; }

    private generateIterableCacheId(nodeName: string, trackId: Id) {
        return `${nodeName}-${trackId}`;
    }

    protected generateComponentsForEach<I = any, C extends IViewComponent<any> = any>(iteratorName: string, descriptor: IGenericPart, list: Array<I>,
        trackBy: string, iteratorBody: (context: C, item: I, index: number) => void, context: IViewComponent<any>,
        options?: IGenerateComponentsForEachOptions): void {
        if (!iteratorName) {
            throw Error('The argument "iteratorName" is required.');
        }
        if (!descriptor) {
            throw Error('The argument "descriptor" is required.');
        }
        if (!trackBy) {
            throw Error('The argument "trackBy" is required.');
        }
        if (!context) {
            throw Error('The argument "context" is required.');
        }
        if (!this.context.template.iterableComponents[iteratorName]) {
            this.context.template.iterableComponents[iteratorName] = {};
        }
        const items = list ?? [], usedCache: Array<Id> = [];
        let cache = this.context.template.iterableComponents[iteratorName];
        for (let i = 0, l = items.length; i < l; i++) {
            const item = items[i];
            if (!item) {
                console.warn(`Method "generateComponentForEach" skip the item with index "${i}". Because the item is empty.`);
                continue;
            }
            const trackId = trackBy === INDEX ? i : (item as any)[trackBy];
            if (trackId === undefined) {
                console.warn(`Method "generateComponentForEach" skip the item with index "${i}". Because the trackId of the item is empty.`);
                continue;
            }
            const refCacheId = this.generateIterableCacheId(descriptor.name, trackId), iterableCache = cache?.[refCacheId],
                mounted = options?.mounted ?? true;
            if (!!iterableCache) {
                const { ref } = iterableCache as { ref: IViewComponent<any> };
                let recovered = false;
                if (!ref.recovered) {
                    ref.recovery();
                    recovered = true;
                }
                if (cache[refCacheId].index !== i || recovered) {
                    ref.appendTo(context);
                    ref.parent = context;
                }
                cache[refCacheId].index = i;
                if (iteratorBody !== undefined) {
                    iteratorBody(ref as C, item, i);
                }
            } else {
                const iterableComponent = this.generateComponents(descriptor, context, { mounted, iteratorName, trackBy, trackId }) as C;
                cache[refCacheId] = {
                    index: i,
                    ref: iterableComponent,
                };
                if (iteratorBody !== undefined) {
                    iteratorBody(iterableComponent, item, i);
                }
            }
            usedCache.push(refCacheId);
        }

        if (!!cache) {
            const deleteCache = !context.cached;
            for (const id in cache) {
                if (usedCache.includes(id)) {
                    continue;
                }
                const item = cache[id];
                if (!!item) {
                    const { ref } = item;
                    if (!!ref) {
                        ref.dispose(deleteCache);
                    }
                    delete cache[id];
                }
            }
        }
    }

    protected generateComponents(descriptor: IGenericPart, context: IViewComponent<any>, options?: IGenerateComponentsOptions): IViewComponent {
        if (!descriptor) {
            throw Error('The argument "descriptor" is required.');
        }
        if (!descriptor) {
            throw Error('The argument "context" is required.');
        }
        if (!this.context?.template?.components) {
            return;
        }

        return this._generateComponent(descriptor, context, options);
    }

    private _generateComponent(descriptor: IGenericPart, context: IViewComponent, options?: IGenerateComponentsOptions) {
        const node: IGenericPart = descriptor, trackId = options?.trackId,
            cacheName = descriptor.options?.cacheName ?? descriptor.options?.selector ?? descriptor.class.name,
            nodeName = options?.iteratorName !== undefined && trackId !== undefined ? this.generateIterableCacheId(node.name, trackId) : node.name,
            factory = () => {
                return this.cachedComponent(context.template, node.class ?? ViewComponent, node.options, {
                    iteratorName: options?.iteratorName,
                    nodeName,
                });
            };

        this._factories[cacheName] = factory;

        const mounted = options?.mounted ?? true,
            component = this.createCachedComponent(context.template, cacheName, factory, node.options, {
                mounted,
            });
        (this as any)[nodeName] = component;

        const children = descriptor.children;
        if (!!children) {
            for (let i = 0, l = descriptor.children.length; i < l; i++) {
                const childDescriptor = descriptor.children[i];
                this._generateComponent(childDescriptor, component, {
                    mounted: true,
                });
            }
        }
        return component;
    }

    protected component = <C = any>(ctx: IViewComponentTemplate,
        componentClass: Component$1<IViewComponent<C>>, options?: IViewComponentOptions) => {
        const ref = new componentClass(ctx.providers, options) as IViewComponent<any, any, any>;
        ctx.components[ref.id] = ref;
        ref.recovery();
        ref.start();
        return ref;
    }

    protected createComponent = <C = any, M = any>(prop: IViewComponent<any>, ctx: IViewComponentTemplate, mountTo: IViewComponent<M>,
        componentClass: Component$1<any>, options?: IViewComponentOptions | any) => {
        if (mountTo?.cached) {
            throw Error(`You cannot use the "createComponent" procedure to create an object instance within a cached item chain. The "createCachedComponent" procedure must be used.`);
        }
        let comp: IViewComponent = prop;
        if (!comp) {
            comp = this.component(ctx, componentClass, options);
        }
        if (mountTo !== undefined) {
            comp.appendTo(mountTo);
        }
        return comp as C;
    }

    protected cachedComponent = <C = IViewComponent, O = any>(ctx: IViewComponentTemplate,
        componentClass: Component$1<C>, componentOptions?: IViewComponentOptions | O, options?: ICachedComponentOptions): C => {
        if (!ctx) {
            return;
        }

        const ref = new componentClass(ctx.providers, componentOptions) as ViewComponent<any, any, any>;

        ctx.components[ref.id] = ref;

        if (!ref.recovered) {
            ref.recovery();
            ref.start();
        }
        return ref as C;
    }

    protected createCachedComponent = <C = any, M = any>(ctx: IViewComponentTemplate, cacheName: string,
        componentfactory: ComponentFactory, componentOptions?: IViewComponentOptions | any, options?: ICreateCachedComponentOptions) => {
        const comp = this.restoreComponent(ctx, cacheName, componentfactory, componentOptions),
            mounted = options?.mounted ?? true;
        if (mounted && !!comp) {
            comp.appendTo(ctx.context);
        }
        return comp;
    }

    protected restoreComponent = <C = any>(ctx: IViewComponentTemplate, name: string,
        factory: () => IViewComponent, options?: IViewComponentOptions | any): C => {
        let ref: IViewComponent;
        const cache = ctx?.context?.cached ? ctx?.context?.fromCache(name) : undefined;
        if (!!cache) {
            if (!cache.recovered) {
                cache.recovery(options);
                cache.start();
            }
            ref = cache as IViewComponent;
        } else {
            ref = factory();
        }
        return ref as C;
    }

    protected effectBy(name: string, updater: () => void, ...args: Array<string>) {
        for (const arg of args) {
            switch (name) {
                case arg: {
                    updater();
                    break;
                }
            }
        }
    }

    protected classMap = (element: Element, map: IClassMap): void => {
        if (!element || !map) {
            return;
        }

        for (const className in map) {
            const active = map[className];
            if (active) {
                if (!element.classList.contains(className)) {
                    element.classList.add(className);
                }
            } else {
                if (element.classList.contains(className)) {
                    element.classList.remove(className);
                }
            }
        }
    }

    protected styleMap = (element: HTMLElement, map: IStyleMap): void => {
        if (!element || !map) {
            return;
        }

        let inline = '';
        for (const propName in map) {
            const value = map[propName];
            inline += `${propName}: ${value};`;
        }

        element.style = inline;
    }

    update<V = any>(name: string, value: V): void {
        this._props[name] = value;
    }

    mounted(props: { [name: string]: any }): void {
        this._props = props;
    }

    initialize(props: { [name: string]: any }): void {
        this._props = props;
    }

    updateEvent<V = any>(name: string, value: V): void { }

    recovery<R = any>(ctx: IViewComponent<C>): R {
        this._context = ctx as unknown as C;
        return this as unknown as R;
    }

    free() {
        this.dispose();
    }

    toCache<R = any>(poolName: string, obj: R): void {
        if (obj instanceof ViewComponent && (obj as ViewComponent)?.cached) {
            throw Error(`You cannot set the cache manually to this item type (${VIEW_COMPONENT_CLASS_NAME}). The cache is set automatically for this item.`);
        }
        this.context?.toCache(poolName, obj);
    }

    dispose(deleteCache = false): void {
        const deleteLinks = !this.context?.cached || deleteCache;

        for (const name in this._components) {
            const component = this._components[name];
            if (!!component) {
                component.dispose(deleteCache);
            }
        }

        for (const name in this._iterableComponents) {
            const map = this._iterableComponents[name];
            if (!!map) {
                for (const id in map) {
                    const item = map[id];
                    if (!!item) {
                        const { ref } = item;
                        if (!!ref) {
                            ref.dispose(deleteCache);
                        }
                    }
                }
            }
        }

        if (deleteLinks) {
            for (const name in this._components) {
                delete this._components[name];
            }

            for (const name in this._iterableComponents) {
                const map = this._iterableComponents[name];
                if (!!map) {
                    for (const id in map) {
                        delete map[id];
                    }
                }
                delete this._iterableComponents[name];
            }

            for (const name in this._factories) {
                delete this._factories[name];
            }
        }

        if (deleteLinks) {
            this._iterableComponents = this._components = this._context = this._providers = this._props = undefined;
        }
    }
}
