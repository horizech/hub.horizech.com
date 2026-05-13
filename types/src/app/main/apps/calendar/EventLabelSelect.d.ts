/// <reference types="react" />
export type EventLabelSelectProps = {
    value: string;
    onChange: (value: string) => void;
    className?: string;
};
/**
 * The event label select.
 */
declare const EventLabelSelect: import("react").ForwardRefExoticComponent<EventLabelSelectProps & import("react").RefAttributes<HTMLElement>>;
export default EventLabelSelect;
