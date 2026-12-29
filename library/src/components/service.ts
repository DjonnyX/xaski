import { IProviderList } from "../core/interfaces/providers";
import { combineProviders, providerInstanceAsService } from "../utils/provider";
import { IService } from "./interfaces";
import { IInputProperty, IOutputProperty } from "./utils";

/**
 * Steroid
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export class Service implements IService {
    private _providers: IProviderList;
    get providers() { return this._providers; };

    private _inputs: Array<IInputProperty> | undefined = [];
    get inputs() { return this._inputs; }

    private _outputs: Array<IOutputProperty> | undefined = [];
    get outputs() { return this._outputs; }

    constructor(private _selfProviders: IProviderList, commonProviders: IProviderList) {
        this._providers = combineProviders(commonProviders, _selfProviders);
    }

    initialize() {
        for (const providerName in this._selfProviders) {
            const provider = this._selfProviders[providerName];
            if (!!provider && providerInstanceAsService(provider)) {
                provider.initialize();
            }
        }
    }

    mounted() {
        for (const providerName in this._selfProviders) {
            const provider = this._selfProviders[providerName];
            if (!!provider && providerInstanceAsService(provider)) {
                provider.mounted();
            }
        }
    }

    dispose(deleteCache?: boolean): void {
        const deleteLinks = deleteCache;

        if (this._inputs) {
            for (const input of this._inputs) {
                input.dispose(deleteCache);
            }
        }
        if (deleteLinks) {
            this._inputs = undefined;
        }

        if (this._outputs) {
            for (const output of this._outputs) {
                output.dispose(deleteCache);
            }
        }
        if (deleteLinks) {
            this._outputs = undefined;
        }

        if (deleteLinks) {
            if (this._selfProviders) {
                for (const providerName in this._selfProviders) {
                    const provider = this._selfProviders[providerName];
                    if (!!provider && providerInstanceAsService(provider)) {
                        provider.dispose();
                    }
                }
            }
            this._selfProviders = this._providers = undefined;
        }
    }
}
