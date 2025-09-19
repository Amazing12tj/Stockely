import { useNavigate } from "react-router-dom";
import { HiOutlineMail } from "react-icons/hi";
import { IoArrowBack } from "react-icons/io5";
import { FaUser, FaKey } from "react-icons/fa";
import stockelyLogo from "./images/stockelylogo.png";

const Signup = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-white px-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 text-xl"
      >
        <IoArrowBack />
      </button>

      {/* Logo */}
      <img
        src={stockelyLogo}
        alt="Stockely Logo"
        className="w-[180px] sm:w-[200px] h-auto mb-4"
      />

      {/* Title */}
      <h2 className="text-gray-800 text-lg sm:text-xl font-bold mb-6">
        Create an Account
      </h2>

      {/* Name Input */}
      <div className="w-full max-w-[320px] mb-4">
        <label className="block text-gray-800 text-sm sm:text-base mb-1">
          Name
        </label>
        <div className="flex items-center border border-gray-400 rounded-lg px-3 py-2 bg-gray-100">
          <FaUser className="text-gray-600 mr-2" />
          <input
            type="text"
            placeholder="Olugenga Agboola"
            className="bg-transparent flex-1 outline-none text-gray-700 text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Email Input (Fixed Icon) */}
      <div className="w-full max-w-[320px] mb-4">
        <label className="block text-gray-800 text-sm sm:text-base mb-1">
          Email
        </label>
        <div className="flex items-center border border-gray-400 rounded-lg px-3 py-2 bg-gray-100">
          <HiOutlineMail className="text-gray-600 mr-2" />
          <input
            type="email"
            placeholder="yourname@example.com"
            className="bg-transparent flex-1 outline-none text-gray-700 text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Password Input */}
      <div className="w-full max-w-[320px] mb-6">
        <label className="block text-gray-800 text-sm sm:text-base mb-1">
          Password
        </label>
        <div className="flex items-center border border-gray-400 rounded-lg px-3 py-2 bg-gray-100">
          <FaKey className="text-gray-600 mr-2" />
          <input
            type="password"
            placeholder="••••••••"
            className="bg-transparent flex-1 outline-none text-gray-700 text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Sign Up Button */}
      <button
        onClick={() => navigate("/dashboard")}
        className="w-full max-w-[320px] bg-blue-500 text-white font-bold py-3 rounded-lg text-lg hover:bg-blue-600 transition"
      >
        Sign Up
      </button>

      {/* Login Link */}
      <p className="mt-6 text-gray-800 text-sm sm:text-base">
        Already have an account?
        <span
          className="text-blue-500 cursor-pointer hover:underline ml-1"
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </p>
    </div>
  );
};

export default Signup;
