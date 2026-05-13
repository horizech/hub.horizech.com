import { DependencyList, EffectCallback } from 'react';
/**
 * The useUpdateEffect function is a custom hook that behaves like useEffect, but only runs on updates and not on initial mount.
 * It takes in an effect function and an optional dependency list as parameters.
 * It returns nothing.
 */
declare const useUpdateEffect: (effect: EffectCallback, deps?: DependencyList) => void;
export default useUpdateEffect;
