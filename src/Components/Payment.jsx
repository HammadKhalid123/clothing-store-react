import React from 'react'
import { useState } from 'react';
import { clearCart } from '../lib/Features/Cartslice';
import { useDispatch } from "react-redux";

function Payment() {
   const dispatch=useDispatch();
  const [selectedMethod, setSelectedMethod] = useState("credit-card");

  const handlePayment = () => {
    alert(`Payment Successful via ${selectedMethod}!`);
    dispatch(clearCart())
  };
  return (
    <>
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-4">💳 Select Payment Method</h2>

      <div className="space-y-4">
        <label className="flex items-center space-x-3 border p-4 rounded-lg cursor-pointer">
          <input
            type="radio"
            name="payment-method"
            value="credit-card"
            checked={selectedMethod === "credit-card"}
            onChange={() => setSelectedMethod("credit-card")}
          />
          <span className="font-semibold">Credit/Debit Card</span>
        </label>

        <label className="flex items-center space-x-3 border p-4 rounded-lg cursor-pointer">
          <input
            type="radio"
            name="payment-method"
            value="paypal"
            checked={selectedMethod === "paypal"}
            onChange={() => setSelectedMethod("paypal")}
          />
          <span className="font-semibold">PayPal</span>
        </label>

        <label className="flex items-center space-x-3 border p-4 rounded-lg cursor-pointer">
          <input
            type="radio"
            name="payment-method"
            value="cash-on-delivery"
            checked={selectedMethod === "cash-on-delivery"}
            onChange={() => setSelectedMethod("cash-on-delivery")}
          />
          <span className="font-semibold">Cash on Delivery</span>
        </label>
      </div>

      <button
        onClick={handlePayment}
        className="mt-6 w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-900 transition"
      >
        Confirm Payment
      </button>
    </div>
    </>
  )
}

export default Payment