import { IViewComponent, ViewComponent, ViewComponentTemplate } from "@xaski/components";

const formatName = (prefix: string) => {
    return `${prefix}`;
};

export class StylesComponentTemplate extends ViewComponentTemplate {
    ds: IViewComponent;

    cs: IViewComponent;

    mounted(props: { [name: string]: any; }): void {
        this.ds = this.createComponent(this.ds, this, this.context, ViewComponent<HTMLDivElement>, {
            class: 'dynamic-styles',
        });

        this.cs = this.createComponent(this.cs, this, this.context, ViewComponent<HTMLDivElement>, {
            class: 'dynamic-classes',
        });

        this.ds.nativeElement.textContent = formatName('Dynamic styles');
        this.cs.nativeElement.textContent = formatName('Dynamic classes');
    }

    update<V = any>(name: string, value: V): void {
        switch (name) {
            case 'value': {
                const v = value as number;
                this.styleMap(this.ds.nativeElement, { background: v % 2 === 0 ? 'red' : 'blue' });
                this.classMap(this.cs.nativeElement, { 'even': v % 2 === 0 });
                break;
            }
        }
    }
}
