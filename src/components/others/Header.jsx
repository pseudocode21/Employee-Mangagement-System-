import React from "react";

const Header = ({ data }) => {
  // const username = data.firstName ? data.firstName : "Admin";
  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    window.location.reload();
  };
  return (
    <div className="flex  items-end justify-between">
      <h1 className="text-2xl">
        Hello <br /> <span className="text-3xl font-semibold"> username👋</span>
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
