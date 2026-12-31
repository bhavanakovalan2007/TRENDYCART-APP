function OrderSuccess() {
  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#fff5f8",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center"
    }}>

      <div style={{
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "15px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
      }}>

        <h1 style={{
          color: "green",
          fontSize: "35px"
        }}>
          ✓ Order Placed Successfully!
        </h1>

        <p style={{ color: "#555" }}>
          Thank you for shopping with TrendyCart.
        </p>

        <p>Your order has been confirmed.</p>

        <button style={{
          backgroundColor: "#880e4f",
          color: "white",
          padding: "12px 25px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}>
          Continue Shopping
        </button>

      </div>
    </div>
  );
}

export default OrderSuccess;