import { IViewComponent } from "../../components/interfaces";
import { ISteroidParam } from "../../components/interfaces/steroid-param";
import { ISteroidList } from "../../core/interfaces/steroids";
import { isClass } from "../class";
import { combineProviders, createSelfProviders } from "../provider";

/**
 * createSteroids
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const createSteroids = (list: Array<ISteroidParam>, component: IViewComponent<any>) => {
    const result: ISteroidList = [];
    if (!!list) {
        for (const steroid of list) {
            const { value, args } = steroid;
            if (isClass(steroid.value)) {
                const commonProviders = component.providers,
                    selfProviders = createSelfProviders(steroid.providers),
                    providers = combineProviders(commonProviders, selfProviders),
                    a = [(args ?? [])].flat();
                result.push(new value(component, providers, ...a));
            }
        }
    }
    return result;
};
