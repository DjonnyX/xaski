import { IViewComponent } from "./view-component";

export type ComponentFactory = () => IViewComponent<any>;
