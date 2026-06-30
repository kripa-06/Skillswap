import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">SkillSwap</h1>

      <div className="flex gap-5 items-center">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/browse">Browse</Link>
        <Link to="/requests">Requests</Link>
        <Link to="/sent-requests">Sent</Link>
        <Link to="/notifications">Notifications</Link>
        <Link to="/profile">Profile</Link>

        <span className="font-semibold">👋 {user?.name}</span>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;