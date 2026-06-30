import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Browse() {
  const loggedInUser = JSON.parse(localStorage.getItem("user"));

  const [users, setUsers] = useState([]);
  const [skill, setSkill] = useState("");
  const [loading, setLoading] = useState(true);
  const [sentRequests, setSentRequests] = useState([]);

  const userId = loggedInUser?._id || loggedInUser?.id;

  // ===========================
  // Load Users
  // ===========================
  const loadUsers = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        `/profile/users?currentUser=${userId}`
      );

      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  // ===========================
  // Load Sent Requests
  // ===========================
  const loadSentRequests = async () => {
    try {
      const res = await api.get(`/requests/sent/${userId}`);

      const sentIds = res.data.map(
        (request) => request.receiver._id
      );

      setSentRequests(sentIds);
    } catch (err) {
      console.log(err);
    }
  };

  // ===========================
  // Search Users
  // ===========================
  const searchUsers = async () => {
    try {
      setLoading(true);

      if (skill.trim() === "") {
        loadUsers();
        return;
      }

      const res = await api.get(
        `/profile/search?skill=${skill}&currentUser=${userId}`
      );

      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert("Search failed");
    } finally {
      setLoading(false);
    }
  };

  // ===========================
  // Send Request
  // ===========================
  const sendRequest = async (receiverId) => {
    const confirmSend = window.confirm(
      "Are you sure you want to send this request?"
    );

    if (!confirmSend) return;

    try {
      await api.post("/requests/send", {
        sender: userId,
        receiver: receiverId,
      });

      setSentRequests((prev) => [...prev, receiverId]);

      alert("Request sent successfully!");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Failed to send request");
    }
  };

  // ===========================
  // Init
  // ===========================
  useEffect(() => {
    if (!userId) return;

    loadUsers();
    loadSentRequests();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-green-100 p-8">

        <h1 className="text-4xl font-bold text-center text-blue-700">
          Browse SkillSwap Users
        </h1>

        <p className="text-center text-gray-600 mt-2">
          Find people to exchange skills with.
        </p>

        {/* Search */}
        <div className="flex justify-center mt-8 gap-3">

          <input
            type="text"
            placeholder="Search by Skill..."
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            className="border rounded-lg p-3 w-80"
          />

          <button
            onClick={searchUsers}
            className="bg-blue-700 text-white px-6 rounded-lg hover:bg-blue-800"
          >
            Search
          </button>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center mt-12 text-xl">
            Loading users...
          </div>
        ) : users.length === 0 ? (
          <div className="text-center mt-12 text-xl text-gray-500">
            No users found.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

            {users.map((user) => (

              <div
                key={user._id}
                className="bg-purple-200 shadow-lg rounded-xl p-5"
              >

                <h2 className="text-2xl font-bold text-blue-700">
                  {user.name}
                </h2>

                <p className="mt-2">
                  📍 {user.location || "Not added"}
                </p>

                <p className="mt-2 text-gray-600">
                  {user.bio || "No bio"}
                </p>

                {/* Skills */}
                <div className="mt-4">
                  <h3 className="font-semibold text-green-700">
                    Skills Offered
                  </h3>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {user.skillsOffered.map((s, i) => (
                      <span
                        key={i}
                        className="bg-green-100 text-green-700 px-3 py-1 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Button */}
                <button
                  disabled={sentRequests.includes(user._id)}
                  onClick={() => sendRequest(user._id)}
                  className={`w-full mt-6 py-2 rounded-lg text-white ${
                    sentRequests.includes(user._id)
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-700 hover:bg-blue-800"
                  }`}
                >
                  {sentRequests.includes(user._id)
                    ? "✓ Request Sent"
                    : "Send Request"}
                </button>

              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Browse;