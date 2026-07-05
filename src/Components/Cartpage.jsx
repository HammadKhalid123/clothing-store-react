import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { IoIosAdd } from "react-icons/io";
import { FiMinus } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { increaseQuantity, decreaseQuantity, removeProduct } from "../lib/Features/Cartslice";
import { Link } from "react-router-dom";
function CartPage() {
  const dispatch = useDispatch();
  const cartproducts = useSelector((state) => state.cartSlice.cartlist);
  
  // 🛒 Subtotal Calculation
  const subTotal = cartproducts.reduce((acc, product) => acc + product.price * product.quantity, 0);
  
  // 📌 Hardcoded values
  const estimatedTax = 50;
  const shippingCost = 29;

  // ✅ Final Total
  const totalAmount = subTotal + estimatedTax + shippingCost;

  return (
    <div>
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-4">🛒 Your Cart</h2>

        {cartproducts.length === 0 ? (
          <p className="text-gray-600">Cart is empty</p>
        ) : (
          <ul className="space-y-4">
            {cartproducts.map((product, index) => (
              <li key={index} className="border p-4 rounded-md shadow-md flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{product.title}</h3>
                  <p className="text-gray-600">
                    <b>Price</b>: ${product.price * product.quantity}
                  </p>
                  <p className="text-gray-500">{product.description}</p>
                  <div className="flex items-center mt-2 space-x-2">
                    <button onClick={() => dispatch(decreaseQuantity(product.id))} className="p-2 border rounded-md">
                      <FiMinus />
                    </button>
                    <span className="px-4">{product.quantity}</span>
                    <button onClick={() => dispatch(increaseQuantity(product.id))} className="p-2 border rounded-md">
                      <IoIosAdd />
                    </button>
                  </div>
                </div>
                <button onClick={() => dispatch(removeProduct(product.id))} className="p-2 text-red-500">
                  <RxCross2 />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 🧾 Order Summary Section - Sirf jab cart me product ho tab dikhaye */}
      {cartproducts.length > 0 && (
        <div className="md:py-[56px] md:px-[64px] py-[56px] px-[16px] my-[40px] mx-[16px] md:my-0 md:mx-0 flex flex-col gap-[40px] rounded-xl border-2 border-[#EBEBEB]">
          <p className="font-bold text-xl">Order Summary</p>
          <div className="flex flex-col md:gap-[24px]">
            <div className="flex flex-col gap-[16px]">
              <div className="flex justify-between font-semibold">
                <p>Sub Total</p>
                <p>${subTotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between">
                <p>Estimated Tax</p>
                <p className="font-semibold">${estimatedTax}</p>
              </div>
              <div className="flex justify-between">
                <p>Estimated Shipping & Handling</p>
                <p className="font-semibold">${shippingCost}</p>
              </div>
              <div className="flex justify-between font-semibold">
                <p>Total</p>
                <p>${totalAmount.toFixed(2)}</p>
              </div>
            </div>
          </div>
          <div className="self-center">
            <Link to="/Payment">
            <button className="bg-[#000000] text-white py-[8px] px-[16px] rounded-md">
              Check Out
            </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
