import { EventContentArg } from '@fullcalendar/core';
import { Event } from './CalendarApi';
type CalendarAppEventContentProps = {
    eventInfo: EventContentArg & {
        event: Event;
    };
};
/**
 * The event content for the calendar app.
 */
declare function CalendarAppEventContent(props: CalendarAppEventContentProps): import("react/jsx-runtime").JSX.Element;
export default CalendarAppEventContent;
