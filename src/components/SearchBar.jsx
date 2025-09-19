
const SearchBar = () => {
  return (
    <div className="flex items-center gap-2 p-4 bg-white shadow-md rounded-lg">
      <input
        type="text"
        placeholder="Search for a product"
        className="flex-grow p-2 border rounded-lg"
      />
      <button className="bg-blue-500 text-white p-2 rounded-lg">Search</button>
    </div>
  );
};

export default SearchBar;
