import { IViewComponent } from "../components";
import { Component$1 } from "../components/utils/component-class";
import { IAppOptions } from "./interfaces";

/**
 * createApp
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const createApp = (rootName: string, componentClass: Component$1<IViewComponent<any>>, options?: IAppOptions) => {
    const root = document.querySelector(rootName);
    if (!root) {
        throw Error('The root element is not exists.')
    }

    if (!!options?.styles) {
        options?.styles?.use({ target: document.head });
    }

    const component = new componentClass();
    component.recovery();
    component.start();
    component.appendTo(root);
}
