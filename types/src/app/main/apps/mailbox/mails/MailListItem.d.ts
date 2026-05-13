import { WithRouterProps } from "src/@fuse/core/withRouter/withRouter";
import { MailboxMail } from "../MailboxApi";
type MailListItemProps = WithRouterProps & {
    mail: MailboxMail;
};
declare const _default: (props: Omit<MailListItemProps, keyof WithRouterProps>) => import("react/jsx-runtime").JSX.Element;
export default _default;
