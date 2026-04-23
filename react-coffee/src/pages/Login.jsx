import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/login", form);

      /* save token */
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      const user = res.data.user

      if (user?.role === "admin") {
        navigate("/admin")
      } else {
        navigate("/user")
      }
    } catch (err) {
        alert("Login failed");
  }
};

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow w-[350px]">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label>Email</label>
            <input
              name="email"
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"/>
          </div>

          <div>
            <label>Password</label>
            <input
              name="password"
              type="password"
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"/>
          </div>
          <div className="flex gap-2 justify-center items-center">
          <label htmlFor="">Dont have any account?</label><a className="font-bold text-blue-600" href="/user/register"> Register</a>
          </div>
          <button className="w-full bg-blue-600 text-white py-2 rounded">
            Login
          </button>

        </form>
      </div>
    </div>
  );
}

export default Login;
