import {
    inject,
    input,
    output,
    ViewComponent,
} from '@xaski/components';
import { IProviderList } from '@xaski/core/interfaces/providers';
import { NestedComponentTemplate } from './node.template';
import { NESTED_NODE_CACHE } from '../const';
import { IAppConfig } from 'app/interfaces';
import { PressSteroid } from './press.steroid';

import styles from './node.styles.scss';

export class NodeComponent extends ViewComponent {
    value = input(this, 'value', '');

    count = input(this, 'count', 0);

    enabled = input(this, 'enabled', false);

    pressable = input(this, 'pressable', false);

    change = output<number>(this, 'change');

    appConfig = inject<IAppConfig>(this, 'app-config');

    private _count = 0;

    private _interval: number | undefined;

    constructor(providers: IProviderList, params: { num: number, pressable: boolean }) {
        super(providers, {
            selector: `node${params.num}`,
            template: NestedComponentTemplate,
            steroids: params.pressable ? [
                { value: PressSteroid },
            ] : undefined,
            styles,
        });

        this.pressable.set(params.pressable);
    }

    initialize(): void {
        this.enabled.set(this.appConfig.test);
        this._interval = setInterval(() => {
            this._count++;
            this.count.set(this._count);
        }, 0) as unknown as number;
    }

    override dispose(): void {
        super.dispose();

        clearInterval(this._interval);

        this.toCache(NESTED_NODE_CACHE, this);
    }
}
