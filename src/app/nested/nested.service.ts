import { inject, Service } from "@xaski/components";
import { IAppConfig } from "app/interfaces";

export class NestedService extends Service {
    appConfig = inject<IAppConfig>(this, 'app-config');

    getItems() {
        return 'Hello world, ' + this.appConfig.test;
    }
}
