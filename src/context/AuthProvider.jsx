import React, { createContext, useState, useEffect } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/LocalStorage";

export const AuthContext = createContext();
const AuthProvider = ({ children }) => {
  const [userdata, setUserData] = useState([]);
  useEffect(() => {
    if (!localStorage.getItem("employees")) {
      setLocalStorage(); // only first time
    }
    const data = getLocalStorage();
    setUserData(data.employees);
  }, []);
  return (
    <AuthContext.Provider value={[userdata, setUserData]}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
