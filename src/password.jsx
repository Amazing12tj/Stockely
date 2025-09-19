import { useState } from "react";
import { FaKey } from "react-icons/fa";
import stockelyLogo from "./images/stockelylogo.png";
import { useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";

const ChangePassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Password changed successfully!");
    navigate("/login");
  };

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

      <h2 className="text-gray-800 text-lg sm:text-xl font-semibold mb-6">
        Change Password
      </h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full max-w-[320px]">
        {/* New Password */}
        <label className="block text-gray-700 mb-1 text-sm sm:text-base">
          New Password
        </label>
        <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 mb-4">
          <FaKey className="text-gray-500 mr-2" />
          <input
            type="password"
            className="w-full outline-none bg-transparent text-sm sm:text-base"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Confirm Password */}
        <label className="block text-gray-700 mb-1 text-sm sm:text-base">
          Confirm New Password
        </label>
        <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 mb-6">
          <FaKey className="text-gray-500 mr-2" />
          <input
            type="password"
            className="w-full outline-none bg-transparent text-sm sm:text-base"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full max-w-[320px] bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Send Link
        </button>
      </form>
    </div>
  );
};

export default ChangePassword;
