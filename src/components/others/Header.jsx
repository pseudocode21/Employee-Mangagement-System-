import React from "react";

const Header = (props) => {
  const displayName = props.role == "admin" ? "Admin" : props.data?.firstName;
  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    props.changeUser("");
  };
  return (
    <div className="flex  items-end justify-between">
      <h1 className="text-2xl">
        Hello <br />{" "}
        <span className="text-3xl font-semibold">{displayName}👋</span>
      </h1>
      <button
        onClick={logOutUser}
        className="bg-red-500 text-white text-lg font-medium px-5 py-2 rounded-sm"
      >
        Log out
      </button>
    </div>
  );
};

export default Header;
