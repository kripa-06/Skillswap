import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [form, setForm] = useState({
    bio: "",
    location: "",
    skillsOffered: "",
    skillsWanted: "",
  });

  // Load profile when page opens
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get(`/profile/${user.id}`);

      setForm({
        bio: res.data.bio || "",
        location: res.data.location || "",
        skillsOffered: (res.data.skillsOffered || []).join(", "),
        skillsWanted: (res.data.skillsWanted || []).join(", "),
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.put("/profile/update", {
        userId: user.id,
        bio: form.bio,
        location: form.location,
        skillsOffered: form.skillsOffered
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        skillsWanted: form.skillsWanted
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      });

      // Update localStorage
      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Profile updated successfully!");

    } catch (error) {
      alert(error.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-green-200 py-10">
        <div className="max-w-2xl mx-auto bg-purple-300 rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-blue-700 mb-6">
            My Profile
          </h1>
        
          <form onSubmit={handleSubmit} className="space-y-5">

            <textarea
              name="bio"
              value={form.bio}
              placeholder="Tell us about yourself..."
              onChange={handleChange}
              className="w-full border rounded-lg p-3 bg-blue-200"
              rows="4"
            />

            <input
              type="text"
              name="location"
              value={form.location}
              placeholder="Location"
              onChange={handleChange}
              className="w-full bg-blue-200 border rounded-lg p-3"
            />

            <input
              type="text"
              name="skillsOffered"
              value={form.skillsOffered}
              placeholder="Skills Offered (comma separated)"
              onChange={handleChange}
              className="w-full  bg-blue-200 border rounded-lg p-3"
            />

            <input
              type="text"
              name="skillsWanted"
              value={form.skillsWanted}
              placeholder="Skills Wanted (comma separated)"
              onChange={handleChange}
              className="w-full bg-blue-200 border rounded-lg p-3"
            />
        

            <button
              type="submit"
              className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800"
            >
              Save Profile
            </button>

          </form>
        </div>
      </div>
    </>
  );
}

export default Profile;