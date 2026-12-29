import { IProvider, ProviderValue } from "../../components/interfaces/provider";
import { IProviderList } from "../../core/interfaces/providers";
import { isClass } from "../class";

const SERVICE_CLASS_NAME = 'Service',
    FUNCTION = 'function';

/**
 * providerClassAsService
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const providerClassAsService = (provider: ProviderValue): boolean => {
    let proto = provider?.__proto__;
    while (!!proto?.name) {
        if (proto?.name === SERVICE_CLASS_NAME) {
            return true;
        }
        proto = proto?.__proto__;
    }
    return false;
};

/**
 * providerInstanceAsService
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const providerInstanceAsService = (provider: ProviderValue): boolean => {
    let constructor = provider?.constructor;
    while (!!constructor?.name) {
        if (constructor?.name === SERVICE_CLASS_NAME) {
            return true;
        }
        constructor = constructor?.prototype?.__proto__?.constructor;
    }
    return false;
};

/**
 * generateProvider
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const generateProvider = (value: any, selfProviders: IProviderList | undefined,
    commonProviders: IProviderList | undefined, ...args: Array<any>) => {
    return isClass(value) ? providerClassAsService(value) ?
        new value(selfProviders ?? {}, commonProviders ?? {}, ...args) : new value(...args) :
        typeof value === FUNCTION ? value(...args) : value;
};

/**
 * getProviderValueName
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const getProviderValueName = (value: any) => {
    return isClass(value) || typeof value === FUNCTION ? value.name : String(value);
};

/**
 * generateProviderName
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const generateProviderName = (value: any, use: any): string | undefined => {
    if (value === undefined && use === undefined) {
        return undefined;
    }
    return value !== undefined ? getProviderValueName(value) : getProviderValueName(use);
};

/**
 * createProvider
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const createProvider = <P = any>(provider: IProvider | undefined, commonProviders?: IProviderList | undefined) => {
    let result: { name: string, value: P } | undefined;
    if (!!provider) {
        const { value, use, args, providers } = provider, a = args ?? [];
        const selfProviders: IProviderList = {};
        if (!!providers) {
            for (const pName in providers) {
                const p = providers[pName], selfProvider = createProvider(p, commonProviders);
                selfProviders[selfProvider.name] = selfProvider.value;
            }
        }
        if (use !== undefined) {
            result = { name: generateProviderName(value, use), value: generateProvider(use, selfProviders, commonProviders, ...a) };
        } else if (value !== undefined) {
            result = { name: generateProviderName(value, use), value: generateProvider(value, selfProviders, commonProviders, ...a) };
        }
    }
    return result;
};

/**
 * createSelfProviders
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const createSelfProviders = (providers: Array<IProvider> | undefined, commonProviders?: IProviderList | undefined) => {
    let providerList: IProviderList = {};
    if (!!providers) {
        for (const provider of providers) {
            const p = createProvider(provider, commonProviders);
            if (!!p) {
                providerList[p.name] = p.value;
            }
        }
    }
    return providerList;
};

/**
 * combineProviders
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const combineProviders = (parent: IProviderList, self: IProviderList) => {
    const providers: IProviderList = { ...parent, ...self };
    return providers;
};
