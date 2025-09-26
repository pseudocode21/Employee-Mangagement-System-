import React, { createContext } from "react";

export const AuthContext = createContext();
const AuthProvider = ({ children }) => {
  const [userdata, setUserData] = useState([]);
  return (
    <AuthContext.Provider value={"Sarthak"}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
