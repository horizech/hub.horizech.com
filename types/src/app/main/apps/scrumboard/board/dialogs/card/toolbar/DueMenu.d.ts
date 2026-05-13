type DueMenuProps = {
    dueDate: number;
    onDueChange: (dueDate: number) => void;
    onRemoveDue: () => void;
};
/**
 * The due menu component.
 */
declare function DueMenu(props: DueMenuProps): import("react/jsx-runtime").JSX.Element;
export default DueMenu;
