function CartPage() {
  return (
    <div style={{
      padding: "30px",
      textAlign: "center",
      backgroundColor: "#fff5f8",
      minHeight: "100vh"
    }}>

      <h1 style={{ color: "#880e4f" }}>
        My Shopping Cart
      </h1>

      <p>Your selected products will appear here.</p>

      <div style={{
        backgroundColor: "white",
        padding: "25px",
        margin: "30px auto",
        maxWidth: "400px",
        borderRadius: "10px"
      }}>
        <h3>Cart Summary</h3>
        <p>Total Items: 0</p>
        <h3>Total: ₹0</h3>

        <button style={{
          backgroundColor: "#880e4f",
          color: "white",
          padding: "12px 25px",
          border: "none",
          borderRadius: "6px"
        }}>
          Proceed to Checkout
        </button>
      </div>

    </div>
  );
}

export default CartPage;