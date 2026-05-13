export interface HorizechWorkspaceComponent {
    Label: string;
    RemoteUrl: string;
    I18n: string;
    Code: string;
    Media?: string | null;
    Icon?: string | null;
    Type?: string;
    Tags?: string;
    Slug: string | null;
    Locked?: boolean;
    InstalledBy?: string;
    Allowed?: boolean;
    Index?: string;
    RemoteModule?: HorizechWorkspaceRemoteModule;
}
export interface HorizechWorkspaceRemoteModule {
    RemoteUrl?: string;
    RemoteName?: string;
    ExposedModule?: string;
    ExportedProperty?: string;
}
