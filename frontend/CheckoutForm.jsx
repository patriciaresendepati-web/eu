import React from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

export default function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: elements.getElement(CardElement),
    });

    if (error) {
      console.error(error);
    } else {
      console.log("Método de pagamento criado:", paymentMethod);
      alert("Pagamento simulado com sucesso!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <CardElement className="p-4 bg-white text-black rounded-md" />
      <button
        type="submit"
        disabled={!stripe}
        className="w-full py-2 bg-blue-600 hover:bg-blue-800 rounded-md font-bold"
      >
        Pagar
      </button>
    </form>
  );
}
