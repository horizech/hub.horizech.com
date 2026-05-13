import { PartialDeep } from 'type-fest';
import { FileManagerItem } from '../FileManagerApi';
/**
 * FileManager Item Model
 */
declare const FileManagerItemModel: (data: PartialDeep<FileManagerItem>) => NonNullable<{
    id: string;
    folderId: string;
    name: string;
    createdBy: string;
    createdOn: string;
    modifiedAt: string;
    size: string;
    type: string;
    contents: string;
    description: string;
} & import("type-fest/source/partial-deep").PartialObjectDeep<FileManagerItem, {}>>;
export default FileManagerItemModel;
