import { IViewComponentOptions, ViewComponent, ViewComponentTemplate } from "@xaski/components";
import { NESTED_NODE_VIEW_CACHE } from "../const";

const NODE_OPTIONS: IViewComponentOptions = {
    selector: 'div',
    class: 'node-view',
};

const formatName = (name: string, enabled: boolean, count: number, pressable: boolean, press: boolean) => {
    return pressable ? `${name} [${enabled}] (${count}) [pressed: ${press}]` : `${name} [${enabled}] (${count})`;
};

export class NestedComponentTemplate extends ViewComponentTemplate {
    private _nodeName: string = '';

    private _count: number = 0;

    private _enabled = false;

    private _pressable = false;

    private _press = false;

    private updateText() {
        if (this.node) {
            this.node.nativeElement.textContent = formatName(this._nodeName, this._enabled, this._count, this._pressable, this._press);
        }
    }

    nested1Factory = () => {
        return this.cachedComponent(this, ViewComponent<HTMLDivElement>, NODE_OPTIONS);
    };

    node: ViewComponent<any> | undefined;

    mounted(props: { [name: string]: any; }): void {
        const { pressable } = props;
        this._pressable = pressable === true;
        this.node = this.createCachedComponent(this, NESTED_NODE_VIEW_CACHE, this.nested1Factory, NODE_OPTIONS);
        this.updateText();
    }

    update<V = any>(name: string, value: V): void {
        switch (name) {
            case 'value': {
                this._nodeName = value as string;
                this.updateText();
                break;
            }
            case 'count': {
                this._count = value as number;
                this.updateText();
                break;
            }
            case 'enabled': {
                this._enabled = value as boolean;
                this.updateText();
            }
        }
    }

    updateEvent<V = any>(name: string, value: V): void {
        switch (name) {
            case 'press': {
                this._press = value as boolean;
                break;
            }
        }
    }
}