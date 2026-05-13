import React, { ComponentType } from 'react';
/**
 * The type definition for the theme layouts.
 */
export type themeLayoutsType = {
    [key: string]: ComponentType<{
        children?: React.ReactNode;
    }>;
};
/**
 * The theme layouts.
 */
declare const themeLayouts: themeLayoutsType;
export default themeLayouts;
