import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { toggleLike } from "../redux/likeSlice";
import { FiShoppingBag, FiHeart } from "react-icons/fi";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const liked = useSelector((s) => s.likes.likedItems.includes(product.id));

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col justify-between relative">
      {/* Like icon (hoverda ko‘rinadigan joyda) */}
      <button
        onClick={() => dispatch(toggleLike(product.id))}
        className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow hover:bg-white transition"
      >
        <FiHeart
          className={`text-[20px] ${
            liked ? "text-red-500 fill-red-500" : "text-gray-700"
          }`}
        />
      </button>

      {/* Image */}
      <div className="flex justify-center items-center mb-3 h-48">
        <img
          src={
            product.image ||
            product.images?.[0] ||
            "https://via.placeholder.com/200"
          }
          alt={product.title}
          className="w-40 h-40 object-contain transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Title */}
      <h3 className="text-gray-800 text-sm font-medium mb-2 line-clamp-2 min-h-[40px]">
        {product.title}
      </h3>

      {/* Price + Add to cart */}
      <div className="flex items-center justify-between">
        <div>
          {product.oldPrice && (
            <div className="text-[13px] text-gray-400 line-through">
              {product.oldPrice.toLocaleString()} so‘m
            </div>
          )}
          <div className="text-[16px] font-semibold text-gray-900">
            {product.price.toLocaleString()} so‘m
          </div>
        </div>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="p-3 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full shadow hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300"
        >
          <FiShoppingBag className="text-[20px] text-white" />
        </button>
      </div>
    </div>
  );
}
