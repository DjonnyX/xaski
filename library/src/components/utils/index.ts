import { IInputProperty, INPUT_CHANGE_EVENT_NAME, input, Input } from './input';
import { IOutputProperty, OUTPUT_EMIT_EVENT_NAME, output, Output } from './output';
import { inject } from './inject';
import { restoreComponent } from './restore-component';

export {
    INPUT_CHANGE_EVENT_NAME,
    OUTPUT_EMIT_EVENT_NAME,
    inject,
    input,
    Input,
    output,
    Output,
    restoreComponent,
}

export type {
    IInputProperty,
    IOutputProperty,
}
