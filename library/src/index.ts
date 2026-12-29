import {
    BaseComponent, ViewComponent, inject, Input, input, Output, output, Modifier, Steroid,
    Service, restoreComponent, ViewComponentTemplate, IBaseComponent, IViewComponentOptions, IViewComponent, ComponentFactory,
    ISteroid, IModifier, IProvider, IService, IGenericPart,
} from './components';
import { createApp } from './core';
import { Id } from './types';

// public-api
export {
    createApp,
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
};

// public-api
export type {
    Id,
    IBaseComponent,
    IViewComponentOptions,
    IViewComponent,
    IModifier,
    IProvider,
    ISteroid,
    IService,
    IGenericPart,
    ComponentFactory,
};
