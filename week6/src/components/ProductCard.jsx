function ProductCard({ title, category, stock, availabilityStatus }) {
  return (
    <div className={`product-card ${category ? 'beauty' : 'fragrance'}`}>

      <h3>{title}</h3>

      <span className="stock">{stock}</span>

     {category === 'beauty'
  ? <span className="badge beauty">Beauty</span>
  : <span className="badge fragrances">Fragrances</span>
}

    {availabilityStatus === 'Low Stock' && (
  <span className="badge lowstock">Low Stock</span>
)}
    </div>
  );
}

export default ProductCard;
