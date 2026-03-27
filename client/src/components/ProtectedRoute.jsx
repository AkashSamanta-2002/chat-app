import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const { isAuthenticated, dataLoading } = useSelector((state) => state.user);

  useEffect(() => {
    // console.log(screenLoading, isAuthenticated)
    if (!isAuthenticated && !dataLoading) navigate("/login");
  }, [isAuthenticated, dataLoading]);

  return children;
};

export default ProtectedRoute;
