/**
 * Debounce hook.
 * @param {T} callback
 * @param {number} delay
 * @returns {T}
 */
declare function useDebounce<T extends (...args: never[]) => void>(callback: T, delay: number): T;
export default useDebounce;
