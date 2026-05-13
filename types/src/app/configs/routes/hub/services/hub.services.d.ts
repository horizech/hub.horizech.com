import { CreatePackageModel, CreatePublisherModel, DeletePublisherModel, DeletePublisherUserModel, GetPackageVersionsModel, GetPublisherMembersModel, InvitePublisherUserModel, PromoteVersionModel, PublishVersionModel, SendUserResponseModel, UpdatePackageModel, UpdatePublisherModel } from "../interfaces/modelsInterface";
import { APIResult } from "src/@horizechWorkspace/api_result";
/**
 * 🔹 Fetch publishers directly
 */
export declare function getPublishers(): Promise<APIResult>;
export declare function createPublisher(publisher: CreatePublisherModel): Promise<APIResult>;
/**
 * Fetches all publishers accessible to the current user.
 */
export declare function getUserPublishers(): Promise<APIResult>;
/**
 * Fetch all members for a specific publisher.
 */
export declare function getPublisherMembers(requestData: GetPublisherMembersModel): Promise<APIResult>;
/**
 * Update publisher details by PublisherId.
 */
export declare function updatePublisher(requestData: UpdatePublisherModel): Promise<APIResult>;
/**
 * Delete publisher by PublisherId.
 */
export declare function deletePublisher(requestData: DeletePublisherModel): Promise<APIResult>;
/**
 * Delete publisher by PublisherId.
 */
export declare function invitePublisherUser(requestData: InvitePublisherUserModel): Promise<APIResult>;
export declare function deletePublisherUser(requestData: DeletePublisherUserModel): Promise<APIResult>;
export declare function getUserRequests(): Promise<APIResult>;
export declare function sendUserResponse(requestData: SendUserResponseModel): Promise<APIResult>;
export declare function getPackages(): Promise<APIResult>;
export declare function getFilteredPackages(searchText: string): Promise<APIResult>;
export declare function getUserPackages(limit?: number, offset?: number, type?: string, sortBy?: string): Promise<APIResult>;
export declare function getPackageVersions(requestData: GetPackageVersionsModel): Promise<APIResult>;
export declare function createPackage(requestData: CreatePackageModel): Promise<APIResult>;
export declare function updatePackage(requestData: UpdatePackageModel): Promise<APIResult>;
export declare function publishVersion(input: PublishVersionModel): Promise<APIResult>;
export declare function promoteVersion(input: PromoteVersionModel): Promise<APIResult>;
export declare function promoteVersion2(requestData: PromoteVersionModel): Promise<APIResult>;
