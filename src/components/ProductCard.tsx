/** @format */

interface ProductCardProps {
  img: string;
  title: string;
  rating: number;
  price: number;
  discount?: number;
}

const ProductCard = ({
  img,
  title,
  rating,
  price,
  discount,
}: ProductCardProps) => {
  const originalPrice = discount
    ? Math.round(price / (1 - discount / 100))
    : null;

  return (
    <div className="flex flex-col group cursor-pointer">
      <div className="bg-[#F0F0F0] rounded-[20px] aspect-square flex items-center justify-center overflow-hidden mb-4">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      <h3 className="font-bold text-lg text-black truncate mb-1 uppercase">
        {title}
      </h3>

      <div className="flex items-center mb-1">
        <div className="flex text-[#FFC633]">
          {"★".repeat(Math.floor(rating))}
          {rating % 1 !== 0 && "½"}
        </div>
        <span className="text-gray-500 text-sm ml-2">{rating}/5</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="font-bold text-2xl text-black">${price}</span>

        {discount && originalPrice && (
          <>
            <span className="text-gray-400 font-bold text-2xl line-through">
              ${originalPrice}
            </span>
            <span className="bg-[#FF3333]/10 text-[#FF3333] text-xs font-medium px-2 py-1 rounded-full">
              -{discount}%
            </span>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
