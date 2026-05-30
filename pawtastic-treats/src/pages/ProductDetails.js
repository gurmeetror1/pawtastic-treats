import { useParams } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import sampleProducts from "../data/sampleProducts";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = sampleProducts.find((item) => item.id === id);

  if (!product) {
    return <h2>Product not found.</h2>;
  }

  return (
    <div className="page-container">
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} width="300" />
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p>{product.description}</p>

      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default ProductDetails;