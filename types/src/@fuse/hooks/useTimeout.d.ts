/**
 * The useTimeout function is a custom hook that sets a timeout for a given callback function.
 * It takes in a callback function and a delay time in milliseconds as parameters.
 * It returns nothing.
 */
declare function useTimeout(callback: () => void, delay: number): void;
export default useTimeout;
