import { inject, output } from "@xaski/components";
import { Steroid } from "@xaski/components/steroid";

export class PressSteroid extends Steroid {
    press = output<boolean>(this, 'press');

    appConfig = inject(this, 'app-config');

    private _pointerDownHandler = () => {
        this.press.emit(true);
        console.log(this.appConfig);
    };

    private _pointerLeaveHandler = () => {
        this.press.emit(false);
    };

    private _pointerUpHandler = () => {
        this.press.emit(false);
    };

    initialize(): void {
        this.component.nativeElement.style.cursor = 'pointer';
        this.component.nativeElement.addEventListener('pointerdown', this._pointerDownHandler);
        this.component.nativeElement.addEventListener('pointerleave', this._pointerLeaveHandler);
        window.document.addEventListener('pointerup', this._pointerUpHandler);
    }

    dispose(deleteCache?: boolean): void {
        this.component.nativeElement.removeEventListener('pointerdown', this._pointerDownHandler);
        this.component.nativeElement.removeEventListener('pointerleave', this._pointerLeaveHandler);
        window.document.removeEventListener('pointerup', this._pointerUpHandler);

        super.dispose(deleteCache);
    }
}
