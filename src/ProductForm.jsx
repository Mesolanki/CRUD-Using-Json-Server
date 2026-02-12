import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const ProductForm = () => {
    const [product, setProduct] = useState({
        name: '',
        price: '',
        photo: '',
        description: ''
    });
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            axios.get(`http://localhost:5000/products/${id}`)
                .then(res => setProduct(res.data))
                .catch(err => console.error(err));
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (id) {
                await axios.put(`http://localhost:5000/products/${id}`, product);
            } else {
                await axios.post('http://localhost:5000/products', product);
            }
            navigate('/');
        } catch (err) {
            alert("Error saving data. Ensure json-server is running on port 5000.");
        }
    };

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
            <input
                name="name"
                placeholder="Product Name"
                value={product.name}
                onChange={handleChange}
                required
            />
            <input
                name="price"
                type="number"
                placeholder="Price"
                value={product.price}
                onChange={handleChange}
                required
            />
            <input
                name="photo"
                placeholder="Photo URL (e.g. https://picsum.photos/200)"
                value={product.photo}
                onChange={handleChange}
            />
            <textarea
                name="description"
                placeholder="Description"
                rows="4"
                value={product.description}
                onChange={handleChange}
            />
            <button type="submit">{id ? 'Update Product' : 'Save Product'}</button>
            <button type="button" onClick={() => navigate('/')}>Cancel</button>
        </form>
    );
};

export default ProductForm;