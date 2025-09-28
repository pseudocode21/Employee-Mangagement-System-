import React from "react";
import Header from "../others/Header";
import CreateTask from "../others/CreateTask";
import AllTask from "../others/AllTask";

const AdminDashboard = (props) => {
  return (
    <div className="h-full w-full px-5">
      <Header changeUser={props.changeUser} role={props.role} />
      <CreateTask />
      <AllTask />
    </div>
  );
};

export default AdminDashboard;
