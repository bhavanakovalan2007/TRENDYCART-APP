function AddToCart({ product, onAddToCart }) {
  return (
    <button onClick={() => onAddToCart(product)}>
      Add to Cart
    </button>
  );
}

export default AddToCart;