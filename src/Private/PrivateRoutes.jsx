import React, { use } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Navigate } from "react-router";

const PrivateRoutes = ({ children }) => {
  const { users, loading } = use(AuthContext);

  if(loading){
    return <span className="loading loading-bars loading-xl"></span>
  }

  if (users) {
    return children;
  }

  return <Navigate to="/login"></Navigate>;
};

export default PrivateRoutes;
