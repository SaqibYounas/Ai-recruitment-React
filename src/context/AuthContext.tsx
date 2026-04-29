import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { api, Company, User } from "@/lib/mockApi";

interface AuthCtx {
  user: User | null;
  company: Company | null;
  refresh: () => void;
  logout: () => void;
}

const  Ctx = createContext<AuthCtx>({ user: null, company: null, refresh: () => {}, logout: () => {} });
 
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [company, setCompany] = useState<Company | null>(null);

  const refresh = () => {
    const u = api.current();
    setUser(u);
    setCompany(u?.companyId ? api.getCompany(u.companyId) : null);
  };

  useEffect(() => {
    refresh();
  }, []);

  const logout = () => {
    api.logout();
    refresh();
  };

  return <Ctx.Provider value={{ user, company, refresh, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
