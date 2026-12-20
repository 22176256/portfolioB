// Exercise 4: ProductStats
function ProductStats({ products }) {
  const totalProducts = products.length;
const beautyCount = products.filter(
    product => product.category === 'beauty'
  ).length;

  const lowStockCount = products.filter(
    product => product.availabilityStatus === 'Low Stock'
  ).length;
  return (
    <div className="product-stats">
      <div className="stat">
  <span className="stat-value">{totalProducts}</span>
  <span className="stat-label">Total Products</span>
  </div>
   <div className="stat">
  <span className="stat-value">{beautyCount}</span>
  <span className="stat-label">Beauty Products</span>
  </div>
  <div className="stat">
  <span className="stat-value">{lowStockCount}</span>
  <span className="stat-label">Low Stock Products</span>

  </div>
  </div>
  );
}

export default ProductStats;
