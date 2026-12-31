function Products() {
  return (
    <div style={{
      padding: "30px",
      backgroundColor: "#fff5f8",
      minHeight: "100vh",
      textAlign: "center"
    }}>

      <h1 style={{
        color: "#880e4f",
        fontSize: "32px"
      }}>
        Our Products
      </h1>

      <p style={{ color: "#555" }}>
        Explore Our Latest Collection
      </p>

      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap",
        marginTop: "30px"
      }}>

        <div style={{
          padding: "25px",
          backgroundColor: "white",
          borderRadius: "10px",
          width: "180px"
        }}>
          <h3>Fashion</h3>
          <p>Trendy Fashion Collection</p>
          <button style={{
            backgroundColor: "#880e4f",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "5px"
          }}>
            View Product
          </button>
        </div>

        <div style={{
          padding: "25px",
          backgroundColor: "white",
          borderRadius: "10px",
          width: "180px"
        }}>
          <h3>Electronics</h3>
          <p>Latest Electronic Items</p>
          <button style={{
            backgroundColor: "#880e4f",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "5px"
          }}>
            View Product
          </button>
        </div>

      </div>
    </div>
  );
}

export default Products;