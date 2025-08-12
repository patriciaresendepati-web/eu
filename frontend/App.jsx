import React from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "./CheckoutForm";

const stripePromise = loadStripe("SUA_PUBLIC_KEY_STRIPE_AQUI");

export default function App() {
  return (
    <div className="bg-gradient-to-br from-blue-900 via-purple-900 to-black min-h-screen text-white p-8">
      <h1 className="text-4xl font-bold text-center mb-8">INX Game Store</h1>
      <div className="max-w-lg mx-auto bg-black bg-opacity-40 p-6 rounded-xl shadow-lg">
        <Elements stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      </div>
    </div>
  );
}
