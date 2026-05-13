import { ReducersMapObject } from "@reduxjs/toolkit";
import { SlicesType } from "app/store/withSlices";
export declare const generateReducersFromSlices: <T = unknown>(slices: SlicesType) => ReducersMapObject<T, import("redux").UnknownAction, T>;
export default generateReducersFromSlices;
