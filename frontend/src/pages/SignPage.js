/*import React from "react";
export default function SignupPage(){
    return(
        <div>
            <h2>Hello</h2>
        </div>
    )
}*/
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/Signup.css";

export default function SignupPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "https://edureel-backend.onrender.com/api/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();
      alert(data.message);

      if (res.ok) {
     localStorage.setItem("user",JSON.stringify(data));
        navigate("/home"); // go to home after signup
      }
    } catch (err) {
      console.error(err);
      alert("Signup failed");
    }
  };

  return (
    <div  className="magic-body"  style={{ textAlign: "center", marginTop: "100px" }}>
      <div className="signup-card">
      <h2>Signup</h2>

      <form onSubmit={handleSignup}>
        <div className="input-group">
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          onChange={handleChange}
          required
        />
        </div>
        <br /><br />
       <div className="input-group">
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          onChange={handleChange}
          required
        />
        </div>
        <br /><br />
      <div className="input-group">
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
          required
        />
        </div>
        <br /><br />

        <button type="submit" className="magic-button">Signup</button>
      </form>
      </div>
    </div>
  );
}