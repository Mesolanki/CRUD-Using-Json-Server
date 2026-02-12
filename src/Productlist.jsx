import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Productlist = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/products');
      setProducts(res.data);
      localStorage.setItem('products_cache', JSON.stringify(res.data));
    } catch (err) {
      const saved = localStorage.getItem('products_cache');
      if (saved) setProducts(JSON.parse(saved));
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/products/${id}`);
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
      localStorage.setItem('products_cache', JSON.stringify(updated));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <Link to="/add" style={{ display: 'block', marginBottom: '20px' }}>+ Add Product</Link>
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>
                <img src={p.photo} alt={p.name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
              </td>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>{p.description}</td>
              <td>
                <Link to={`/edit/${p.id}`}>Edit</Link>
                <button onClick={() => deleteProduct(p.id)} style={{ marginLeft: '10px' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Productlist;