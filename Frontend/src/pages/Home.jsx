import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-r bg-green-300 flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-6xl font-bold text-blue-700">
          Welcome to SkillSwap
        </h1>

        <p className="mt-6 text-xl text-gray-700 max-w-2xl bg-green-300">
          Learn new skills from people around you and share the skills you
          already have. Connect, collaborate, and grow together.
        </p>

        <div className="mt-10 flex gap-6">
          <Link to="/login">
            <button className="bg-blue-700 text-white px-8 py-3 rounded-xl hover:bg-blue-800 transition duration-300">
              Get Started
            </button>
          </Link>

          
        </div>
      </div>
    </>
  );
}

export default Home;