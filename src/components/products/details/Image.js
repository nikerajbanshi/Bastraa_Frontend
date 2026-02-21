"use client";

import Image from "next/image";
import { useState } from "react";
import { FaImage } from "react-icons/fa";

const ProductImage = ({ images }) => {
  const [image, setImage] = useState(images[0]);

  return (
    <div>
      {/* Main Image */}
      <div className="w-full max-w-3xl mx-auto h-96 sm:h-112 md:h-128 relative rounded-lg overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt="Product"
            fill
            className="object-contain"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 60vw"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-gray-50 dark:bg-gray-700 rounded-lg">
            <FaImage className="text-9xl text-gray-500" />
          </div>
        )}
      </div>

      {/* Thumbnail Images */}
      <div className="flex items-center justify-center gap-3 mt-5 overflow-x-auto">
        {images.map((item, index) => (
          <div
            key={index}
            className={`relative w-20 h-20 border-2 p-1 rounded-lg cursor-pointer ${
              item === image ? "border-primary" : "border-gray-300"
            }`}
            onClick={() => setImage(item)}
          >
            <Image
              src={item}
              alt={`Thumbnail ${index + 1}`}
              fill
              className="object-contain rounded-lg"
              sizes="80px"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductImage;
