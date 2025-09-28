import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  const [tasktitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [asignTo, setAsignTo] = useState("");
  const [category, setCategory] = useState("");

  const [userdata, setUserData] = useContext(AuthContext);
  const submitHandler = (e) => {
    e.preventDefault();
    const task = {
      tasktitle,
      taskDescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    };
    const data = JSON.parse(localStorage.getItem("employees"));
    data.forEach(function (elem) {
      if (asignTo == elem.firstName) {
        elem.tasks.push(task);
        elem.taskCounts.newTask = elem.taskCounts.newTask + 1;
      }
    });
    localStorage.setItem("employees", JSON.stringify(data));
    setUserData(data);
    setTaskDate("");
    setTaskTitle("");
    setAsignTo("");
    setTaskDescription("");
    setCategory("");
  };
  return (
    <div className="p-5 bg-[#1C1C1C] mt-7 rounded ">
      <form
        onSubmit={(e) => submitHandler(e)}
        className="flex flex-wrap w-full items-start justify-between"
      >
        <div className="w-1/2">
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
            <input
              type="text"
              className="text-sm py-1 px-2 w-4/5 outline-none rounded border-[1px] border-gray-400  mb-4"
              placeholder="Make a UI Design"
              value={tasktitle}
              onChange={(e) => setTaskTitle(e.target.value)}
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
            <input
              type="date"
              className="text-sm py-1 px-2 w-4/5 outline-none rounded border-[1px] border-gray-400  mb-4"
              placeholder="Make a UI Design"
              value={taskDate}
              onChange={(e) => setTaskDate(e.target.value)}
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Asign to</h3>
            <input
              type="text"
              className="text-sm py-1 px-2 w-4/5 outline-none rounded border-[1px] border-gray-400  mb-4"
              placeholder="Task Assigned To"
              value={asignTo}
              onChange={(e) => setAsignTo(e.target.value)}
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
            <input
              type="text"
              className="text-sm py-1 px-2 w-4/5 outline-none rounded border-[1px] border-gray-400  mb-4"
              placeholder="Task Cateory - frontend , development, backend,etc."
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>
        </div>
        <div className="w-2/5 flex flex-col items-start">
          <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
          <textarea
            className="w-full h-44 text-sm py-2 px-4 outline-none border-[1px] border-gray-400 rounded"
            name=""
            id=""
            placeholder="Write About the Task..."
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
          ></textarea>
          <button className="bg-emerald-500  py-3  px-5   hover:bg-emerald-600 hover:cursor-pointerrounded text-sm mt-4 w-full">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
