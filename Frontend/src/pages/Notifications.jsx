import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const load = async () => {
      try {
        const sent = await api.get(`/requests/sent/${user.id}`);
        const incoming = await api.get(`/requests/incoming/${user.id}`);

        const sentNotifs = sent.data.map((r) => ({
          id: r._id,
          type: "sent",
          text: `You sent a request to ${r.receiver.name}`,
          status: r.status,
        }));

        const incomingNotifs = incoming.data.map((r) => ({
          id: r._id,
          type: "incoming",
          text: `${r.sender.name} sent you a request`,
          status: r.status,
        }));

        setNotifications([...incomingNotifs, ...sentNotifs]);
      } catch (err) {
        console.log(err);
      }
    };

    load();
  }, []);

  const badgeColor = (status) => {
    if (status === "Accepted")
      return "bg-green-100 text-green-700";
    if (status === "Rejected")
      return "bg-red-100 text-red-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-b bg-green-200 p-6">

        <div className="max-w-3xl mx-auto">

          {/* Header */}
          <h1 className="text-3xl font-bold text-center text-blue-700 mb-10">
            🔔 Notifications
          </h1>

          {/* Feed */}
          <div className="space-y-4">
            {notifications.length === 0 ? (
              <div className="text-center text-gray-500 mt-10">
                No notifications yet
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className="bg-purple-300 border border-gray-100 shadow-md rounded-xl p-5 flex justify-between items-center hover:shadow-lg transition"
                >
                  {/* Left */}
                  <div>
                    <p className="text-gray-800 font-medium">
                      {n.text}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {n.type === "incoming"
                        ? "Incoming request"
                        : "Sent request"}
                    </p>
                  </div>

                  {/* Badge */}
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${badgeColor(
                      n.status
                    )}`}
                  >
                    {n.status}
                  </span>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </>
  );
}

export default Notifications;