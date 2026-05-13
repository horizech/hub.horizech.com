export interface DependencyGroup {
    Plugins: string[];
    Providers: string[];
}
export interface DependencySet {
    Mandatory: DependencyGroup;
    Optional: DependencyGroup;
}
export interface Provider {
    Name: string;
    Code: string;
    IsRequired?: boolean;
    Dependencies: DependencySet;
}
export interface Plugin {
    Name: string;
    Code: string;
    Provider: string | null;
    Dependencies: DependencySet;
}
export interface ComponentsInfo {
    Providers: Provider[];
    Plugins: Plugin[];
}
