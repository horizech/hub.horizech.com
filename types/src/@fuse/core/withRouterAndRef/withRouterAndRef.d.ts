import { ComponentType } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
export type WithRouterProps = {
    location: ReturnType<typeof useLocation>;
    params: Record<string, string>;
    navigate: ReturnType<typeof useNavigate>;
};
/**
 * The withRouter function is a higher-order component that wraps a component with the useLocation, useParams, and useNavigate hooks from React Router.
 * It passes the location, params, and navigate objects as props to the wrapped component.
 * The component is memoized to prevent unnecessary re-renders.
 */
declare const withRouterAndRef: <Props extends WithRouterProps>(Component: ComponentType<Props>) => () => import("react").ForwardRefExoticComponent<import("react").RefAttributes<unknown>>;
export default withRouterAndRef;
