import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function SentRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user.id;

  const loadRequests = async () => {
    try {
      const res = await api.get(`/requests/sent/${userId}`);
      setRequests(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load sent requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-green-100 p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700">
          Sent Requests
        </h1>

        {loading ? (
          <div className="text-center mt-10">Loading...</div>
        ) : requests.length === 0 ? (
          <div className="text-center mt-10 text-gray-500">
            No Sent Requests
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {requests.map((r) => (
              <div
                key={r._id}
                className="bg-purple-200 p-5 rounded-xl shadow-lg"
              >
                {/* Name */}
                <h2 className="text-2xl font-bold text-blue-700">
                  {r.receiver.name}
                </h2>

                {/* Location */}
                <p className="mt-2">
                  📍 {r.receiver.location || "No location added"}
                </p>

                {/* Skills Offered */}
                <div className="mt-4">
                  <h3 className="font-semibold text-green-700">
                    Skills Offered
                  </h3>

                  {r.receiver.skillsOffered?.length > 0 ? (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {r.receiver.skillsOffered.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600 mt-1">
                      No skills offered
                    </p>
                  )}
                </div>

                {/* Wants to Learn */}
                <div className="mt-4">
                  <h3 className="font-semibold text-blue-700">
                    Wants to Learn
                  </h3>

                  {r.receiver.skillsWanted?.length > 0 ? (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {r.receiver.skillsWanted.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600 mt-1">
                      No learning goals
                    </p>
                  )}
                </div>

                {/* Status */}
                <div className="mt-5">
                  <span
                    className={`px-3 py-1 rounded-full text-white font-semibold ${
                      r.status === "Accepted"
                        ? "bg-green-600"
                        : r.status === "Rejected"
                        ? "bg-red-600"
                        : "bg-yellow-500"
                    }`}
                  >
                    {r.status}
                  </span>
                </div>

                {/* Contact / Status Message */}
                {r.status === "Accepted" ? (
                  <div className="mt-5 bg-green-100 border border-green-400 p-4 rounded-lg">
                    <p className="font-semibold text-green-700">
                      🎉 Your request has been accepted!
                    </p>

                    <p className="mt-2">
                      You can contact <b>{r.receiver.name}</b> at:
                    </p>

                    <p className="font-semibold text-blue-700">
                      📧 {r.receiver.email}
                    </p>
                  </div>
                ) : r.status === "Pending" ? (
                  <div className="mt-5 bg-yellow-100 border border-yellow-300 p-4 rounded-lg">
                    ⏳ Waiting for <b>{r.receiver.name}</b> to respond.
                  </div>
                ) : (
                  <div className="mt-5 bg-red-100 border border-red-300 p-4 rounded-lg">
                    ❌ Unfortunately, <b>{r.receiver.name}</b> rejected your request.
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default SentRequests;