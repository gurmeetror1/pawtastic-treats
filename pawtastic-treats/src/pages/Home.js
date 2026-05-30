import Hero from "../components/Hero";
import sampleProducts from "../data/sampleProducts";
import ProductCard from "../components/ProductCard";
import "../styles/Home.css";

function Home() {
  const featuredProducts = sampleProducts.slice(0, 3);

  return (
    <div className="home-page">
      <Hero />

      <section className="featured-section">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;