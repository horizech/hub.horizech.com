import { HubPackage } from "../interfaces/hubInterfaces";
interface CreateEditPackageDialogProps {
    open: boolean;
    onClose: () => void;
    initialData?: HubPackage | null;
}
declare function CreateEditPackageDialog({ open, onClose, initialData }: CreateEditPackageDialogProps): import("react/jsx-runtime").JSX.Element;
export default CreateEditPackageDialog;
