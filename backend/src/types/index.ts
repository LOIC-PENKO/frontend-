export interface Environment {
    id: string;
    name: string;
    status: string;
    configuration: Record<string, any>;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
}