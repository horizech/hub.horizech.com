/// <reference types="react" />
export type CardChecklistHandle = {
    openForm: (ev: React.MouseEvent<HTMLElement>) => void;
};
type CardChecklistNameProps = {
    name: string;
    onNameChange: (name: string) => void;
};
/**
 * The card checklist name component.
 */
declare const CardChecklistName: import("react").ForwardRefExoticComponent<CardChecklistNameProps & import("react").RefAttributes<CardChecklistHandle>>;
export default CardChecklistName;
