export interface Manifest {
    Name: string;
    Code: string;
    Version: string;
    AssemblyName: string;
    MainFile: string;
    IsProtected: boolean;
    IsRestartRequired: boolean;
    SupportedLanguages: string[];
    Info: ManifestInfo;
    Dependencies: ManifestDependencies;
    Backend?: ManifestBackend;
    Frontend?: ManifestFrontend;
}
export interface ManifestInfo {
    Slug: string;
    Label: string;
    I18n: string;
    Icon: string;
    Media: any | null;
    Tags: string;
    Type: "PLUGIN" | "APP" | "PROVIDER" | "CORE";
}
export interface ManifestDependencies {
    Mandatory: ManifestDependencyGroup;
    Optional: ManifestDependencyGroup;
}
export interface ManifestDependencyGroup {
    Plugins: string[];
    Providers: string[];
}
export interface ManifestBackend {
    Installation: Record<string, any>;
    Actions: ManifestBackendAction[];
}
export interface ManifestBackendAction {
    Name: string;
    MainFile: string;
    Function: string;
    Authorization: ManifestAuthorization;
}
export interface ManifestAuthorization {
    ResourceType: string;
    ResourceName: string;
    Action: "Read" | "Write" | "Update" | "Delete";
}
export interface ManifestFrontend {
    RemoteName: string;
    RemoteEntry: string;
    Version: string;
    ContainsNavbar: boolean;
    AllowAnonymous: boolean;
    Routes: ManifestFrontendRoute[];
    Extensions: ManifestFrontendExtension[];
    Actions: ManifestFrontendAction[];
    I18nBundles: ManifestI18nBundle[];
}
export interface ManifestFrontendRoute {
    path: string;
    element: string;
    children?: ManifestFrontendRoute[];
}
export interface ManifestFrontendExtension {
    id: string;
    target: string;
    position: "start" | "middle" | "end";
    index: string;
}
export interface ManifestFrontendAction {
    Name: string;
    Action: string;
    Description: string;
    InputInterface: string;
    Example: Record<string, any>;
}
export interface ManifestI18nBundle {
    Name: string;
    Resources: {
        [locale: string]: {
            [key: string]: string;
        };
    };
}
