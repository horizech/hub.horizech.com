import { FileManagerItem } from './FileManagerApi';
type FileManagerListProps = {
    folders: FileManagerItem[];
    files: FileManagerItem[];
};
/**
 * The file manager list.
 */
declare function FileManagerList(props: FileManagerListProps): import("react/jsx-runtime").JSX.Element;
export default FileManagerList;
