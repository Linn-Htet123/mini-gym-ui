export interface User {
  id: string;
  email: string;
  role: "admin" | "member";
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  statusCode: number;
  message: string;
  data: {
    access_token: string;
    user: User;
  };
  timestamp: string;
  path: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}
