import { ContactPhoneNumber } from "../../ContactsApi";
type PhoneNumberInputProps = {
    value: ContactPhoneNumber;
    onChange: (T: ContactPhoneNumber) => void;
    onRemove: (T: ContactPhoneNumber) => void;
    hideRemove?: boolean;
    error?: boolean;
};
/**
 * The phone number input.
 */
declare function PhoneNumberInput(props: PhoneNumberInputProps): import("react/jsx-runtime").JSX.Element;
declare namespace PhoneNumberInput {
    var defaultProps: {
        hideRemove: boolean;
    };
}
export default PhoneNumberInput;
