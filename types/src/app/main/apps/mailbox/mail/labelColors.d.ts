export type LabelColorsType = 'gray' | 'red' | 'orange' | 'yellow' | 'green' | 'teal' | 'blue' | 'indigo' | 'purple' | 'pink';
/**
 * The label colors.
 */
export declare const labelColors: string[];
export type LabelColorDef = {
    text: string;
    bg: string;
    combined: string;
};
export type LabelColorDefsType = {
    [key in LabelColorsType]: LabelColorDef;
};
/**
 * The label color definitions.
 */
export declare const labelColorDefs: LabelColorDefsType;
