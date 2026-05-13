import React from "react";
import { PublishVersionInput } from "../interfaces/hubInterfaces";
interface PublishVersionDialogProps {
    open: boolean;
    onClose: () => void;
    publisherCode: string;
    code: string;
    publishVersion: (input: PublishVersionInput) => Promise<void>;
    onPublished: () => void;
}
export declare const PublishVersionDialog: React.FC<PublishVersionDialogProps>;
export {};
