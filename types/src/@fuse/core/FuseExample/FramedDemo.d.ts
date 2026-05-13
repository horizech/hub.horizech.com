import { ReactElement } from 'react';
type FramedDemoProps = {
    document: Document;
    children: ReactElement;
};
/**
 * Renders document wrapped with emotion and styling-components cache providers, and proper direction for rtl theme.
 * This also add window property to the child with `getWindow` function, which is useful to fetch window property.
 */
declare function FramedDemo(props: FramedDemoProps): import("react/jsx-runtime").JSX.Element;
export default FramedDemo;
