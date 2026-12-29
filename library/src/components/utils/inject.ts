import { getProviderValueName } from "../../utils/provider";
import { IService, ISteroid, IViewComponent } from "../interfaces";
import { ProviderValue } from "../interfaces/provider";

/**
 * inject
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const inject = <C = any>(ctx: IViewComponent<any> | ISteroid<any> | IService, providerValue: ProviderValue<C>) => {
    const providers = ctx.providers, providerName = getProviderValueName(providerValue), provider = providers?.[providerName];
    return provider as C;
}
