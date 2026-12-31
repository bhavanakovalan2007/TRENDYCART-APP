function Checkout() {
  return (
    <div style={{
      padding: "30px",
      textAlign: "center",
      backgroundColor: "#fff5f8",
      minHeight: "100vh"
    }}>

      <h1 style={{ color: "#880e4f" }}>
        Checkout
      </h1>

      <div style={{
        backgroundColor: "white",
        padding: "25px",
        maxWidth: "400px",
        margin: "auto",
        borderRadius: "10px"
      }}>

        <h3>Customer Details</h3>

        <input
          type="text"
          placeholder="Enter Your Name"
          style={{ padding: "12px", margin: "10px", width: "85%" }}
        />

        <input
          type="text"
          placeholder="Enter Your Address"
          style={{ padding: "12px", margin: "10px", width: "85%" }}
        />

        <input
          type="tel"
          placeholder="Phone Number"
          style={{ padding: "12px", margin: "10px", width: "85%" }}
        />

        <h3>Payment Method</h3>

        <select style={{ padding: "12px", width: "90%" }}>
          <option>Select Payment Method</option>
          <option>Cash on Delivery</option>
          <option>UPI</option>
        </select>

        <button style={{
          backgroundColor: "#880e4f",
          color: "white",
          padding: "12px 25px",
          border: "none",
          borderRadius: "6px",
          marginTop: "20px"
        }}>
          Place Order
        </button>

      </div>
    </div>
  );
}

export default Checkout;