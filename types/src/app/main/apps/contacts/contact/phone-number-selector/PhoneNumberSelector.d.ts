/// <reference types="react" />
import { ContactPhoneNumber } from "../../ContactsApi";
type PhoneNumberSelectorProps = {
    value: ContactPhoneNumber[] | undefined;
    onChange: (T: ContactPhoneNumber[]) => void;
    className?: string;
    error?: boolean;
    helperText?: string;
};
/**
 * The phone number selector.
 */
declare const PhoneNumberSelector: import("react").ForwardRefExoticComponent<PhoneNumberSelectorProps & import("react").RefAttributes<HTMLDivElement>>;
export default PhoneNumberSelector;
