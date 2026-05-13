import { Guide } from "../HelpCenterApi";
type GuideListMenuProps = {
    list: Guide[];
    className?: string;
    categorySlug?: string;
    maxItems?: number;
};
/**
 * The guide list menu component.
 */
declare function GuideListMenu(props: GuideListMenuProps): import("react/jsx-runtime").JSX.Element;
export default GuideListMenu;
