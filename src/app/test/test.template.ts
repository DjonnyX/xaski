import { IViewComponent, ViewComponent, ViewComponentTemplate } from "@xaski/components";

export class TestComponentTemplate extends ViewComponentTemplate {
    input: IViewComponent;

    mounted(props: { [name: string]: any; }): void {
        const { value } = props;

        this.input = this.createComponent(this.input, this, this.context, ViewComponent<HTMLDivElement>, {
            selector: 'div',
            class: 'text',
        });

        this.input.nativeElement.textContent = value;
    }
}
