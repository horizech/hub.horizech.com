import { Palette } from '@mui/material/styles/createPalette';
import { PartialDeep } from 'type-fest';
/**
 * Props for PalettePreview component
 */
type PalettePreviewProps = {
    className?: string;
    palette: PartialDeep<Palette>;
};
/**
 * PalettePreview component
 */
declare function PalettePreview(props: PalettePreviewProps): import("react/jsx-runtime").JSX.Element;
export default PalettePreview;
