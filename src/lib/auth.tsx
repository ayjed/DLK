"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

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
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const login = useCallback((email: string) => {
    setUserEmail(email.trim() || "buyer@organisation.ng");
  }, []);

  const logout = useCallback(() => {
    setUserEmail(null);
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
