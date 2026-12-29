import {
    input,
    output,
    ViewComponent,
} from '@xaski/components';
import { IProviderList } from '@xaski/core/interfaces/providers';
import { TestComponentTemplate } from './test.template';

import styles from './test.styles.scss';
import { TransformValueModifier } from './transform-value.modifier';
import { TransformValuePostfixModifier } from './transform-value-postfix.modifier';

export class TestComponent extends ViewComponent {
    value = input(this, 'value', 0);

    change = output<number>(this, 'change');

    private _count: number = 0;

    private _interval: number | undefined;

    constructor(providers: IProviderList) {
        super(providers, {
            selector: 'test',
            template: TestComponentTemplate,
            modifiers: [
                { value: TransformValueModifier },
                { value: TransformValuePostfixModifier, args: ['iteration'], },
            ],
            styles,
            useShadow: true,
        });
    }

    initialize(): void {
        this.change.emit(this._count);
        this._interval = setInterval(() => {
            this._count++;
            this.value.set(this._count);
            this.change.emit(this._count);
        }, 100) as unknown as number;
    }

    override dispose(): void {
        super.dispose();

        clearInterval(this._interval);

        this.toCache(this._cacheName, this);
    }
}
