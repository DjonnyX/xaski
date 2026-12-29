# Xaski

An experimental framework for building SPAs (Single-Page Applications).

<img width="1033" height="205" alt="logo2-1" src="https://github.com/user-attachments/assets/151c7333-430d-459d-8043-81b3d5816b69" />


The primary goal of this framework is to achieve maximum performance while conserving resources. If a component is marked as "cacheable," it is added to a reuse pool upon removal, and its state is reset. When a new instance of that component is required, the framework retrieves an existing, reset instance from the cache—saving the resources typically spent on instantiation and reducing the workload on the garbage collector.

[Live example](https://xaski.eugene-grebennikov.pro/)

Key advantages:
- Small footprint (~20 KB)
- Extremely high rendering speed, thanks to component instance caching
- Includes all essential features for developing complex web applications: components, external stylesheets, "procedural" templates, providers, services, "steroids," and modifiers.
- Support for style encapsulation via Shadow DOM.

Modifiers are designed to alter a component's state and properties; a list of modifiers can be applied.
"Steroids" are intended to extend a component's functionality; a list of steroids can be applied.

Challenges:
- Defining templates can be relatively complex.

Note:
- This concept could be implemented using either a custom HTML-based template parser or a JSX-based parser to make defining templates more convenient.


Example of a component:

```ts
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
```

Example template:

```ts
import {
    IViewComponent, IViewComponentOptions, ViewComponent, ViewComponentTemplate,
} from "@xaski/components";
import { NodeComponent } from "./node";
import { NESTED_NODE_CACHE, NESTED_WRAPPER_CACHE } from "./const";

const WRAPPER_OPTIONS: IViewComponentOptions = {
    selector: 'div',
    class: 'wrapper',
}

export class NestedComponentTemplate extends ViewComponentTemplate {
    wrapper: IViewComponent;

    pressable = true;

    wrapperFactory = () => {
        return this.cachedComponent(this, ViewComponent<HTMLDivElement>, WRAPPER_OPTIONS);
    };

    nested1Factory = () => {
        return this.cachedComponent(this, NodeComponent, { num: 1, pressable: this.pressable });
    };

    nested2Factory = () => {
        return this.cachedComponent(this, NodeComponent, { num: 2, pressable: this.pressable });
    };

    nested3Factory = () => {
        return this.cachedComponent(this, NodeComponent, { num: 3, pressable: this.pressable });
    };

    node1: NodeComponent | undefined;

    node2: NodeComponent | undefined;

    node3: NodeComponent | undefined;

    mounted(props: { [name: string]: any; }): void {
        const { pressable } = props;
        this.pressable = pressable === true;

        this.wrapper = this.createCachedComponent(this, NESTED_WRAPPER_CACHE, this.wrapperFactory, WRAPPER_OPTIONS);

        this.node1 = this.createCachedComponent(this.wrapper.template, NESTED_NODE_CACHE, this.nested1Factory, { num: 1, pressable: this.pressable });
        this.classMap(this.node1.nativeElement, { 'node1': true });
        this.node1.value.set(`Nested 1`);

        this.node2 = this.createCachedComponent(this.node1.template, NESTED_NODE_CACHE, this.nested2Factory, { num: 2, pressable: this.pressable });
        this.classMap(this.node2.nativeElement, { 'node2': true });
        this.node2.value.set(`Nested 2`);

        this.node3 = this.createCachedComponent(this.node2.template, NESTED_NODE_CACHE, this.nested3Factory, { num: 3, pressable: this.pressable });
        this.classMap(this.node3.nativeElement, { 'node3': true });
        this.node3.value.set(`Nested 3`);
    }

    dispose(): void {
        super.dispose();

        this.toCache(NESTED_NODE_CACHE, this.node1);

        this.toCache(NESTED_NODE_CACHE, this.node2);

        this.toCache(NESTED_NODE_CACHE, this.node3);
    }
}
```

Example of a modifier:

```ts
import { IViewComponent, Modifier } from "@xaski/components";

const formatName = (value: string) => {
    return `Transformed: ${value}`;
};

export class TransformValueModifier extends Modifier {
    update<V = any>(name: string, value: V): void {
        switch (name) {
            case 'value': {
                const component = (this.template as any).input as IViewComponent;
                if (component) {
                    component.nativeElement.innerText = formatName(value as string);
                }
                break;
            }
        }
    }
};
```

Example of a steroid:

```ts
import { inject, output } from "@xaski/components";
import { Steroid } from "@xaski/components/steroid";

export class PressSteroid extends Steroid {
    press = output<boolean>(this, 'press');

    appConfig = inject(this, 'app-config');

    private _mouseDownHandler = () => {
        this.press.emit(true);
        console.log(this.appConfig);
    };

    private _mouseLeaveHandler = () => {
        this.press.emit(false);
    };

    private _mouseUpHandler = () => {
        this.press.emit(false);
    };

    initialize(): void {
        this.component.nativeElement.addEventListener('mousedown', this._mouseDownHandler);
        this.component.nativeElement.addEventListener('mouseleave', this._mouseLeaveHandler);
        window.document.addEventListener('mouseup', this._mouseUpHandler);
    }

    dispose(deleteCache?: boolean): void {
        this.component.nativeElement.removeEventListener('mousedown', this._mouseDownHandler);
        this.component.nativeElement.removeEventListener('mouseleave', this._mouseLeaveHandler);
        window.document.removeEventListener('mouseup', this._mouseUpHandler);

        super.dispose(deleteCache);
    }
}
```

# LICENSE
Copyright (c) 2026 Evgenii Alexandrovich Grebennikov (djonnyx@gmail.com tg: http://t.me/djonnyx)
