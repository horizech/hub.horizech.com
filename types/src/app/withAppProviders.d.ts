/// <reference types="react" />
type ComponentProps = {
    name?: string;
};
/**
 * A Higher Order Component that provides the necessary context providers for the app.
 */
declare function withAppProviders(Component: React.ComponentType<ComponentProps>): (props: React.PropsWithChildren<ComponentProps>) => import("react/jsx-runtime").JSX.Element;
export default withAppProviders;
