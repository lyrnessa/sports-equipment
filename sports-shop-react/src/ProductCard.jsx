function ProductCard({ product, onAdd }) {
    return (
        <div className="product-card">
            <div className="picture">{product.picture}</div>
            <h2>{product.name}</h2>
            <p className="category">{product.category}</p>
            <p className="price">€{product.price}</p>
            <button onClick={onAdd}>Buy now</button>
        </div>
    );
}

export default ProductCard;