
import { api } from "./api";
import type {
  AuthResponse,
  LoginCredentials,
  RegisterPayload,
  User,
} from "@/types/auth";

export const authApi = {
  login(credentials: LoginCredentials) {
    return api.post<AuthResponse>(
      "/auth/login",
      {
        email: credentials.email,
        password: credentials.password,
      },
      { authenticated: false },
    );
  },

  register(payload: RegisterPayload) {
    return api.post<AuthResponse>("/auth/register", payload, {
      authenticated: false,
    });
  },

  me() {
    return api.get<User>("/auth/me");
  },

  forgotPassword(email: string) {
    return api.post<{ message: string }>(
      "/auth/forgot-password",
      { email },
      { authenticated: false },
    );
  },

  logout() {
    return api.post<void>("/auth/logout");
  },
};
