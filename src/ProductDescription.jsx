import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./productdescription.css";
import { IoLocation } from "react-icons/io5";
import { FaCommentDots, FaEye, FaMapMarkerAlt, FaPlus, FaSignOutAlt, FaUser } from "react-icons/fa";
import { AppContext } from "./context/Appcontext"; 
import axios from "axios";
import { FaFlag } from "react-icons/fa";
import { IoIosCall } from "react-icons/io";
import stockelyLogo from "./images/stockelylogo.png";
import { format, isToday, isYesterday, formatDistanceToNow } from "date-fns";
import { FaAngleDown } from "react-icons/fa";
import { FaAngleUp } from "react-icons/fa";
import { BsShop } from "react-icons/bs";
import { HiMenu } from "react-icons/hi";

function ProductDescription() {
  const [showMenu, setShowMenu] = useState(false);
  const { productId } = useParams();
  const { backendUrl, currentUser } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [sellerDetails, setSellerDetails] = useState(null);
  const [showStoreDetails, setShowStoreDetails] = useState(false);
  const [fetchProducts, setFetchProducts] = useState(false);
  const [message, setMessage] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(-1);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (productId) {
          const response = await axios.post(
            `${backendUrl}/product/get-product`,
            {
              id: productId,
            }
          );
          const productData = response.data;
          if (productData) {
            setProduct(productData);
          } else {
            navigate("/");
          }
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [backendUrl, navigate, productId, fetchProducts]);

  useEffect(() => {
    const fetchSellerDetails = async () => {
      try {
        if (product) {
          const response = await axios.post(
            `${backendUrl}/product/get-seller-details`,
            {
              sellerId: product.sellerId,
            }
          );
          const sellerData = response.data;
          if (sellerData) {
            setSellerDetails(sellerData);
          } else {
            alert("No seller found for this product!");
          }
        }
      } catch (error) {
        console.error("Error fetching details:", error);
      }
    };

    fetchSellerDetails();
  }, [backendUrl, product, fetchProducts]);

  if (!product) {
    return <div>Loading...</div>;
  }

  // Function to handle image navigation
  const handlePrevImage = () => {
    setCurrentImageIndex((prevIndex) => {
      if (prevIndex === -1) return product.images.length - 1; // Move to last image if on coverImage
      return (prevIndex - 1 + product.images.length) % product.images.length;
    });
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) => {
      if (prevIndex === -1) return 0; // Move to the first image in images array from coverImage
      return (prevIndex + 1) % product.images.length;
    });
  };

  // Determine the image to show (coverImage first, then cycle through images)
  const currentImage =
    currentImageIndex === -1
      ? product.coverImage
      : product.images[currentImageIndex];

  const startChat = async (e) => {
    e.preventDefault();
    try {
      if (currentUser) {
        if (product) {
          const response = await axios.post(
            `${backendUrl}/product/start-chat`,
            {
              apiKey: currentUser.apiKey,
              productId: product.id,
              message: message,
            }
          );
          setMessage("");
          alert(response.data.message);
          navigate("/support");
        }
      } else {
        alert("Kindly signin or signup into your account first!");
        navigate("/login");
      }
    } catch (error) {
      console.error("Error fetching details:", error);
      alert(error.response.data.error);
    }
  };

  const handleAvailabilityOption = async (option, product) => {
    if (currentUser) {
      try {
        const response = await axios.post(
          `${backendUrl}/products/handle-availability-option`,
          {
            option,
            productId: product.id,
            apiKey: currentUser.apiKey,
          }
        );
        const responseData = response.data;
        alert(responseData.message);
        setFetchProducts((prev) => !prev);
      } catch (error) {
        console.log({ error: error.response.data.error });
      }
    }
  };

  function formatDate(timestamp) {
    if (timestamp) {
      const date = timestamp;

      if (isToday(date)) {
        return `${format(date, "p")}`;
      } else if (isYesterday(date)) {
        return `Yesterday, ${format(date, "p")}`;
      } else {
        return formatDistanceToNow(date, { addSuffix: true });
      }
    }
    return "";
  }

  return (
    <div className="product-desc-con">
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
      <div className="flex flex-wrap sm:flex-nowrap mt-20 mx-auto gap-4">
        <div className="container prod-1st-container bg-white p-4">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="w-full flex gap-6">
              {/* Thumbnail Images */}
              <div className="flex flex-col space-y-4">
                <img
                  src={product.coverImage}
                  alt="Cover"
                  onClick={() => setCurrentImageIndex(-1)}
                  className={`w-24 h-24 object-cover rounded-md cursor-pointer ${
                    currentImageIndex === -1 ? "border-2 border-blue-500" : ""
                  }`}
                />
                {product.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Product ${index + 1}`}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-24 h-24 object-cover rounded-md cursor-pointer ${
                      index === currentImageIndex
                        ? "border-2 border-blue-500"
                        : ""
                    }`}
                  />
                ))}
              </div>

              {/* Main Image Display with Carousel Controls */}
              <div className="relative w-full">
                <img
                  src={currentImage}
                  alt={product.name}
                  className="w-full h-[500px] object-cover rounded-lg mb-4"
                />

                {/* Carousel Controls */}
                <button
                  onClick={handlePrevImage}
                  className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-gray-700 text-white px-3 py-1 rounded-full"
                >
                  &lt;
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-gray-700 text-white px-3 py-1 rounded-full"
                >
                  &gt;
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2 border-b border-gray-300">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <IoLocation className="text-2xl text-[#ADD8E6]" />{" "}
                {product.location}
              </div>
              <div className="flex items-center justify-center flex-wrap gap-2">
                <FaEye /> {product.views} views
              </div>
            </div>
            <p>{product.description}</p>
          </div>

          <div className="mt-6 space-y-2 border-b border-gray-300">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex flex-col items-center justify-center gap-2">
                <span>Gender</span>
                <span className="text-[#505050]">{product.gender}</span>
              </div>
              <div className="flex flex-col items-center justify-center gap-2">
                <span>Brand</span>
                <span className="text-[#505050]">{product.brand}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2 border-b border-gray-300">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex flex-col items-center justify-center gap-2">
                <span>Sizes</span>
                <div className="flex gap-2 mb-2">
                  {product.size.map((size, index) => (
                    <span
                      key={index}
                      className="cursor-pointer text-[#505050] p-2 rounded-md border border-gray-300"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-2">
                <span>Condtion</span>
                <span className="text-[#505050]">{product.condition}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2 border-b border-gray-300">
            <div className="flex items-center justify-between flex-wrap p-4 gap-4">
              <div className="flex flex-col items-center justify-center gap-2">
                <div className="flex items-center">
                  <BsShop className="mr-2 text-[#333] text-2xl" />
                  Store Address
                </div>
                {showStoreDetails && (
                  <span className="text-[#505050]">
                    {sellerDetails?.storeAddress}
                  </span>
                )}
              </div>
              <button
                type="button"
                className="text-[#1c7ed6] text-600 flex items-center"
                onClick={() => setShowStoreDetails((prev) => !prev)}
              >
                {showStoreDetails ? (
                  <React.Fragment>
                    Hide
                    <FaAngleUp className="text-[#1c7ed6] ml-2 text-xl" />
                  </React.Fragment>
                ) : (
                  <React.Fragment>
                    Show
                    <FaAngleDown className="text-[#1c7ed6] ml-2 text-xl" />
                  </React.Fragment>
                )}
              </button>
            </div>
          </div>

          {/* Seller Information */}
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-col mt-4">
              <div className="flex gap-4">
                <img
                  src={sellerDetails?.profilePhoto}
                  alt="Seller"
                  className="prod-seller-pic"
                />
                <strong> {sellerDetails?.name} </strong>
              </div>
              <p
                className="text-blue-500 cursor-pointer"
                onClick={() => navigate(`/p/${sellerDetails?.username}`)}
              >
                ID: @{sellerDetails?.username}
              </p>
              <div className="flex">
                <strong>
                  Feedback about seller
                  <span className="text-sm text-gray-500 ml-2">
                    {product.sellerFeedbacks?.length || 0}
                  </span>
                </strong>
              </div>
            </div>

            {/* Feedback Section */}
            <div className="mt-4 space-y-4">
              {product.sellerFeedbacks?.map((feedback, index) => (
                <div key={index} className="p-2 bg-gray-50 rounded-md">
                  <p className="text-gray-800">{feedback.comment}</p>
                  <p className="text-xs text-gray-500">
                    {feedback.name} - {formatDate(feedback.date)}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex mt-4 space-x-4">
              {currentUser &&
                product.sellerId === currentUser.username &&
                product.availability !== "sold" && (
                  <button
                    className="text-[#34C759] border border-[#34C759] p-2 rounded-md"
                    onClick={() =>
                      handleAvailabilityOption("mark-as-sold", product)
                    }
                  >
                    Mark As Sold
                  </button>
                )}
              {currentUser && product.sellerId !== currentUser.username && (
                <button className="text-red-600 border border-red-600 flex p-2 rounded-md">
                  <FaFlag className="text-red text-xl mr-2" />
                  Report Seller
                </button>
              )}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="prod-2nd-container rounded-lg  bg-white p-4">
            <div className="w-full space-y-4">
              <h1 className="text-xl font-bold">{product.name}</h1>
              <span className="text-gray-500">{product.category}</span>
              <div className="flex items-center mt-2 text-[#1c7ed6] text-lg font-bold space-x-2">
                <span>₦{product.price.toLocaleString()}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 justify-around space-x-4 mt-4">
                <button
                  onClick={() => setMessage("Pls can you call me back?")}
                  className="prod-supp-msg px-4 py-2 flex justify-center items-center rounded-md"
                >
                  Request Call Back
                </button>
                <button
                  onClick={() =>
                    setMessage(
                      "I'm interested in your product. Can we negotiate the price?"
                    )
                  }
                  className="prod-supp-msg px-4 py-2 flex justify-center items-center rounded-md"
                >
                  Make an Offer
                </button>
                <a
                  href={`tel:${sellerDetails?.phoneNumber}`}
                  className="bg-blue-600 no-underline text-white px-4 py-2 flex justify-center items-center rounded-md"
                >
                  <IoIosCall className="text-xl text-white mr-2" /> Call
                </a>
                <button
                  onClick={() => setMessage("Is this Available?")}
                  className="prod-supp-msg px-4 py-2 flex justify-center items-center rounded-md"
                >
                  Is this Available?
                </button>
                <button
                  onClick={() => setMessage("Last Price?")}
                  className="prod-supp-msg px-4 py-2 flex justify-center items-center rounded-md"
                >
                  Last Price?
                </button>
              </div>
              <form onSubmit={startChat}>
                <textarea
                  className="prod-supp-input"
                  placeholder="Write your message here"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button className="mt-8 prod-supp-btn w-full" type="submit">
                  Start Chat
                </button>
              </form>
            </div>
            {/* Safety Tips */}
          </div>
          <div className="prod-2nd-container bg-white p-4 rounded-lg mt-8">
            <h2 className="text-lg font-bold text-gray-800">Safety Tips</h2>
            <ul className="list-disc ml-4 text-gray-600 space-y-1">
              <li>
                Avoid making payment without seeing the item, even for delivery.
              </li>
              <li>Meet with the seller at a safe public place.</li>
              <li>
                Inspect the item and ensure it&apos;s exactly what you want.
              </li>
              <li>Only pay if you are satisfied.</li>
            </ul>
          </div>
        </div> 
      </div>
    </div>
  );
}

export default ProductDescription;
