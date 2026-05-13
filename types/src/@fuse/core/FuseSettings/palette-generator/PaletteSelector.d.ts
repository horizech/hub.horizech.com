import { ReactNode } from "react";
import { FuseThemeType } from "../FuseSettings";
/**
 * Props for PaletteSelector component
 */
type PaletteSelectorProps = {
    triggerElement: ReactNode;
    value: FuseThemeType;
    onChange: (value: FuseThemeType) => void;
};
/**
 * PaletteSelector component
 */
declare function PaletteSelector(props: PaletteSelectorProps): import("react/jsx-runtime").JSX.Element;
export default PaletteSelector;
