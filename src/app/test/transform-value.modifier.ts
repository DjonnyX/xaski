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
