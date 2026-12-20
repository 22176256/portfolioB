import ProductStats from './components/ProductStats.jsx';
import ProductList from'./components/ProductList.jsx';
import Header from './components/Header.jsx'
import './App.css'; // Import the stylesheet
import ProductCard from './components/ProductCard.jsx';
// TODO Task 1: import ProductCard here
// TODO Task 3: import ProductList here
// TODO Task 4: import ProductStats here

// Sample data taken from product API https://dummyjson.com/products— used in Tasks 1–5
const PRODUCTS = [
  { id: 1, title: 'Essence Mascara Lash Princess',  category: 'beauty', stock: 5, availabilityStatus: 'In Stock'},
  { id: 2, title: 'Eyeshadow Palette with Mirror',  category: 'beauty', stock: 34, availabilityStatus: 'In Stock'},
  { id: 3, title: 'Powder Canister', category: 'beauty', stock: 89, availabilityStatus: 'In Stock'},
  { id: 4, title: 'Red Lipstick', category: 'beauty', stock: 91, availabilityStatus: 'In Stock'},
  { id: 5, title: 'Calvin Klein CK One', category: 'fragrances', stock: 29, availabilityStatus: 'Low Stock'},
  { id: 6, title: 'Chanel Coco Noir Eau De', category: 'fragrances', stock: 58, availabilityStatus: 'Low Stock'},
];

function App() {
  const beautyProducts = PRODUCTS.filter(
    product => product.category ==='beauty'
  );
const sortedProducts = PRODUCTS.slice().sort(
  (a, b) => a.title.localeCompare(b.title)
);
  return (
    <div className="app">
      <Header title="Product Directory" />
      <ProductStats products={PRODUCTS} />
     <ProductList products={
      PRODUCTS
     }
     />
     <h2>Beauty Products</h2>
     <ProductList products={beautyProducts}/>
     <h2>Products A–Z</h2>
     <ProductList products={sortedProducts} />

      

        {/*Task 1: render a single <ProductCard /> with hardcoded props to test it.

        Task 3: replace the single card with <ProductList products={PRODUCTS} />

        Task 4: render <ProductStats products={PRODUCTS} /> above the list.

        Task 5: add an <h2>Beauty Products</h2> heading and
                    <ProductList products={beautyProducts} /> below the main list.
      */}
    </div>
  );
}

export default App;
