/// <reference types="react" />
import { Reducer } from '@reduxjs/toolkit';
/**
 * A Higher Order Component that injects a reducer into the Redux store.
 */
declare const withReducer: <P extends object>(key: string, reducer: Reducer) => (WrappedComponent: import("react").FC<P>) => (props: P) => import("react/jsx-runtime").JSX.Element;
export default withReducer;
