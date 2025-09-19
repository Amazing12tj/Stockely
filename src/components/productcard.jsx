
const ProductCard = ({ image, title, price, rating }) => {
  return (
    <div className="border rounded-lg shadow-md p-4">
      <img src={image} alt={title} className="w-full h-40 object-cover rounded-lg" />
      <h3 className="text-lg font-semibold mt-2">{title}</h3>
      <p className="text-blue-500 font-bold">${price}</p>
      <div className="flex">
        {"⭐".repeat(rating)}{"☆".repeat(5 - rating)}
      </div>
    </div>
  );
};

export default ProductCard;
