import { ComponentAction } from "@horizechWorkspace/interfaces/componentAction";
export declare const coreActions: Record<string, ComponentAction>;
export interface DownloadComponentInput {
    ComponentName: string;
    Code: string;
}
export interface SetConfigurationInput {
    Configuration: string;
}
export interface LoginInput {
    Email: string;
    Password: string;
}
export interface RefrehTokenInput {
    AccessToken?: string | null;
    RefreshToken?: string | null;
}
export interface ForgotPasswordInput {
    Email: string;
}
export interface ChangeEmailInput {
    Email: string;
}
export interface ResetEmailInput {
    Token: string;
}
export interface VerifyInput {
    Token: string;
}
export interface ResetPasswordInput {
    Token: string;
    Password: string;
    ConfirmPassword: string;
}
export interface SignUpInput {
    Username: string;
    Fullname: string;
    Email: string;
    Password: string;
}
export interface InitializeInput {
    Username: string;
    Fullname: string;
    Email: string;
    Password: string;
}
