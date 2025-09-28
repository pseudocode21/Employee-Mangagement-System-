import React from "react";
import Header from "../others/Header";
import TaskListNumbers from "../others/TaskListNumbers";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = (props) => {
  return (
    <>
      <Header
        changeUser={props.changeUser}
        data={props.data}
        role={props.role}
      />
      <TaskListNumbers data={props.data} />
      <TaskList data={props.data} />
    </>
  );
};

export default EmployeeDashboard;
