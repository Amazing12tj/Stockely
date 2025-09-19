import React, { useState, useRef, useEffect, useContext } from "react";
import Select from "react-select";
import "./sell.css";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FaXmark } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { AppContext } from "./context/Appcontext";
// import { getData } from "./utils/indexedDB";
import { brandData, conditionsData, collections } from "./data";

function Sell() {
  const navigate = useNavigate();
  const { backendUrl, currentUser } = useContext(AppContext);
  const [category, setCategory] = useState(null);
  const [subCategory, setSubCategory] = useState(null);
  const [brand, setBrand] = useState(null);
  const [size, setSize] = useState([]);
  const [gender, setGender] = useState(null);
  const [condition, setCondition] = useState(null);
  const [file, setFile] = useState("");
  const [fileURLs, setFileURLs] = useState([]);
  const [newId, setNewId] = useState(0);
  const [nextStage, setNextStage] = useState(false);
  const [availability, setAvailability] = useState(null);
  const [payMethod, setPayMethod] = useState("perListing");
  const [name, setName] = useState("");
  const [location, setLocation] = useState(null);
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    const fetchLastId = async () => {
      try {
        const response = await axios.post(`${backendUrl}/get/nextid`, {
          apiKey: currentUser.apiKey,
          collection: "products",
        });
        const newId = response.data.id;
        setNewId(newId);
      } catch (error) {
        setNewId(1);
        console.error("Error fetching last ID:", error);
      }
    };

    fetchLastId();
  }, [backendUrl, currentUser]);

  //   useEffect(() => {
  //     const onAuth = async () => {
  //       const auth = await getData("user_auth");
  //       if (!auth) {
  //         navigate("/");
  //       }
  //     };
  //     onAuth();
  //   }, [navigate]);

  const categoryOptions = [...collections].map((col) => ({
    value: col.name,
    label: col.name,
  }));

  const collection = collections.filter((col) => col.name === category?.label);
  const subCategoriesData = [...collection].flatMap((col) =>
    col.children.flatMap((cols) =>
      cols.children.map((colls) => ({
        value: colls.name,
        label: colls.name,
      }))
    )
  );

  const brandOptions = brandData[category?.label]?.map((brand) => ({
    value: brand,
    label: brand,
  }));

  const sizeOptions = [
    { value: "36", label: "36" },
    { value: "37", label: "37" },
    { value: "38", label: "38" },
    { value: "39", label: "39" },
    { value: "40", label: "40" },
    { value: "41", label: "41" },
    { value: "42", label: "42" },
    { value: "43", label: "43" },
    { value: "44", label: "44" },
    { value: "45", label: "45" },
    { value: "46", label: "46" },
    { value: "small", label: "Small" },
    { value: "medium", label: "Medium" },
    { value: "large", label: "Large" },
    { value: "xl", label: "XL" },
    { value: "xxl", label: "XXL" },
    // Add more sizes or specific measurements as needed
  ];

  const statesInNigeria = [
    { value: "Abia", label: "Abia" },
    { value: "Adamawa", label: "Adamawa" },
    { value: "Akwa Ibom", label: "Akwa Ibom" },
    { value: "Anambra", label: "Anambra" },
    { value: "Bauchi", label: "Bauchi" },
    { value: "Bayelsa", label: "Bayelsa" },
    { value: "Benue", label: "Benue" },
    { value: "Borno", label: "Borno" },
    { value: "Cross River", label: "Cross River" },
    { value: "Delta", label: "Delta" },
    { value: "Ebonyi", label: "Ebonyi" },
    { value: "Edo", label: "Edo" },
    { value: "Ekiti", label: "Ekiti" },
    { value: "Enugu", label: "Enugu" },
    { value: "Gombe", label: "Gombe" },
    { value: "Imo", label: "Imo" },
    { value: "Jigawa", label: "Jigawa" },
    { value: "Kaduna", label: "Kaduna" },
    { value: "Kano", label: "Kano" },
    { value: "Katsina", label: "Katsina" },
    { value: "Kebbi", label: "Kebbi" },
    { value: "Kogi", label: "Kogi" },
    { value: "Kwara", label: "Kwara" },
    { value: "Lagos", label: "Lagos" },
    { value: "Nasarawa", label: "Nasarawa" },
    { value: "Niger", label: "Niger" },
    { value: "Ogun", label: "Ogun" },
    { value: "Ondo", label: "Ondo" },
    { value: "Osun", label: "Osun" },
    { value: "Oyo", label: "Oyo" },
    { value: "Plateau", label: "Plateau" },
    { value: "Rivers", label: "Rivers" },
    { value: "Sokoto", label: "Sokoto" },
    { value: "Taraba", label: "Taraba" },
    { value: "Yobe", label: "Yobe" },
    { value: "Zamfara", label: "Zamfara" },
    { value: "Federal Capital Territory", label: "Federal Capital Territory" },
  ];

  const genderOptions = [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "unisex", label: "Unisex" },
  ];

  const conditionOptions = conditionsData[category?.label]?.map(
    (condition) => ({
      value: condition,
      label: condition,
    })
  );

  const availabilityOptions = [
    { value: "available", label: "In Stock" },
    { value: "sold", label: "Out of Stock" },
    { value: "pre_order", label: "Pre-Order" },
  ];

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: "white",
      borderRadius: "8px",
      borderColor: "#333",
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? "#f0f0f0" : "white",
      color: "black",
    }),
  };

  const handleFileChange = async (event) => {
    const selectedFiles = Array.from(event.target.files);

    if (selectedFiles.length < 4) {
      alert("Please select at least 4 photos.");
      return;
    }

    try {
      const formData = new FormData();
      selectedFiles.forEach((file) => {
        formData.append(`file`, file); // Append file to FormData
      });

      formData.append("apiKey", currentUser.apiKey); // Add user ID or any additional data if needed

      // Send the POST request to the backend
      const response = await axios.post(
        `${backendUrl}/sell/upload/product-photos`,
        formData
      );

      if (response.data.success) {
        const fileURLs = response.data.fileURLs.map((file) => file.url);
        const firstPhotoURL = fileURLs[0];
        const otherPhotoURLs = fileURLs.slice(1);
        setFile(firstPhotoURL);
        setFileURLs(otherPhotoURLs);

        alert("Files uploaded successfully!");
      } else {
        alert(response.data.message || "Failed to upload files.");
      }
    } catch (error) {
      console.error("Error uploading files:", error);
      alert("An error occurred while uploading the files.");
    }
  };

  const openFilePicker = () => {
    inputRef.current.click();
  };

  const goBack = () => {
    if (nextStage) {
      setNextStage(false);
    } else {
      navigate(-1);
    }
  };

  const handlePostAd = async () => {
    if (
      !category?.value ||
      !brand?.value ||
      !size.length ||
      !gender?.value ||
      !condition?.value ||
      !name ||
      !price
    ) {
      alert("Please fill all the required fields.");
      return;
    }

    if (fileURLs.length < 4) {
      alert("Please select at least 4 photos.");
      return;
    }

    try {
      const productData = {
        category: category?.label,
        apiKey: currentUser.apiKey,
        brand: brand?.label,
        sellerId: currentUser.username,
        id: newId,
        size: size.map((sizeObj) => sizeObj.label),
        gender: gender?.label,
        condition: condition?.label,
        availability: availability?.value,
        views: 1,
        payMethod,
        name,
        location: location?.label,
        description,
        price,
        images: fileURLs,
        coverImage: file,
        createdAt: new Date(),
      };
      await axios.post(`${backendUrl}/sell/post-ad`, productData);
      alert("Uploaded successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  return (
    <div className="sell-con">
      <div className="sell-nav-con">
        <div className="sellnaviconcon" onClick={goBack}>
          <IoMdArrowRoundBack className="sell-nav-icon" />
        </div>
        <div className="sellnaviconcon" onClick={() => navigate("/")}>
          <FaXmark className="sell-nav-icon" />
        </div>
      </div>
      <div className="sell-details-con">
        {nextStage ? (
          <div className="sell-form">
            <p className="text-xl">Add at least 3 photos</p>
            <div className="flex gap-2 items-center">
              <div className="select-photo" onClick={openFilePicker}>
                <input
                  type="file"
                  ref={inputRef}
                  style={{ display: "none" }}
                  onChange={handleFileChange}
                  accept="image/*"
                  multiple
                />
                <FaPlus className="icon" />
              </div>
              {file !== "" && (
                <img src={file} className="sell-prod-image" alt="image/png" />
              )}
              {fileURLs.length >= 2 && (
                <p className="font-bold text-sm">+{fileURLs.length} More</p>
              )}
            </div>
            <p>
              First picture is the cover photo so select a clean picture to
              attract buyers
            </p>
            <div className="sell-paym">
              <p className="mb-3">
                Select the payment method best suitable for you to post this ad.
              </p>
              <div className="flex gap-4 items-center">
                <button
                  type="button"
                  className={`sell-paym-btn ${
                    payMethod === "perListing" ? "active" : ""
                  }`}
                  onClick={() => setPayMethod("perListing")}
                >
                  Per Listing
                </button>{" "}
                <button
                  className={`sell-paym-btn ${
                    payMethod === "monthly" ? "active" : ""
                  }`}
                  type="button"
                  onClick={() => setPayMethod("monthly")}
                >
                  Monthly
                </button>
                <p>₦ 0</p>
              </div>
            </div>
            <button type="button" className="sell-btn" onClick={handlePostAd}>
              Post ad (₦ 0)
            </button>
            <p className="mt-2 text-center">
              By clicking on the post ad, you accept the{" "}
              <Link to="/terms" className="sell-terms-link">
                Terms of Use
              </Link>
              , confirm that you will abide by the safety Tips, and declare that
              this posting does not include any prohibited items.
            </p>
          </div>
        ) : (
          <form className="sell-form">
            <div>
              <label htmlFor="category" className="font-bold">
                Category
              </label>
              <Select
                value={category}
                onChange={setCategory}
                options={categoryOptions}
                className="sell-select"
                styles={customStyles}
                placeholder="Select a category"
                isClearable
              />
            </div>
            {category ? (
              <React.Fragment>
                <div>
                  <label htmlFor="subcategory" className="font-bold">
                    Subcategory
                  </label>
                  <Select
                    value={subCategory}
                    onChange={setSubCategory}
                    options={subCategoriesData}
                    className="sell-select"
                    styles={customStyles}
                    placeholder="Select a subcategory"
                    isClearable
                  />
                </div>
                <div>
                  <label htmlFor="brands" className="font-bold">
                    Brands
                  </label>
                  <Select
                    value={brand}
                    onChange={setBrand}
                    options={brandOptions}
                    className="sell-select"
                    styles={customStyles}
                    placeholder="Select a brand"
                    isClearable
                  />
                </div>
              </React.Fragment>
            ) : (
              ""
            )}
            <div>
              <label htmlFor="name" className="font-bold">
                Name
              </label>
              <input
                type="text"
                name="text"
                placeholder="Women Shoes"
                className="sell-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="price" className="font-bold">
                Price (₦)
              </label>
              <input
                type="text"
                name="price"
                className="sell-input"
                value={price}
                onChange={(e) => setPrice(parseFloat(e.target.value))}
              />
            </div>
            <div>
              <label htmlFor="location" className="font-bold">
                Location
              </label>
              <Select
                value={location}
                onChange={setLocation}
                options={statesInNigeria}
                className="sell-select"
                styles={customStyles}
                placeholder="Select a location"
                isClearable
              />
            </div>

            <div>
              <label htmlFor="size" className="font-bold">
                Size
              </label>
              <Select
                value={size}
                onChange={setSize}
                options={sizeOptions}
                className="sell-select"
                styles={customStyles}
                placeholder="Select a size"
                isClearable
                isMulti
              />
            </div>
            <div>
              <label htmlFor="gender" className="font-bold">
                Gender
              </label>
              <Select
                value={gender}
                onChange={setGender}
                options={genderOptions}
                className="sell-select"
                styles={customStyles}
                placeholder="Select a gender"
                isClearable
              />
            </div>
            <div>
              <label htmlFor="condition" className="font-bold">
                Condition
              </label>
              <Select
                value={condition}
                onChange={setCondition}
                options={conditionOptions}
                className="sell-select"
                styles={customStyles}
                placeholder="Select a condition"
                isClearable
              />
            </div>
            <div>
              <label htmlFor="description" className="font-bold">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="sell-textarea"
              ></textarea>
            </div>
            <div>
              <label htmlFor="availability" className="font-bold">
                Availability
              </label>
              <Select
                value={availability}
                onChange={setAvailability}
                options={availabilityOptions}
                className="sell-select"
                styles={customStyles}
                placeholder="Select an option"
                isClearable
              />
            </div>
            <button
              type="button"
              className="sell-btn"
              onClick={() => setNextStage(true)}
            >
              Next
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Sell;
