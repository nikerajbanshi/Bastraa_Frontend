import { FaImage } from "react-icons/fa";
import { PRODUCTS_ROUTE } from "@/constants/routes";
import Image from "next/image";
import Link from "next/link";
import AddToCart from "./AddToCart";

const ProductCard = ({ _id, name, price, brand, category, imageUrls }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:-translate-y-1 transition duration-300">
      
      {/* Product Image */}
      <Link href={`${PRODUCTS_ROUTE}/${_id}`} className="relative w-full">
        {imageUrls.length > 0 ? (
          <div className="relative w-full aspect-4/3"> {/* Maintains 4:3 ratio */}
            <Image
              src={imageUrls[0] ?? ""}
              alt={name}
              fill
              className="object-cover rounded-t-xl"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>
        ) : (
          <div className="w-full aspect-4/3 bg-gray-100 flex items-center justify-center rounded-t-xl">
            <FaImage className="text-gray-300 text-7xl" />
          </div>
        )}

        {/* Brand Badge */}
        <span className="absolute top-3 right-3 bg-teal-700 text-white text-xs font-medium px-2 py-1 rounded-xl">
          {brand}
        </span>
      </Link>

      {/* Product Details */}
      <div className="p-4">
        <h4 className="mb-1">
          <Link
            href={`${PRODUCTS_ROUTE}/${_id}`}
            className="font-semibold text-lg text-gray-800 dark:text-gray-100 mb-1 hover:text-primary"
          >
            {name}
          </Link>
        </h4>

        <span className="bg-primary/10 text-primary text-xs font-medium px-1.5 py-0.5 rounded">
          {category}
        </span>

        <div className="mt-2 flex justify-between items-center">
          <div>
            <span className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              Rs. {price}
            </span>
            <span className="text-sm text-gray-500 line-through ml-1">
              Rs. {(price * 1.05).toFixed(2)}
            </span>
          </div>

          <AddToCart product={{ id: _id, name, price, imageUrls }} />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
