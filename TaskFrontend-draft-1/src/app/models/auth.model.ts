export interface AuthResponse {
    token: string;
}

export interface LoginRequest {
    username: string;
    password?: string;
}

export interface TokenRequest {
    username: string;
    role: string;
}
