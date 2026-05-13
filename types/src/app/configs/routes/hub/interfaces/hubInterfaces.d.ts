import { Manifest } from "./manifestInterface";
/** Represents a single publisher entity */
export interface HubPublisher {
    Id?: string;
    Name: string;
    Code: string;
    Description?: string;
    Users?: HubPublisherUser[];
    Role?: string;
}
/** Represents a user inside a publisher */
export interface HubPublisherUser {
    UserId: string;
    Role: "ADMIN" | "MEMBER";
    PublisherId?: string;
    AddedAt?: string;
    UserEmail?: string;
}
/** Represents a pending or completed publisher request */
export interface PublisherUserRequest {
    Id?: string;
    PublisherId: string;
    PublisherCode?: string;
    PublisherName?: string;
    UserEmail: string;
    RequestedAt: string;
    Role: "ADMIN" | "MEMBER";
    Status: "WAITING" | "ACCEPT" | "REJECT";
}
/** Input model for inserting a publisher */
export interface CreatePublisherInput {
    Name: string;
    Code: string;
    Description?: string;
}
/** Input model for adding a user to a publisher */
export interface InvitePublisherUserInput {
    Code: string;
    UserEmail: string;
    Role: "ADMIN" | "MEMBER";
}
export interface DeletePublisherUserInput {
    PublisherId: string;
    UserId: string;
}
export interface UserResponseInput {
    Id: string;
    Code: string;
    action: string;
}
export interface UserData {
    Id: string;
    Name: string;
    Email: string;
}
export interface GetPackageVersionsInput {
    PublisherCode: string;
    PackageCode: string;
    PackageVisibility: string;
    Channel?: string;
}
export interface HubPackage {
    Id: string;
    Name: string;
    Code: string;
    Description: string;
    Visibility: string;
    Category: string;
    CreatedOn: string;
    LastUpdatedOn: string;
    PublisherId: string;
    PublisherName: string;
    PublisherCode: string;
    Role: string;
    LatestVersion: string;
    Type: string;
}
export interface HubPackageVersion {
    Id: string;
    Version: string;
    Channel: string;
    Manifest: Manifest;
    CreatedOn: string;
}
export interface CreatePackageInput {
    PublisherCode: string;
    Name: string;
    Code: string;
    Description: string;
    Visibility: string;
    Category: string;
    Type: string;
}
export interface UpdatePackageInput {
    PackageId: string;
    PublisherCode: string;
    Name: string;
    Code: string;
    Description: string;
    Visibility: string;
    Category: string;
    Type: string;
}
export interface PublishVersionInput {
    PublisherCode: string;
    Code: string;
    Channel: string;
    Version: string;
    Manifest: File;
    File: File;
}
export interface PromoteVersionInput {
    PublisherCode: string;
    PackageCode: string;
    Version: string;
    TargetChannel: string;
    Notes: string;
}
