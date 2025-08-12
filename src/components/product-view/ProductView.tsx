import React, { useState, type FC } from "react";
import type { IProduct } from "../../types";
import { useDispatch } from "react-redux";
import { toggleWishes } from "../../lib/features/wishlistSlice";
import { addItem } from "../../lib/features/cartSlice";
import { FaHeart } from "react-icons/fa";

interface Props {
  data: IProduct[] | null;
  title: string
}

const ProductView: FC<Props> = ({ data, title }) => {
    const dispatch = useDispatch()
  return (
    <div style={{ marginTop: 30 }}>
      <h1 className="text-2xl font-bold mb-6">{title}</h1>

      <div className="flex flex-wrap gap-6">
        {data?.map((product: IProduct) => {
          const [liked, setLiked] = useState(false);
          const [saved, setSaved] = useState(false);

          return (
            <div
              key={product.id}
              className="relative w-72 bg-white rounded-lg shadow hover:shadow-lg transition p-5 flex flex-col"
            >
              {/* Like icon */}
              <button
                onClick={() => {
                  setLiked(!liked);
                  dispatch(toggleWishes(product));
                }}
                className="absolute top-3 right-3 p-2 bg-white rounded-full shadow"
              >
                <FaHeart
                  className={`text-lg transition ${
                    liked ? "text-red-500" : "text-gray-500 hover:text-red-500"
                  }`}
                />
              </button>

              {/* Product image */}
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-cover rounded-md"
              />

              {/* Product title */}
              <h3 className="mt-3 text-lg font-semibold text-gray-800">
                {product.title}
              </h3>

              {/* Cart button */}
              <button
                onClick={() => {
                  setSaved(true);
                  dispatch(addItem(product));
                }}
                disabled={saved}
                className={`mt-auto w-full py-2 rounded-md transition ${
                  saved
                    ? "bg-green-500 text-white cursor-default"
                    : "bg-purple-600 text-white hover:bg-purple-700"
                }`}
              >
                {saved ? "Saved" : "Save"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(ProductView);
