function Home() {
  return (
    <div style={{
      textAlign: "center",
      padding: "50px",
      backgroundColor: "#fce4ec",
      minHeight: "100vh"
    }}>
      <h1 style={{ color: "#880e4f" }}>
        Welcome to TrendyCart
      </h1>

      <p>Discover Your Favourite Products!</p>

      <button style={{
        backgroundColor: "#880e4f",
        color: "white",
        padding: "12px 25px",
        border: "none",
        borderRadius: "8px"
      }}>
        Shop Now
      </button>
    </div>
  );
}

export default Home;