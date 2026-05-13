import { ReactNode } from "react";
import { FuseLoadingProps } from "src/@fuse/core/FuseLoading/FuseLoading";
type FuseSuspenseProps = {
    loadingProps?: FuseLoadingProps;
    children: ReactNode;
};
/**
 * The FuseSuspense component is a wrapper around the React Suspense component.
 * It is used to display a loading spinner while the wrapped components are being loaded.
 * The component is memoized to prevent unnecessary re-renders.
 * React Suspense defaults
 * For to Avoid Repetition
 */
declare function FuseSuspense(props: FuseSuspenseProps): import("react/jsx-runtime").JSX.Element;
export default FuseSuspense;
