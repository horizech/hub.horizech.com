import { Activity, Post } from "../../ProfileApi";
export type TimelineResponseDataType = {
    activities: Activity[];
    posts: Post[];
};
/**
 * The timeline tab.
 */
declare function TimelineTab(): import("react/jsx-runtime").JSX.Element;
export default TimelineTab;
