import { DeepPartial } from 'react-hook-form';
import { Event } from '../CalendarApi';
/**
 * The event model.
 */
declare const EventModel: (data?: DeepPartial<Event>) => Event;
export default EventModel;
