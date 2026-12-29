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
