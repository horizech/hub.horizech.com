export interface CreatePublisherModel {
    Name: string;
    Code: string;
    Description?: string;
}
export interface GetPublisherMembersModel {
    PublisherId: string;
}
export interface UpdatePublisherModel {
    PublisherId: string;
    Name: string;
    Code: string;
    Description?: string;
}
export interface DeletePublisherModel {
    PublisherId: string;
}
export interface InvitePublisherUserModel {
    Code: string;
    UserEmail: string;
    Role: string;
}
export interface DeletePublisherUserModel {
    PublisherId: string;
    UserId: string;
}
export interface SendUserResponseModel {
    Id: string;
    Code: string;
    Action: string;
}
export interface GetPackageVersionsModel {
    PublisherCode: string;
    PackageCode: string;
    PackageVisibility?: string;
    Channel?: string;
}
export interface CreatePackageModel {
    PublisherCode: string;
    Name: string;
    Code: string;
    Description?: string;
    Visibility?: string;
    Category: string;
    Type: string;
}
export interface UpdatePackageModel {
    PackageId: string;
    PublisherCode: string;
    Name: string;
    Code: string;
    Description?: string;
    Visibility?: string;
    Category: string;
    Type: string;
}
export interface PublishVersionModel {
    PublisherCode: string;
    Code: string;
    Channel: string;
    Version: string;
    Manifest?: File;
    File?: File;
}
export interface PromoteVersionModel {
    PublisherCode: string;
    PackageCode: string;
    Version: string;
    TargetChannel: string;
    Notes: string;
}
