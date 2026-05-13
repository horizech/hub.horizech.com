import { ContactEmail } from "../../ContactsApi";
type EmailInputProps = {
    value: ContactEmail;
    onChange: (T: ContactEmail) => void;
    onRemove: (T: ContactEmail) => void;
    hideRemove?: boolean;
};
/**
 * The email input.
 */
declare function EmailInput(props: EmailInputProps): import("react/jsx-runtime").JSX.Element;
export default EmailInput;
