import React from "react";

const NewTask = ({ data }) => {
  return (
    <div className="flex-shrink-0 h-full w-[300px] p-5 bg-blue-400 rounded-xl ">
      <div className="flex justify-between text-sm   items-center">
        {" "}
        <h3 className="bg-red-500 px-3  py-1 rounded">{data.category}</h3>
        <h4>{data.taskDate}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold ">{data.tasktitle}</h2>
      <p className="text-smmt-2 ">{data.taskDescription} </p>
      <div className="mt-4">
        <button className="bg-blue-600 py-1 px-2 text-sm rounded">
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;
