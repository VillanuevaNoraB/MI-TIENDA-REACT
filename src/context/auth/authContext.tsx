import { createContext } from "react";
import type { TUser } from "../../components/schemas/userType";

export type TUserContext = {
  user: TUser | null;
  login: (user: TUser) => void;
  logout: () => void;
};

export const AuthContext = createContext<TUserContext>({
  user: null,
  login: () => console.log("login not implemented!"),
  logout: () => console.log("logout not implemented!"),
});
