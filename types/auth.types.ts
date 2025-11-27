export interface User {
  id: string;
  email: string;
  role: "admin" | "member";
  memberId?: string;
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

export interface MemberRegistrationData {
  name: string;
  email: string;
  phone: string;
  address: string;
  emergency_contact: string;
  password: string;
}

export interface MemberRegistrationResponse {
  statusCode: number;
  message: string;
  data: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    emergency_contact: string;
    status: string;
    created_at: string;
    updated_at: string;
    user: {
      id: string;
      email: string;
      role: string;
    };
  };
  timestamp: string;
  path: string;
}
