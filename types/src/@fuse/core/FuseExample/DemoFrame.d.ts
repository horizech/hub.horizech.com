import * as React from 'react';
type DemoFrameProps = {
    name: string;
    children: React.ReactElement;
    other?: React.HTMLAttributes<HTMLElement>;
};
/**
 * DemoFrame component for creating styled iframe
 */
declare function DemoFrame(props: DemoFrameProps): import("react/jsx-runtime").JSX.Element;
declare const _default: React.MemoExoticComponent<typeof DemoFrame>;
export default _default;
