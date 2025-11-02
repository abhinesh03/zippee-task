
import React from "react";

export interface AuthContextType {
  user: { email: string } | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}


export const AuthContext = React.createContext<AuthContextType | undefined>(undefined);