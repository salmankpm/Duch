import { useEffect, useState } from "react";
import "./Collection.css";
import Card from "../Card/Card";
import API from "../../services/api";
import { useCart } from "../../context/cartContext";

import side from "../../assets/side.png";

function Collection() {
  const [products, setProducts] = useState([]);
  const { addToCart, openCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);

  const handleBuy = (product) => {
    addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    openCart();
  };

  return (
    <div className="collection">
      <h2>NEW COLLECTION</h2>

      <div className="layout">

        {/* LEFT BIG CARD */}
        <div className="side-card">
          <img src={side} alt="side" />
          <div className="overlay"></div>
        </div>

        {/* RIGHT GRID */}
        <div className="grid">
          {products.map((item) => (
            <Card
              key={item._id}
              image={item.image}
              name={item.name}
              price={`₹${item.price}`}
              category={item.category}
              onBuy={() => handleBuy(item)}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default Collection;