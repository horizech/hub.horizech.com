/// <reference types="react" />
import { FuseNavBadgeType } from './types/FuseNavBadgeType';
type FuseNavBadgeProps = {
    className?: string;
    classes?: string;
    badge: FuseNavBadgeType;
};
/**
 * FuseNavBadge component.
 * This component will render a badge on a FuseNav element. It accepts a `FuseNavBadgeType` as a prop,
 * which is an object containing a title and background and foreground colour.
 */
declare function FuseNavBadge(props: FuseNavBadgeProps): import("react/jsx-runtime").JSX.Element;
declare const _default: import("react").MemoExoticComponent<typeof FuseNavBadge>;
export default _default;
