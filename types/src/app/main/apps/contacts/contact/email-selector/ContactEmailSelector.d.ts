/// <reference types="react" />
import { ContactEmail } from "../../ContactsApi";
type ContactEmailSelectorProps = {
    value: ContactEmail[] | undefined;
    onChange: (T: ContactEmail[]) => void;
    className?: string;
};
/**
 * The contact email selector.
 */
declare const ContactEmailSelector: import("react").ForwardRefExoticComponent<ContactEmailSelectorProps & import("react").RefAttributes<HTMLDivElement>>;
export default ContactEmailSelector;
