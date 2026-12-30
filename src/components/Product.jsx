import AddToCart from "./AddToCart.jsx";
import Price from "./Price.jsx";

function Product({ product, onViewProduct, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      <Price price={product.price} />

      <button onClick={() => onViewProduct(product)}>
        View Product
      </button>

      <AddToCart
        product={product}
        onAddToCart={onAddToCart}
      />
    </div>
  );
}

export default Product;