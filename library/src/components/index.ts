import { BaseComponent } from './base-component';
import { ViewComponent } from './view-component';
import { Steroid } from './steroid';
import { Modifier } from './modifier';
import { Service } from './service';
import { ViewComponentTemplate } from './view-component-template';
import { IBaseComponent } from './interfaces/base-component';
import {
    IViewComponentOptions, IViewComponent, IModifier, IProvider, ISteroid, IService, IGenericPart, ComponentFactory,
} from './interfaces';
import {
    inject, Input, input, Output, output, restoreComponent,
} from './utils';

export {
    BaseComponent,
    ViewComponent,
    ViewComponentTemplate,
    inject,
    Input,
    input,
    Output,
    output,
    restoreComponent,
    Steroid,
    Modifier,
    Service,
}

export type {
    IBaseComponent,
    IViewComponentOptions,
    IViewComponent,
    ISteroid,
    IModifier,
    IProvider,
    IService,
    IGenericPart,
    ComponentFactory,
}
