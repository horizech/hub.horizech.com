/// <reference types="react" />
import { Moment } from 'moment/moment';
type FuseCountdownProps = {
    onComplete?: () => void;
    endDate?: Moment | Date | string;
    className?: string;
};
/**
 * FuseCountdown
 * A React component used to display the number of days, hours, minutes and seconds left until a specified end date.
 * It allows a callback function to be passed in to be executed when the end date is reached.
 */
declare function FuseCountdown(props: FuseCountdownProps): import("react/jsx-runtime").JSX.Element;
declare const _default: import("react").MemoExoticComponent<typeof FuseCountdown>;
export default _default;
