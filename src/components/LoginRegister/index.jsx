import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function LoginRegister() {
  const navigate = useNavigate();

  useEffect(() => {
    // Không đăng nhập, không AuthContext, chuyển thẳng qua UserList
    navigate("/users");
  }, [navigate]);

  return null;
}

export default LoginRegister;
