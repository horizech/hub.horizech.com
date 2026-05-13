export interface MediaType {
    Id: string;
    Name: string;
}
export interface Media {
    Id: string;
    Name: string;
    Description?: string;
    AlternativeText?: string;
    Caption?: string;
    Data?: any;
    URL?: any;
    MediaSource?: string;
    MediaType?: string;
}
