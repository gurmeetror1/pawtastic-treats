function CartItem({ item, index, removeFromCart }) {
  return (
    <div className="cart-item">
      <h3>{item.name}</h3>
      <p>${item.price}</p>
      <button onClick={() => removeFromCart(index)}>Remove</button>
    </div>
  );
}

export default CartItem;