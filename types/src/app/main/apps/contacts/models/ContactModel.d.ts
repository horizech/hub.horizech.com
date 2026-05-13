import { PartialDeep } from 'type-fest';
import { Contact, ContactEmail, ContactPhoneNumber } from '../ContactsApi';
/**
 * The contact phone number model.
 */
export declare const ContactPhoneModel: (data: PartialDeep<ContactPhoneNumber> | null) => ContactPhoneNumber;
/**
 * The contact email model.
 */
export declare const ContactEmailModel: (data: Partial<ContactEmail> | null) => ContactEmail;
/**
 * The contact model.
 */
declare const ContactModel: (data: PartialDeep<Contact>) => Contact;
export default ContactModel;
