import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { HiOutlineMail } from "react-icons/hi";
import { IoArrowBack } from "react-icons/io5";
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
      <h2 className="text-gray-700 text-lg sm:text-xl font-semibold mb-6">
        Create an Account
      </h2>

      {/* Google Signup Button */}
      <button className="flex items-center justify-center w-full max-w-[320px] p-3 mb-4 bg-white border border-gray-300 rounded-lg shadow-md hover:shadow-lg transition">
        <FcGoogle className="text-2xl mr-2" />
        <span className="text-blue-600 text-sm sm:text-base">
          Sign up with Google
        </span>
      </button>

      {/* OR Divider */}
      <div className="flex items-center w-full max-w-[320px] my-4">
        <hr className="flex-grow border-gray-400" />
        <span className="px-2 text-gray-500 text-sm sm:text-base">Or</span>
        <hr className="flex-grow border-gray-400" />
      </div>

      {/* Email Signup Button */}
      <button
        className="flex items-center justify-center w-full max-w-[320px] p-3 bg-gray-200 border border-gray-400 rounded-lg shadow-md hover:bg-gray-300 transition"
        onClick={() => navigate("/register")}
      >
        <HiOutlineMail className="text-2xl mr-2 text-gray-700" />
        <span className="text-gray-700 text-sm sm:text-base">
          Sign up with Email
        </span>
      </button>

      {/* Login Link */}
      <p className="mt-6 text-gray-600 text-sm sm:text-base">
        Already have an account?
        <span
          className="text-blue-600 cursor-pointer hover:underline ml-1"
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </p>
    </div>
  );
};

export default Signup;
