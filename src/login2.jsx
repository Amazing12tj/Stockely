import { IoArrowBack } from "react-icons/io5";
import stockelyLogo from "./images/stockelylogo.png";
import { useNavigate } from "react-router-dom";

const Login = () => {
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
      <h2 className="text-lg sm:text-xl font-semibold text-gray-700 mb-6">
        Log In
      </h2>

      {/* Form Section */}
      <div className="w-full max-w-[320px]">
        {/* Email Input */}
        <label className="block mb-1 text-sm font-medium">Email</label>
        <div className="flex items-center border rounded-lg px-3 py-2 mb-4">
          <span className="mr-2">📧</span>
          <input
            type="email"
            placeholder="Beauty@gmail.com"
            className="w-full outline-none bg-transparent text-sm sm:text-base"
          />
        </div>

        {/* Password Input */}
        <label className="block mb-1 text-sm font-medium">Password</label>
        <div className="flex items-center border rounded-lg px-3 py-2 mb-2">
          <span className="mr-2">🔑</span>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full outline-none bg-transparent text-sm sm:text-base"
          />
        </div>

        {/* Forgot Password Link */}
        <button
          onClick={() => navigate("/recover-password")}
          className="text-blue-500 text-sm underline self-start mb-4"
        >
          Forgot Password?
        </button>

        {/* Login Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="w-full max-w-[320px] bg-blue-600 text-white py-2 rounded-lg font-semibold transition hover:bg-blue-700"
        >
          Log In
        </button>

        {/* Signup Link */}
        <p className="text-sm text-center mt-4">
          Don't have an account?
          <span
            onClick={() => navigate("/signup")}
            className="text-blue-500 cursor-pointer hover:underline"
          >
            {" "}
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
