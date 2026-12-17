"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const AUTH_STORAGE_KEY = "dlk_mock_auth_email";
const AUTH_EVENT = "dlk-auth-change";

function subscribeAuth(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(AUTH_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AUTH_EVENT, callback);
  };
}

function getAuthSnapshot(): string | null {
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerAuthSnapshot(): string | null {
  return null;
}

type AuthContextValue = {
  isLoggedIn: boolean;
  userEmail: string | null;
  login: (email: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue>({
  isLoggedIn: false,
  userEmail: null,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const userEmail = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getServerAuthSnapshot
  );

  const login = useCallback((email: string) => {
    const clean = email.trim() || "buyer@organisation.ng";
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, clean);
      window.dispatchEvent(new Event(AUTH_EVENT));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const logout = useCallback(() => {
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      window.dispatchEvent(new Event(AUTH_EVENT));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: userEmail !== null,
        userEmail,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

/**
 * Single hook controlling price visibility across all product UI (§11).
 */
export function usePriceVisibility() {
  const { isLoggedIn } = useContext(AuthContext);
  return { canViewPrices: isLoggedIn };
}
