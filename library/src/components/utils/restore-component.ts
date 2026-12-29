import { IViewComponent, IViewComponentOptions, IViewComponentTemplate } from "../interfaces";

/**
 * restoreComponent
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const restoreComponent = <C = any>(ctx: IViewComponentTemplate, name: string,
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
