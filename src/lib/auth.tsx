import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Role } from "@/constants/options";
import { api, setAuthToken, setUnauthorizedHandler } from "./api";
import { queryClient } from "./query";
import { tokenStore } from "./storage";
import type { User } from "./types";

const TOKEN_KEY = "tap.token";

type AuthResponse = { token: string; user: User };

export type RegisterInput = {
  name: string;
  email: string;
  password: string;
  role: Exclude<Role, "admin">;
  phone?: string;
};

type AuthState = {
  user: User | null;
  ready: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  register: (input: RegisterInput) => Promise<void>;
  signOut: () => Promise<void>;
  setUser: (user: User) => void;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  const signOut = useCallback(async () => {
    setAuthToken(null);
    setUser(null);
    queryClient.clear();
    await tokenStore.remove(TOKEN_KEY);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => void signOut());
    (async () => {
      const token = await tokenStore.get(TOKEN_KEY);
      if (token) {
        setAuthToken(token);
        try {
          const { user } = await api<{ user: User }>("/auth/me");
          setUser(user);
        } catch {
          setAuthToken(null);
        }
      }
      setReady(true);
    })();
    return () => setUnauthorizedHandler(null);
  }, [signOut]);

  const accept = useCallback(async ({ token, user }: AuthResponse) => {
    setAuthToken(token);
    await tokenStore.set(TOKEN_KEY, token);
    setUser(user);
  }, []);

  const signIn = useCallback(
    async (email: string, password: string) => {
      await accept(await api<AuthResponse>("/auth/login", { method: "POST", body: { email, password } }));
    },
    [accept],
  );

  const register = useCallback(
    async (input: RegisterInput) => {
      await accept(await api<AuthResponse>("/auth/register", { method: "POST", body: input }));
    },
    [accept],
  );

  const refresh = useCallback(async () => {
    const { user } = await api<{ user: User }>("/auth/me");
    setUser(user);
  }, []);

  const value = useMemo(
    () => ({ user, ready, signIn, register, signOut, setUser, refresh }),
    [user, ready, signIn, register, signOut, refresh],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}

/** For screens inside the signed-in area, where a user is guaranteed by Stack.Protected. */
export function useUser(): User {
  const { user } = useAuth();
  if (!user) throw new Error("useUser called outside the signed-in area");
  return user;
}
