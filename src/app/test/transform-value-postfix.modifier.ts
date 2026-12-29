import { IViewComponent, Modifier } from "@xaski/components";
import { IViewComponentTemplate } from "@xaski/components/interfaces";

const formatName = (value: string, pcs: string, count: number) => {
    return `${value} ${pcs}${count > 1 ? 's' : ''}`;
};

export class TransformValuePostfixModifier extends Modifier {
    constructor(template: IViewComponentTemplate, private _pcs: string) {
        super(template);
    }

    update<V = any>(name: string, value: V): void {
        switch (name) {
            case 'value': {
                const component = (this.template as any).input as IViewComponent;
                if (component) {
                    component.nativeElement.innerText = formatName(component.nativeElement.innerText, this._pcs, value as number);
                }
                break;
            }
        }
    }
};
