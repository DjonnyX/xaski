import {
    inject,
    input,
    ViewComponent,
} from '@xaski/components';
import { IProviderList } from '@xaski/core/interfaces/providers';
import { NestedComponentTemplate } from './nested.template';
import { NestedService } from './nested.service';
import { ThemeService } from '../theme.service';
import { NESTED_CACHE } from '../const';

import styles from './nested.styles.scss';

export class NestedComponent extends ViewComponent {
    pressable = input(this, 'pressable', false);

    themeService = inject(this, ThemeService);

    nestedService = inject(this, NestedService);

    private _interval: number | undefined;

    constructor(providers: IProviderList, useCache = true) {
        super(providers, {
            selector: 'nested',
            template: NestedComponentTemplate,
            styles,
            providers: [{
                value: NestedService,
            }],
        });

        this.pressable.set(!useCache);
    }

    initialize(): void {
        console.log(this.nestedService.getItems());
    }

    override dispose(): void {
        super.dispose();

        clearInterval(this._interval);

        this.toCache(this._cacheName, this);
    }
}
