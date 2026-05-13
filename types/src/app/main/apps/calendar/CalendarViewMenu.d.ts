import { DatesSetArg } from "@fullcalendar/core";
type CalendarViewMenuProps = {
    className?: string;
    onChange: (view: string) => void;
    currentDate: DatesSetArg;
};
/**
 * The calendar view menu.
 */
declare function CalendarViewMenu(props: CalendarViewMenuProps): import("react/jsx-runtime").JSX.Element;
export default CalendarViewMenu;
