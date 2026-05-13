import { FileManagerItem, FileManagerPath } from "./FileManagerApi";
type FileManagerHeaderProps = {
    path: FileManagerPath[];
    folders: FileManagerItem[];
    files: FileManagerItem[];
};
/**
 * The file manager header.
 */
declare function FileManagerHeader(props: FileManagerHeaderProps): import("react/jsx-runtime").JSX.Element;
export default FileManagerHeader;
