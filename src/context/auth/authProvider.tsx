import { useState, type ReactNode } from "react";
import type { TUser } from "../../components/schemas/userType";
import { AuthContext } from "./authContext";

export const AuthProvider = (props: { children?: ReactNode }) => {
  const [user, setUser] = useState<TUser | null>(null);

  const login = (user: TUser) => {
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <>
      <AuthContext.Provider value={{ user, login, logout }}>
        {props.children}
      </AuthContext.Provider>
    </>
  );
};
