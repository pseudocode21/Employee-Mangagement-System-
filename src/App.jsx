import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import Header from "./components/others/Header";
import TaskListNumbers from "./components/others/TaskListNumbers";
import TaskList from "./components/TaskList/TaskList";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";
const App = () => {
  const [user, setUser] = useState(null);

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") setUser("admin");
    else if (email == "user@me.com" && password == "123") setUser("Employee");
  };
  const data = useContext(AuthContext);
  console.log(data);

  return (
    <>
      <div className="p-10 bg-[black] h-screen">
        {!user ? <Login handleLogin={handleLogin} /> : ""}
        {user == "admin" ? <AdminDashboard /> : <EmployeeDashboard />}
      </div>
    </>
  );
};

export default App;
