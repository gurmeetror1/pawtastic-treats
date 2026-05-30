import sampleProducts from "../data/sampleProducts";
import ProductCard from "../components/ProductCard";
import "../styles/Products.css";

function Products({ searchTerm }) {
  const filteredProducts = sampleProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="products-page">
      <h1>Our Products</h1>

      {searchTerm && (
        <p className="search-result-text">
          Search results for: <strong>{searchTerm}</strong>
        </p>
      )}

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}

export default Products;