import { IoArrowBack } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";
import stockelyLogo from "./images/stockelylogo.png";
import { useNavigate } from "react-router-dom";

const RecoverPassword = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white px-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 text-2xl"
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
      <h2 className="text-gray-800 text-lg sm:text-xl font-semibold">
        Recover Password
      </h2>
      <p className="text-center text-gray-600 text-sm sm:text-base mt-2">
        Enter the email you used to create your Stockely account.
      </p>

      {/* Email Input */}
      <div className="mt-6 w-full max-w-[320px]">
        <label className="block text-gray-700 mb-1 text-sm sm:text-base">
          Email
        </label>
        <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 bg-gray-100 focus-within:border-blue-500">
          <HiOutlineMail className="text-gray-500 text-xl mr-2" />
          <input
            type="email"
            placeholder="yourname@example.com"
            className="bg-transparent flex-1 outline-none text-gray-700 text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Send Link Button */}
      <button
        onClick={() => navigate("/password")}
        className="mt-6 w-full max-w-[320px] bg-blue-600 text-white font-medium py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        Send Link
      </button>
    </div>
  );
};

export default RecoverPassword;
