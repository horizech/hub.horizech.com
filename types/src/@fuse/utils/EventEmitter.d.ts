/**
 * The EventEmitter class is a custom implementation of an event emitter.
 * It provides methods for registering and emitting events.
 */
declare class EventEmitter {
    private events;
    constructor();
    /**
     * The _getEventListByName method returns the event list for a given event name.
     * If the event list does not exist, it creates a new one.
     *
     */
    private _getEventListByName;
    /**
     * The on method registers a callback function for a given event name.
     *
     */
    on<T extends unknown[]>(eventName: string, fn: (...args: T) => void): void;
    /**
     * The once method registers a callback function for a given event name that will only be called once.
     *
     */
    once(eventName: string, fn: (...args: unknown[]) => void): void;
    /**
     * The emit method triggers all registered callback functions for a given event name.
     *
     */
    emit(eventName: string, ...args: unknown[]): void;
    /**
     * The removeListener method removes a registered callback function for a given event name.
     *
     */
    removeListener(eventName: string, fn: (...args: unknown[]) => void): void;
}
export default EventEmitter;
