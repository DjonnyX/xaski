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
