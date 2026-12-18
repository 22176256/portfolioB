function ProductCard({ title, category, stock, availabilityStatus }) {
  return (
    <div className={`product-card ${category ? 'beauty' : 'fragrance'}`}>

      <h3>{title}</h3>

      <span className="stock">{stock}</span>

      {/* TODO Exercise 2: beauty/fragrance category badge — use a ternary expression
            Beauty:   <span className="badge beauty">Beauty</span>
            Fragrances: <span className="badge fragrances">Fragrances</span>  */}

      {/* TODO Exercise 2: lowstock badge — only show when availabilityStatus === 'Low Stock'
            Use the && short-circuit pattern:
            {availabilityStatus === 'Low Stock' && <span className="badge lowstock">Low Stock</span>} */}

    </div>
  );
}

export default ProductCard;
