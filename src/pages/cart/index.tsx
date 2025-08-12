import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../lib";
import type { ICartProduct } from "../../types";
import {
  decrementAmount,
  inrementAmount,
  removeItem,
} from "../../lib/features/cartSlice";
import BreadCrumbs from "../../components/bread-crumbs/BreadCrumbs";
import { FaTrash } from "react-icons/fa";

const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart.value);
  const dispatch = useDispatch();
  const total = cart.reduce((sum, item) => sum + item.price * item.amount, 0);
  return (
    <div className="pl-21">
      <BreadCrumbs />
     <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
      
      {/* Chap taraf - Mahsulotlar */}
      <div className="md:col-span-2 max-h-[80vh] overflow-y-auto pr-2 space-y-5">
        {cart?.map((item: ICartProduct) => (
          <div
            key={item.id}
            className="flex items-center gap-5 bg-white shadow-md hover:shadow-lg transition-all duration-200 border border-gray-100 rounded-2xl p-4"
          >
            {/* Rasm */}
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-20 h-20 object-cover rounded-xl border"
            />

            {/* Nomi va narx */}
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-lg">{item.title}</h3>
              <p className="text-gray-500 text-sm mt-1">
                {item.price} x {item.amount} ={" "}
                <span className="font-bold text-purple-600">
                  {(item.price * item.amount).toFixed(2)} UZS
                </span>
              </p>
              <p className="text-xs text-gray-400">Sklad: {item.stock}</p>
            </div>

            {/* Miqdor tugmalari */}
            <div className="flex items-center gap-2">
              <button
                disabled={item.amount <= 1}
                onClick={() => dispatch(decrementAmount(item))}
                className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
              >
                -
              </button>
              <span className="font-semibold">{item.amount}</span>
              <button
                disabled={item.stock <= item.amount}
                onClick={() => dispatch(inrementAmount(item))}
                className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
              >
                +
              </button>
            </div>

            {/* Delete tugmasi */}
            <button
              onClick={() => dispatch(removeItem(item))}
              className="ml-4 text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 transition"
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>

      {/* O‘ng taraf - Total */}
      <div className="md:col-span-1">
        <div className="sticky top-6 bg-gradient-to-br from-purple-600 to-purple-800 text-white shadow-xl rounded-2xl p-6">
          <h2 className="text-xl font-semibold mb-4 border-b border-purple-400 pb-2">
            🛒 Sizning buyurtmangiz
          </h2>
          <h1 className="text-3xl font-bold mb-6">
            {total.toFixed(2)} <span className="text-lg">UZS</span>
          </h1>
          <button className="w-full bg-white text-purple-700 font-semibold py-3 rounded-xl shadow hover:bg-gray-100 transition">
            Buyurtma berish
          </button>

          {/* Qo‘shimcha info */}
          <div className="mt-6 text-sm text-purple-100 space-y-1">
            <p>🚚 Yetkazib berish: <span className="font-semibold">Bepul</span></p>
            <p>💳 To‘lov: <span className="font-semibold">Karta / Naqd</span></p>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Cart;
