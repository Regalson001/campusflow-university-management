
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { authApi } from "@/services/auth.api";
import type {
  LoginCredentials,
  RegisterPayload,
  User,
  UserRole,
} from "@/types/auth";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<User>;
  register: (payload: RegisterPayload) => Promise<User>;
  logout: () => Promise<void>;
  loginWithDemo: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const TOKEN_KEY = "campusflow_access_token";
const USER_KEY = "campusflow_user";

function readStoredUser(): User | null {
  try {
    const value = localStorage.getItem(USER_KEY);
    return value ? (JSON.parse(value) as User) : null;
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

function saveSession(token: string, user: User) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

function createDemoUser(role: UserRole): User {
  const demoUsers: Record<UserRole, User> = {
    student: {
      id: "demo-student-001",
      firstName: "Alex",
      lastName: "Morgan",
      email: "student@campusflow.edu",
      role: "student",
      studentNumber: "CF2026-001",
      department: "School of Computing",
    },
    lecturer: {
      id: "demo-lecturer-001",
      firstName: "Jordan",
      lastName: "Taylor",
      email: "lecturer@campusflow.edu",
      role: "lecturer",
      staffNumber: "STAFF-001",
      department: "School of Computing",
    },
    admin: {
      id: "demo-admin-001",
      firstName: "Taylor",
      lastName: "Admin",
      email: "admin@campusflow.edu",
      role: "admin",
      staffNumber: "ADMIN-001",
      department: "University Administration",
    },
  };

  return demoUsers[role];
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStoredUser());
  const [isLoading, setIsLoading] = useState<boolean>(
    () => Boolean(localStorage.getItem(TOKEN_KEY)),
  );

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      const token = localStorage.getItem(TOKEN_KEY);

      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await authApi.me();
        if (active) {
          setUser(currentUser);
          localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
        }
      } catch {
        if (active) {
          clearSession();
          setUser(null);
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void restoreSession();

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const response = await authApi.login(credentials);
    saveSession(response.accessToken, response.user);
    setUser(response.user);
    return response.user;
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const response = await authApi.register(payload);
    saveSession(response.accessToken, response.user);
    setUser(response.user);
    return response.user;
  }, []);

  const loginWithDemo = useCallback((role: UserRole) => {
    const demoUser = createDemoUser(role);
    saveSession("local-demo-token", demoUser);
    setUser(demoUser);
  }, []);

  const logout = useCallback(async () => {
    try {
      if (localStorage.getItem(TOKEN_KEY) !== "local-demo-token") {
        await authApi.logout();
      }
    } catch {
      // Clear the local session even if the API logout request fails.
    } finally {
      clearSession();
      setUser(null);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      register,
      logout,
      loginWithDemo,
    }),
    [user, isLoading, login, register, logout, loginWithDemo],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
}

export function getRoleHome(role: UserRole): string {
  const destinations: Record<UserRole, string> = {
    student: "/student/dashboard",
    lecturer: "/lecturer/dashboard",
    admin: "/admin/dashboard",
  };

  return destinations[role];
}
