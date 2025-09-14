import React, { useState } from "react";
import LoginComponent from "../../components/Etudiant/LoginComponent";
import { useNavigate } from "react-router-dom";
import { etudiant } from "../../services/data";
import Profiles from "../../layouts/Profiles";

function Login() {
  const navigate = useNavigate();
  const [isLogged, setIsLogged] = useState(false);

  const handleLogin = (user) => {
    setIsLogged(true);
    localStorage.setItem("isAuth", "true");
    localStorage.setItem("user", JSON.stringify(user));
    
    navigate("/");
  };

  return (
    <div>
      <Profiles />
      <LoginComponent onLogin={handleLogin} />
    </div>
  );
}

export default Login;