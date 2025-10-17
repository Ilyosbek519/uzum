import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  decreaseQty,
  addToCart,
  clearCart,
} from "../redux/cartSlice";
import { FiTrash2 } from "react-icons/fi";
import { FiAlertTriangle } from "react-icons/fi";

export default function Cart() {
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();
  const total = items.reduce(
    (sum, i) => sum + (i.price || 0) * (i.qty || 1),
    0
  );

  if (items.length === 0)
    return (
      <div className="bg-white p-10 rounded-2xl shadow text-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/102/102661.png"
          alt="empty cart"
          className="mx-auto w-28 mb-4 opacity-70"
        />
        <h2 className="text-2xl font-semibold text-gray-800 mb-2 flex items-center justify-center gap-2">
  <FiAlertTriangle className="text-yellow-500 text-3xl" />
  Savatingiz hozircha bo‘sh
</h2>
        <p className="text-gray-500 text-sm">
          Mahsulotlarni qo‘shing va xaridni boshlang.
        </p>
      </div>
    );

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6 border-b pb-2 text-gray-800">
        Savatingizdagi mahsulotlar
      </h2>

      <div className="space-y-5">
        {items.map((it) => (
          <div
            key={it.id}
            className="flex items-center justify-between border-b pb-5 last:border-none"
          >
            {/* Product info */}
            <div className="flex items-center gap-5">
              <img
                src={it.image || it.images?.[0] || "https://via.placeholder.com/100"}
                alt={it.title}
                className="w-20 h-20 object-contain rounded-xl bg-gray-50 p-2"
              />
              <div>
                <div className="font-medium text-gray-800 text-base">
                  {it.title}
                </div>
                <div className="text-gray-500 text-sm">
                  {(it.price || 0).toLocaleString()} so‘m
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <div className="flex items-center border rounded-lg overflow-hidden">
                <button
                  onClick={() => dispatch(decreaseQty(it.id))}
                  className="px-3 py-1 text-lg font-medium text-gray-700 hover:bg-gray-100 transition"
                >
                  −
                </button>
                <span className="px-4 text-gray-800 font-medium">
                  {it.qty}
                </span>
                <button
                  onClick={() => dispatch(addToCart(it))}
                  className="px-3 py-1 text-lg font-medium text-gray-700 hover:bg-gray-100 transition"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => dispatch(removeFromCart(it.id))}
                className="text-gray-400 hover:text-red-500 transition"
                title="O‘chirish"
              >
                <FiTrash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Total section */}
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-between border-t pt-6">
        <div className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-0">
          Jami:{" "}
          <span className="text-uzumYellow">
            {total.toLocaleString()} so‘m
          </span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => dispatch(clearCart())}
            className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition"
          >
            Tozalash
          </button>
          <button className="px-6 py-2 bg-uzumYellow rounded-lg font-semibold text-gray-800 hover:bg-yellow-400 transition">
            Buyurtma berish
          </button>
        </div>
      </div>
    </div>
  );
}
