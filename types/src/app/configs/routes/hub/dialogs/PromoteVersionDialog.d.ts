import React from "react";
import { PromoteVersionInput } from "../interfaces/hubInterfaces";
interface PromoteVersionDialogProps {
    open: boolean;
    onClose: () => void;
    publisherCode: string;
    packageCode: string;
    version: string;
    currentChannel: string;
    promoteVersion: (input: PromoteVersionInput) => Promise<void>;
    onPromoted: () => void;
}
export declare const PromoteVersionDialog: React.FC<PromoteVersionDialogProps>;
export {};
