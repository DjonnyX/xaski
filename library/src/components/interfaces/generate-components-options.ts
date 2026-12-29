import { Id } from "../../types";
import { IGenerateComponentsBaseOptions } from "./generate-components-base-options";

/**
 * IGenerateComponentsOptions
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export interface IGenerateComponentsOptions extends IGenerateComponentsBaseOptions {
    iteratorName?: string;
    trackBy?: string;
    trackId?: Id;
}
