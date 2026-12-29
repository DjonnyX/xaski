import {
    ViewComponent,
} from '@xaski/components';
import { IProviderList } from '@xaski/core/interfaces/providers';
import { AppComponentTemplate } from './app.template';
import { ThemeService } from './theme.service';
import { APP_CONFIG } from './app.config';

import styles from './app.styles.scss';

export class AppComponent extends ViewComponent {
    constructor(providers: IProviderList) {
        super(providers, {
            selector: 'app',
            template: AppComponentTemplate,
            styles,
            useShadow: true,
            providers: [{
                value: ThemeService,
            },
            {
                value: 'app-config',
                use: APP_CONFIG,
            }
            ],
        });
    }
}