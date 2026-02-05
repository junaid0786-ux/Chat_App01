import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(null);

  const setAuth = (user) => {
    setAuthUser(user);
  };

  const logout = () => {
    setAuthUser(null);
    toast.success("Logged out successfully");
  };

  return (
    <AuthContext.Provider value={{ authUser, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
