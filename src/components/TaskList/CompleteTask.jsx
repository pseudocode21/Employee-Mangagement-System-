import React from "react";

const CompleteTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 h-full w-[300px] p-5 bg-green-400 rounded-xl ">
      <div className="flex justify-between text-sm   items-center">
        {" "}
        <h3 className="bg-red-500 px-3  py-1 rounded">{data.category}</h3>
        <h4>{data.taskDate}s</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold ">{data.tasktitle}</h2>
      <p className="text-smmt-2 ">{data.taskDescription}</p>
      <div className="mt-4">
        <button className="w-full bg-green-500 rounded py-1 ">Completed</button>
      </div>
    </div>
  );
};

export default CompleteTask;
