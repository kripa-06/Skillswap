import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/signup", form);

      alert("Account created");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="h-screen bg-green-300 flex items-center justify-center bg-gray-100">
        <form
          onSubmit={handleSubmit}
          className=" bg-purple-300 p-8 rounded-2xl shadow-md w-96"
        >
          <h2 className="text-2xl font-bold mb-4">Signup</h2>

          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            className="w-full bg-purple-200 border p-2 mb-3"
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full bg-purple-200 border p-2 mb-3"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full bg-purple-200 border p-2 mb-3"
          />

          <button className="w-full bg-blue-600 text-white p-2">
            Signup
          </button>

          <p className="mt-3 text-center">
            Already have account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </>
  );
}

export default Signup;