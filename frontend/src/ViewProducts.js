import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import './ViewProducts.css';

function ViewProduct() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        axios.get('http://localhost:8081/viewallproduct')
            .then(response => {
                setProducts(response.data);
            })
            .catch(err => {
                console.error('Error fetching products:', err);
                setError('Failed to load products. Please try again later.');
            });
    }, []);

    return (
        <div className="home-container">
            <Header />

            <div className="d-flex">
                <Sidebar />

                <div className="home-content flex-grow-1">
                    <div className="container mt-5">
                        <h2 className="mb-4 fw-bold">Product List</h2>

                        {error && <div className="alert alert-danger">{error}</div>}

                        {products.length > 0 ? (
                            <div className="row g-4">
                                {products.map(product => (
                                    <div key={product.id} className="col-lg-4 col-md-6">
                                        
                                        <div className="card product-card h-100 shadow-sm">

                                            {/* Image */}
                                            <div className="image-container">
                                                {product.image && (
                                                    <img
                                                        src={`http://localhost:8081/uploads/${product.image}`}
                                                        alt={product.name}
                                                        className="product-image"
                                                    />
                                                )}
                                            </div>

                                            {/* Body */}
                                            <div className="card-body d-flex flex-column">

                                                <h5 className="card-title fw-semibold text-truncate">
                                                    {product.name}
                                                </h5>

                                                <p className="card-text description">
                                                    {product.description}
                                                </p>

                                                <div className="mt-auto">
                                                    <p className="price">₹ {product.price}</p>
                                                </div>

                                            </div>
                                        </div>

                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p>No products available.</p>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}

export default ViewProduct;