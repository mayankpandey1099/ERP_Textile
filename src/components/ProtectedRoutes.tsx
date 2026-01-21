import React, { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import Main from "./layout/Main";

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
const ProtectedRoutes: React.FC = () => {
  const navigate = useNavigate();
  const authToken = localStorage.getItem("auth-token");
  const isAuthenticated = authToken !== null;

  useEffect(() => {
    const accessToken = localStorage.getItem("auth-token");
    if (accessToken != null) {
      const tokenPayload: any = JSON.parse(atob(accessToken.split(".")[1]));
      const currentTime = Date.now() / 1000;
      if (tokenPayload.exp < currentTime) {
        localStorage.clear();
        navigate("/");
      }
    } else {
      localStorage.clear();
      navigate("/");
    }
  }, []);

  return isAuthenticated ? (
    <Main>
      <Outlet />
    </Main>
  ) : (
    <Navigate to="/" />
  );
};

export default ProtectedRoutes;
