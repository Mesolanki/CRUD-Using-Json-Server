import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductList from './Productlist';
import ProductForm from './ProductForm';

function App() {
  return (
    <Router>
      <div className="container">
        <h1>Product Manager</h1>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/add" element={<ProductForm />} />
          <Route path="/edit/:id" element={<ProductForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;