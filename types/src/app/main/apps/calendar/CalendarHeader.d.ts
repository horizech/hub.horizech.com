import FullCalendar from "@fullcalendar/react";
import { DatesSetArg } from "@fullcalendar/core";
import { MutableRefObject } from "react";
type CalendarHeaderProps = {
    calendarRef: MutableRefObject<FullCalendar | null>;
    currentDate: DatesSetArg;
    onToggleLeftSidebar: () => void;
};
/**
 * The calendar header.
 */
declare function CalendarHeader(props: CalendarHeaderProps): import("react/jsx-runtime").JSX.Element;
export default CalendarHeader;
