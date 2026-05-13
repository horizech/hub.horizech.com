import { Theme } from '@mui/system/createTheme/createTheme';
/**
 * The useThemeMediaQuery function is a custom hook that returns a boolean indicating whether the current screen matches the specified media query.
 * It takes in a themeCallbackFunc as a parameter, which is a function that returns a string representing the media query to match.
 * It returns a boolean indicating whether the current screen matches the specified media query.
 */
declare function useThemeMediaQuery(themeCallbackFunc: (theme: Theme) => string): boolean;
export default useThemeMediaQuery;
