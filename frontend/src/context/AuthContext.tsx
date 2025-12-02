import { createContext, useContext, useState,} from "react";
import type { ReactNode } from "react";

interface User {
  username: string;
  account: string;
}

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
}

// создаём контекст
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// провайдер
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

// хук для удобства
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
