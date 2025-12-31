import React from 'react'
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js"

const PayPalButton = ({ amount, onSuccess }) => {

  const fakePay = () => {
    onSuccess({
      id: "FAKE_ORDER_ID",
      status: "COMPLETED",
      amount
    })
  }

  return (
    <PayPalScriptProvider options={{ "client-id": "" }}>
      
      <PayPalButtons
        style={{ layout: "vertical" }}
        createOrder={(data, actions) => {
          return actions.order.create({
            purchase_units: [{ amount: { value: amount } }]
          })
        }}
        onApprove={(data, actions) => {
          return actions.order.capture().then(onSuccess)
        }}
      />

      {/* Demo PayPal-style button */}
      <button
        onClick={fakePay}
        style={{
          marginTop: "10px",
          width: "100%",
          height: "44px",
          backgroundColor: "#0070BA",
          color: "#FFFFFF",
          border: "none",
          borderRadius: "999px",
          fontSize: "14px",
          fontWeight: "600",
          cursor: "pointer"
        }}
      >
        Pay with PayPal
      </button>

    </PayPalScriptProvider>
  )
}

export default PayPalButton
