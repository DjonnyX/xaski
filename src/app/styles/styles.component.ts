import {
    input,
    ViewComponent,
} from '@xaski/components';
import { IProviderList } from '@xaski/core/interfaces/providers';
import { StylesComponentTemplate } from './styles.template';

import styles from './styles.styles.scss';

export class StylesComponent extends ViewComponent {
    value = input(this, 'value', 0);

    private _count: number = 0;

    private _interval: number | undefined;

    constructor(providers: IProviderList) {
        super(providers, {
            selector: 'dynamic-styles',
            template: StylesComponentTemplate,
            styles,
        });
    }

    initialize(): void {
        this.value.set(this._count);
        this._interval = setInterval(() => {
            this._count++;
            this.value.set(this._count);
        }, 1000) as unknown as number;
    }

    override dispose(): void {
        super.dispose();

        clearInterval(this._interval);
    }
}
