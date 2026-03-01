import { Link } from "react-router-dom";
import { useCart } from "../../Context/CartContext.jsx";
import "./ProductCard.css"

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="category-product-data" key={product.id}>
      <div className="category-product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="category-product-name">{product.name}</div>

      <div className="category-product-price">
        ₹{product.price}
        <span className="oldprice">₹{product.oldprice}</span>
      </div>

      <div className="category-addtocart">
        <button onClick={() => addToCart(product)}>Add to cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
