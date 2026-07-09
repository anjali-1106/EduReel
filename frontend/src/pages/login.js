import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../style/Login.css"


function LoginPage() {
    const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "https://edureel-backend.onrender.com/api/auth/login",
        form
      );
      alert(res.data.message);
      localStorage.setItem("user",JSON.stringify(res.data.user));
        navigate("/home"); // go to home after signup
      
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="magic-body">
        <div className="signup-card">
      <h2>Login</h2>
      <div className="input-group">
      <input name="email" placeholder="Email" autoComplete="off" onChange={handleChange} />
      <br /><br />
      </div>
      <div className="input-group">
      <input name="password" placeholder="Password" type="password" autoComplete="new-password" onChange={handleChange} />
      <br /><br />
       </div>
      <button onClick={handleLogin} className="magic-button">Login</button>
      </div>
    </div>
  );
}

export default LoginPage;