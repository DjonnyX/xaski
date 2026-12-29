import {
    IViewComponent, IViewComponentOptions, ViewComponent, ViewComponentTemplate,
} from "@xaski/components";
import { TestComponent } from "./test";
import { NestedComponent } from "./nested";
import { StylesComponent } from "./styles";
import { CONDITION_CACHE, NESTED_CACHE } from "./const";

const OUTPUT_CHANGE_NAME = 'change',
    CONDITION_OPTIONS: IViewComponentOptions = {
        selector: 'condition',
        class: 'condition',
    };

const formatName = (value: string) => {
    return `${value}`;
};

export class AppComponentTemplate extends ViewComponentTemplate {
    styles: IViewComponent;

    test: IViewComponent;

    output: IViewComponent;

    conditionWrapper: IViewComponent;

    nestedWrapper: IViewComponent;

    conditionFactory = () => {
        return this.cachedComponent(this.conditionWrapper.template, ViewComponent<HTMLDivElement>, CONDITION_OPTIONS);
    };

    condition: ViewComponent<any> | undefined;

    nested: NestedComponent | undefined;

    nestedFactory = () => {
        return this.cachedComponent(this.nestedWrapper.template, NestedComponent);
    };

    nestedCached: NestedComponent | undefined;

    mounted(props: { [name: string]: any; }): void {
        this.styles = this.createComponent(this.styles, this, this.context, StylesComponent, undefined);

        this.test = this.createComponent(this.test, this, this.context, TestComponent, undefined);

        this.output = this.createComponent(this.output, this, this.context, ViewComponent<HTMLDivElement>, {
            class: 'output',
        });

        this.nested = this.createComponent(this.nested, this, this.context, NestedComponent, false);

        this.conditionWrapper = this.createComponent(this.conditionWrapper, this, this.context, ViewComponent<HTMLDivElement>, {
            class: 'condition-wrapper',
        });

        this.nestedWrapper = this.createComponent(this.nestedWrapper, this, this.context, ViewComponent<HTMLDivElement>, {
            class: 'nested-wrapper',
        });
    }

    updateEvent<V = any>(name: string, value: V): void {
        super.updateEvent(name, value);

        switch (name) {
            case OUTPUT_CHANGE_NAME: {
                this.output.nativeElement.innerText = formatName(`Output: ${value as string}`);
                if (Number(value) % 2 === 1) {
                    this.condition = this.createCachedComponent(this.conditionWrapper.template, CONDITION_CACHE, this.conditionFactory);
                    this.condition.nativeElement.innerText = formatName(`Condition: ${value}`);

                    this.nestedCached = this.createCachedComponent(this.nestedWrapper.template, NESTED_CACHE, this.nestedFactory, true);
                } else {
                    if (this.condition) {
                        this.condition.dispose();
                        this.condition = undefined;
                    }
                    if (this.nestedCached) {
                        this.nestedCached.dispose();
                        this.nestedCached = undefined;
                    }
                }
                break;
            }
        }
    }
}
