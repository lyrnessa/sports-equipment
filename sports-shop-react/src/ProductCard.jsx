import { useState } from "react";

function ProductCard({ product, onAdd }) {
    const [added, setAdded] = useState(false);
    return (
        <div className="product-card">
            <div className="picture">{product.picture}</div>
            <h2>{product.name}</h2>
            <p className="category">{product.category}</p>
            <p className="price">€{product.price}</p>
            <button
                onClick={() => {
                    onAdd();
                    setAdded(true);
                }}
            >
                {isOn ? "On" : "Off"}
            </button>
        </div>
    );
}

export default ProductCard;