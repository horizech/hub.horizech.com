declare function useEventListener<T extends Event>(eventName: string, handler: (event: T) => void, element?: HTMLElement | Window): void;
export default useEventListener;
