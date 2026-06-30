import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/auth/login", form);

      // Save token
      localStorage.setItem("token", res.data.token);

      // Save logged-in user
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      const user = res.data.user;

      const profileComplete =
        user.bio?.trim() &&
        user.location?.trim() &&
        user.skillsOffered?.length > 0 &&
        user.skillsWanted?.length > 0;

      alert("Login Successful!");

      if (profileComplete) {
        navigate("/browse");
      } else {
        navigate("/profile");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r bg-green-300">

        <div className="bg-purple-300 p-10 rounded-2xl shadow-xl w-full max-w-md">

          <h2 className="text-3xl font-bold text-center text-blue-700">
            Welcome Back
          </h2>

          <p className="text-center text-gray-500 mt-2">
            Login to your SkillSwap account
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-4 "
          >

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-purple-200 border p-3 rounded-lg"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full bg-purple-200 border p-3 rounded-lg"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 disabled:bg-gray-400"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="text-center mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-700 font-semibold"
            >
              Sign Up
            </Link>
          </p>

        </div>

      </div>
    </>
  );
}

export default Login;