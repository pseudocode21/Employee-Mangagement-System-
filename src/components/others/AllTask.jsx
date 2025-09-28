import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userdata, setUserData] = useContext(AuthContext);
  return (
    <div className=" mt-10 h-60 p-5 rounded">
      <div className="bg-red-500  text-black mb-2 py-2 px-4 flex justify-between ">
        <h2 className="w-1/5">Employee Name</h2>
        <h3 className="w-1/5 ">New Task</h3>
        <h5 className="w-1/5">Active Task</h5>
        <h5 className="w-1/5 ">Completed</h5>
        <h5 className="w-1/5 ">Failed</h5>
      </div>
      {userdata.map(function (elem, idx) {
        return (
          <div
            className="border-2 border-gray-500 mb-2 py-2 px-4 flex justify-between "
            key={idx}
          >
            <h2 className="w-1/5">{elem.firstName}</h2>
            <h5 className="w-1/5">{elem.taskCounts.newTask}</h5>
            <h3 className="w-1/5">{elem.taskCounts.active}</h3>
            <h5 className="w-1/5 ">{elem.taskCounts.completed}</h5>
            <h5 className="w-1/5 ">{elem.taskCounts.failed}</h5>
          </div>
        );
      })}
    </div>
  );
};

export default AllTask;
