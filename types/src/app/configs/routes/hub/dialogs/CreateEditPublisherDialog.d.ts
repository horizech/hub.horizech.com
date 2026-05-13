import { HubPublisher } from "../interfaces/hubInterfaces";
interface CreateEditPublisherDialogProps {
    open: boolean;
    onClose: () => void;
    initialData?: HubPublisher | null;
}
declare function CreateEditPublisherDialog({ open, onClose, initialData }: CreateEditPublisherDialogProps): import("react/jsx-runtime").JSX.Element;
export default CreateEditPublisherDialog;
