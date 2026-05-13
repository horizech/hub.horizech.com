/// <reference types="react" />
export interface Extension {
    id: string;
    target: string;
    position?: "before" | "middle" | "after" | "replace";
    size?: "micro" | "extraSmall" | "mini" | "small" | "medium" | "large" | "extraLarge" | "huge" | "massive" | "full";
    component?: React.FC;
    data?: any;
    index?: string;
    meta?: any;
}
