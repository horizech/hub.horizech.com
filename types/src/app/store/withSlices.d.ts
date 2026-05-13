import React from "react";
import { Slice } from "@reduxjs/toolkit";
export type SlicesType = Slice[];
/**
 * Injects reducers grouped by common key.
 */
export declare const injectReducersGroupedByCommonKey: (slices: SlicesType) => Promise<boolean>;
/**
 * A Higher Order Component that injects reducers for the provided slices.
 */
declare const withSlices: <P extends object>(slices: SlicesType) => (WrappedComponent: React.FC<P>) => (props: P) => import("react/jsx-runtime").JSX.Element;
export default withSlices;
