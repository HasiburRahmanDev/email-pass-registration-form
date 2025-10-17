import React from "react";
import { Outlet } from "react-router";
import NavBar from "../components/NavBar";
import Home from "../components/Home";

const Root = () => {
  return (
    <div>
      <NavBar />
      <Outlet></Outlet>
    </div>
  );
};

export default Root;
