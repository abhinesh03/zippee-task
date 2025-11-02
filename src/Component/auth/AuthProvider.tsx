
"use client";

import React, { useState, useEffect } from "react";
import { AuthContext, type AuthContextType } from "../../context/AuthContext";   // adjust path if needed

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /* Simulate async auth check (you can replace with real localStorage later) */
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const login = async (email: string): Promise<boolean> => {
    // mock success
    setUser({ email });
    return true;
  };

  const logout = () => setUser(null);

  const value: AuthContextType = { user, login, logout, isLoading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};