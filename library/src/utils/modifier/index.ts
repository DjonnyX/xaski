import { IViewComponentTemplate } from "../../components/interfaces";
import { IModifierParam } from "../../components/interfaces/modifier-param";
import { IModifiersList } from "../../core/interfaces/modifiers";
import { isClass } from "../class";

/**
 * createModifiers
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const createModifiers = (list: Array<IModifierParam>, template: IViewComponentTemplate) => {
    const result: IModifiersList = [];
    if (!!list) {
        for (const modifier of list) {
            const { value, args } = modifier;
            if (isClass(modifier.value)) {
                result.push(new value(template, ...(args ?? [])));
            }
        }
    }
    return result;
};
