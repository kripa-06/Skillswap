import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    pending: 0,
    accepted: 0,
    rejected: 0,
  });

  const loadStats = async () => {
    try {
      const res = await api.get(`/requests/sent/${user.id}`);
      const requests = res.data;

      let pending = 0;
      let accepted = 0;
      let rejected = 0;

      requests.forEach((r) => {
        if (r.status === "Pending") pending++;
        else if (r.status === "Accepted") accepted++;
        else if (r.status === "Rejected") rejected++;
      });

      setStats({ pending, accepted, rejected });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-green-200 p-8">

        {/* PROFILE CARD */}
        <div className="bg-purple-300 shadow-lg rounded-xl p-6 max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-blue-700">
            Welcome, {user.name}
          </h1>

          <p className="mt-2 text-gray-600">📧 {user.email}</p>

          <p className="mt-2 text-gray-600">
            📍 {user.location || "No location added"}
          </p>

          <div className="mt-4">
            <h3 className="font-semibold text-green-700">
              Skills Offered
            </h3>

            <div className="flex flex-wrap gap-2 mt-2">
              {user.skillsOffered?.length > 0 ? (
                user.skillsOffered.map((s, i) => (
                  <span
                    key={i}
                    className="bg-green-100 text-green-700 px-3 py-1 rounded-full"
                  >
                    {s}
                  </span>
                ))
              ) : (
                <p>No skills added</p>
              )}
            </div>
          </div>

          <div className="mt-4">
            <h3 className="font-semibold text-blue-700">
              Skills Wanted
            </h3>

            <div className="flex flex-wrap gap-2 mt-2">
              {user.skillsWanted?.length > 0 ? (
                user.skillsWanted.map((s, i) => (
                  <span
                    key={i}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full"
                  >
                    {s}
                  </span>
                ))
              ) : (
                <p>No skills added</p>
              )}
            </div>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="grid md:grid-cols-4 gap-4 mt-8 max-w-5xl mx-auto">
          <button
            onClick={() => navigate("/browse")}
            className="bg-blue-600 text-white p-4 rounded-lg"
          >
            Browse Users
          </button>

          <button
            onClick={() => navigate("/requests")}
            className="bg-green-600 text-white p-4 rounded-lg"
          >
            Incoming Requests
          </button>

          <button
            onClick={() => navigate("/sent")}
            className="bg-purple-600 text-white p-4 rounded-lg"
          >
            Sent Requests
          </button>

          <button
            onClick={() => navigate("/profile")}
            className="bg-gray-700 text-white p-4 rounded-lg"
          >
            Edit Profile
          </button>
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-3 gap-4 mt-8 max-w-5xl mx-auto">
          <div className="bg-yellow-200 p-4 rounded-lg text-center">
            <h2 className="text-xl font-bold">{stats.pending}</h2>
            <p>Pending</p>
          </div>

          <div className="bg-green-400 p-4 rounded-lg text-center">
            <h2 className="text-xl font-bold">{stats.accepted}</h2>
            <p>Accepted</p>
          </div>

          <div className="bg-red-200 p-4 rounded-lg text-center">
            <h2 className="text-xl font-bold">{stats.rejected}</h2>
            <p>Rejected</p>
          </div>
        </div>

      </div>
    </>
  );
}

export default Dashboard;