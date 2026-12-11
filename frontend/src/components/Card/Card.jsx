import "./Card.css";

function Card({ image, name, price, category, onBuy }) {
  return (
    <div className="card">
      <div className="card-img-wrap">
        <img src={image} alt={name || "Product"} />
      </div>

      <div className="card-body">
        <span className="card-category">{category || "General"}</span>
        <h3 className="card-title" title={name}>{name}</h3>

        <div className="card-footer">
          <p className="card-price">{price}</p>
          <button type="button" className="buy-btn" onClick={onBuy}>
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;