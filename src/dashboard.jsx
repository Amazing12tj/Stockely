import {
  FaHome,
  FaMobileAlt,
  FaCouch,
  FaGamepad,
  FaCar,
  FaFlask,
  FaTshirt,
  FaChild,
  FaBook,
  FaMapMarkerAlt,
  FaSearch,
  FaPlus,
  FaUser,
  FaCommentDots,
  FaSignOutAlt,
} from "react-icons/fa";
import { HiMenu } from "react-icons/hi";
import { useState, useEffect, useRef } from "react";
import stockelyLogo from "./images/stockelylogo.png";
import nikeshoe from "./images/shoe.png";
import bigBag from "./images/bag.png";
import smallBag from "./images/bad2.png";
import suggestion1 from "./images/suggestion1.png";
import suggestion2 from "./images/suggestion2.png";
// import SearchBar from "./components/SearchBar";
// import FilterButtons from "./components/filterButtons";
// import ResultHeader from "./components/ResultHeader";
// import ProductCard from "./components/productcard";

const Dashboard = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".menu-container")) {
        setShowMenu(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const suggestions = [
    { name: "Olu Sweet", img: suggestion1 },
    { name: "Destiny Ene", img: suggestion2 },
  ];

  const products = [
    {
      id: 1,
      image: "shoe.jpg",
      title: "Nike Airforce",
      price: 19.0,
      rating: 3,
    },
    { id: 2, image: "bag.jpg", title: "Designer Bag", price: 19.0, rating: 3 },
  ];

  const categories = [
    { name: "Apartment", icon: <FaHome size={24} className="text-blue-500" /> },
    {
      name: "Phone",
      icon: <FaMobileAlt size={24} className="text-blue-500" />,
    },
    {
      name: "Furniture",
      icon: <FaCouch size={24} className="text-yellow-500" />,
    },
    { name: "Gadget", icon: <FaGamepad size={24} className="text-blue-500" /> },
    { name: "Vehicle", icon: <FaCar size={24} className="text-blue-500" /> },
    { name: "Beauty", icon: <FaFlask size={24} className="text-yellow-500" /> },
    { name: "Fashion", icon: <FaTshirt size={24} className="text-blue-500" /> },
    { name: "Kids", icon: <FaChild size={24} className="text-yellow-500" /> },
    { name: "Book", icon: <FaBook size={24} className="text-yellow-500" /> },
  ];

  return (
    <div className="bg-white w-full min-h-[100vh]">
      {/* Header Section */}
      <div className="flex items-center">
        {/* Menu + Logo Group (Completely Touching) */}
        <div className="flex items-center gap-0">
          {/* Menu Icon */}
          <div className="relative">
            <HiMenu
              className="text-2xl cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
            />
            {showMenu && (
              <div className="absolute bg-white shadow-lg p-4 rounded-lg flex flex-col gap-4 w-[191px] top-[40px] left-0 z-50">
                <div className="flex items-center gap-3 cursor-pointer">
                  <FaPlus className="text-lg" /> <span>Sell</span>
                </div>
                <div className="flex items-center gap-3 cursor-pointer">
                  <FaUser className="text-lg" /> <span>Profile</span>
                </div>
                <div className="flex items-center gap-3 cursor-pointer relative">
                  <FaCommentDots className="text-lg" /> <span>Chat</span>
                  <span className="absolute right-2 top-2 w-2.5 h-2.5 bg-blue-500 rounded-full"></span>
                </div>
                <div className="flex items-center gap-3 cursor-pointer text-red-600">
                  <FaSignOutAlt className="text-lg" /> <span>Log Out</span>
                </div>
              </div>
            )}
          </div>

          {/* Logo */}
          <img
            src={stockelyLogo}
            alt="Stockely Logo"
            className="w-[150px] h-auto -ml-4"
          />
        </div>

        <div className="flex-1"></div>

        {/* Location */}
        <div className="flex items-center text-blue-500">
          <FaMapMarkerAlt className="mr-1" />
          <span>Port Harcourt</span>
        </div>
      </div>

      <div className="relative w-full max-w-3xl mx-auto">
        {/* Search Bar Input */}
        <div className="flex items-center border border-blue-300 rounded-1g overflow-hidden bg-white">
          <FaSearch className="text-gray-500 mx-3" />
          <input
            type="text"
            placeholder="Search item with vendors id or product name"
            className="w-full p-2 outline-none"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSuggestions(e.target.value.length > 0);
            }}
          />
          <button className="bg-blue-500 text-white px-4 py-2">Search</button>
        </div>

        {/* Suggestions Dropdown (Only shows when there are matches) */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute bg-white border border-gray-300 rounded-lg shadow-lg w-full mt-1 z-50">
            {suggestions
              .filter((s) =>
                s.name.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((s, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setSearchQuery(s.name);
                    setShowSuggestions(false);
                  }}
                >
                  <img
                    src={s.img}
                    alt={s.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <span>{s.name}</span>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Categories Section */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full max-w-screen-lg mx-auto mt-8 px-4">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-gray-100 p-4 rounded-lg w-full"
          >
            {/* Icon Wrapper */}
            <div className="flex items-center justify-center bg-gray-200 rounded-lg w-12 h-12">
              {cat.icon}
            </div>
            <p className="text-sm font-medium mt-2">{cat.name}</p>
          </div>
        ))}
      </div>

      {/* For You Section */}
      <div className="w-full max-w-screen-lg mx-auto mt-8 px-4">
        <div className="flex items-center border-t border-b py-3">
          <h2 className="text-gray-800 text-lg font-semibold">For You</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
          {[
            { name: "Nike Airforce", price: "$19.0", img: nikeshoe, link: "#" },
            { name: "Adidas Sneakers", price: "$25.0", img: bigBag, link: "#" },
            { name: "Puma Classic", price: "$22.0", img: smallBag, link: "#" },
            { name: "Reebok Sport", price: "$20.5", img: smallBag, link: "#" },
          ].map((product, i) => (
            <div key={i} className="border p-4 rounded-lg bg-white shadow-md">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-32 object-cover rounded-md"
              />
              <p className="text-blue-600 font-semibold mt-2">
                {product.price}
              </p>
              <a
                href={product.link}
                className="text-blue-500 text-sm font-medium block"
              >
                {product.name}
              </a>
              <div className="text-yellow-500">⭐⭐⭐☆☆</div>
            </div>
          ))}
        </div>
      </div>

      {/* Load More Button */}
      <div className="flex justify-center items-center border rounded-lg hover:bg-gray-100 w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto mt-6 py-3">
        <button className="w-full text-gray-700 font-semibold text-center">
          Load More
        </button>
      </div>

      {/* Selling Banner */}
      <div className="bg-blue-500 text-white text-center rounded-lg w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto mt-8 p-6">
        <h3 className="font-semibold text-lg">Want To Make Extra Money?</h3>
        <p className="text-sm mt-2">
          Start by selling things in your community. It&apos;s quick and easy.
        </p>
        <button className="mt-4 border border-white py-2 px-6 rounded-lg">
          Start Selling
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
