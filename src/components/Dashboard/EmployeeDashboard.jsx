import React from "react";
import Header from "../others/Header";
import TaskListNumbers from "../others/TaskListNumbers";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = ({ data }) => {
  console.log({ data });

  return (
    <>
      <Header data={data} />
      <TaskListNumbers data={data} />
      <TaskList data={data} />
    </>
  );
};

export default EmployeeDashboard;
