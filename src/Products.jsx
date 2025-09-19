import {
  FaChevronDown,
  FaCommentDots,
  FaFilter,
  FaMapMarkerAlt,
  FaPlus,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";
import stockelyLogo from "./images/stockelylogo.png";
import { HiMenu } from "react-icons/hi";
import { useState } from "react";
import SearchBar from "./components/SearchBar";
import { MdAttachMoney, MdOutlineCancel } from "react-icons/md";

function Products() {
  const [showMenu, setShowMenu] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  return showFilter ? (
    <div className="bg-white w-full min-h-[100vh]">
      <div className="container ">
        <h1 className="text-xl font-[600] text-start">Filter</h1>
        <div className="mt-4 flex flex-col gap-4">
          <p className="flex gap-2 items-center">
            <MdAttachMoney size={20} />
            Budget
          </p>
          <p className="text-[red] mt-2">Minimum should be less than #4000</p>
        </div>
        <div className="flex gap-3 items-center mt-4">
          <input
            className="border border-[#333] py-3 px-5 bg-[#ddd]"
            value="#1000"
          />
          <span>-</span>
          <input
            className="border border-[#333] py-3 px-5 bg-[#ddd]"
            value="#4000"
          />
        </div>
      </div>
    </div>
  ) : (
    
    <div className="bg-white w-full min-h-[100vh]">
      {/* Header Section */}

      <div className="left-5 flex items-center">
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
      <SearchBar />
      <div className="flex items-center gap-2 p-4">
        <button
          type="button"
          className="flex gap-2"
          onClick={() => setShowFilter(!showFilter)}
        >
          <FaFilter />
          Filter
        </button>
        <button
          type="button"
          className="flex items-center gap-2 p-3 rounded-full border"
          onClick={() => setShowFilter(!showFilter)}
        >
          Sort <FaChevronDown />
        </button>
        <button
          type="button"
          className="flex items-center gap-2 p-3 rounded-full border"
          onClick={() => setShowFilter(!showFilter)}
        >
          Budget <FaChevronDown />
        </button>
      </div>
    </div>
  );
}

export default Products;
