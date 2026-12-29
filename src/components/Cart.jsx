function Cart({ cart, changeQuantity, total, checkout }) {
  return (
    <section className="cart-section" id="cart">
      <h2>Shopping Cart 🛒</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <span>
              {item.name} - ₹{item.price}
            </span>

            <div>
              <button onClick={() => changeQuantity(item.id, -1)}>
                -
              </button>

              <span>{item.quantity}</span>

              <button onClick={() => changeQuantity(item.id, 1)}>
                +
              </button>
            </div>
          </div>
        ))
      )}

      <h3>Total: ₹{total}</h3>

      <button
        className="checkout-btn"
        onClick={checkout}
      >
        Checkout
      </button>
    </section>
  );
}

export default Cart;