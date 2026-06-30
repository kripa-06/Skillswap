import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Requests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  const loadRequests = async () => {
    try {
      const res = await api.get(`/requests/incoming/${user.id}`);
      setRequests(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const updateStatus = async (requestId, status) => {
    const confirmAction = window.confirm(
      `Are you sure you want to ${status.toLowerCase()} this request?`
    );

    if (!confirmAction) return;

    try {
      await api.put(`/requests/status/${requestId}`, {
        status,
      });

      alert(`Request ${status}`);

      loadRequests();
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-green-200 p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700">
          Incoming Requests
        </h1>

        {loading ? (
          <p className="text-center mt-10">Loading...</p>
        ) : requests.length === 0 ? (
          <p className="text-center mt-10">No Requests</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {requests.map((req) => (
              <div
                key={req._id}
                className="bg-purple-300 p-5 rounded-2xl shadow"
              >
                <h2 className="font-bold text-lg">
                  {req.sender?.name}
                </h2>

                <p>📍 {req.sender?.location}</p>

                <p className="mt-2 font-semibold">Skills Offered:</p>
                <p>{req.sender?.skillsOffered?.join(", ")}</p>

                <p className="mt-3 font-bold">
                  Status: {req.status}
                </p>

                {/* Contact information only after acceptance */}
                {req.status === "Accepted" ? (
                  <div className="mt-4 bg-green-100 border border-green-400 p-3 rounded-lg">
                    <p className="font-semibold text-green-700">
                      🎉 Request Accepted!
                    </p>

                    <p className="mt-2">
                      You can contact <b>{req.sender?.name}</b> at:
                    </p>

                    <p className="font-semibold text-blue-700">
                      📧 {req.sender?.email}
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 text-gray-700 italic">
                    Contact details will be shared after you accept the request.
                  </p>
                )}

                {req.status === "Pending" && (
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => updateStatus(req._id, "Accepted")}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                      Accept
                    </button>

                    <button
                      onClick={() => updateStatus(req._id, "Rejected")}
                      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                    >
                      Reject
                    </button>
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

export default Requests;