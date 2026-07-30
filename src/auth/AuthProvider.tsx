import { router } from "expo-router";
import { createContext, useEffect, useState } from "react";

import { getToken } from "./storage";

export const AuthContext = createContext({
  loading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  async function checkAuth() {
    const token = await getToken();

    if (token) {
      router.replace("/(tabs)/home");
    } else {
      router.replace("/login");
    }

    setLoading(false);
  }

  if (loading) {
    return null;
  }

  return (
    <AuthContext.Provider value={{ loading }}>{children}</AuthContext.Provider>
  );
}
