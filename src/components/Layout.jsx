import React from "react";
import { useSelector } from "react-redux";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const auth = useSelector((state) => state.auth.auth);
  return (
    <>
      {auth && <Navbar />}
      <Outlet />
    </>
  );
};
export default Layout;

//outlet serves as a placeholder to render the matching child route elements within a parent
//component layout
//in add transaction form if balance is less than expenditure entry then don't allow
//entry of expenditure
//implement toggle on all pages login also
//give background to navbar
//improve css of transaction history page
//on clicking edit transaction take it to add transaction page, use uuid to change
//make delete transaction where we show a modal and ask user if they really want to delete
//a transaction or not
//show edit transaction and delete transaction feature in transaction history feature
//improve css of dropdown in transaction history
//show icon of icnome as coin and expenditure as decreasing arrow in transaction history
//and homepage
