import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import CartButtonPage from './CartButtonPage';
import './Style.css';
import Banner from './Banner';
import Footer from './Footer';

function AllProductCards({cart, increaseQuantity, decreaseQuantity,removeAllFromCart}) {
  const [products, setProducts] = useState([]);
  const { productType } = useParams(); // E.g., "Tops" or "Bottoms"

  useEffect(() => {
    fetch('https://my-product-api.stats-webdev.workers.dev/?id=1')
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.error('Error fetching product data:', error));
  }, []);

  // Define a mapping of detailed types to broader categories
  const categoryMapping = {
    Tops: ["short sleeves", "tank tops", "Blouses", "Crop Tops"], // List all types for "Tops"
    Bottoms: ["Jeans", "Pants", "shorts", "Skirts"], // List all types for "Bottoms"
  };

  // Filter products based on the broader category
  const filteredProducts = products.filter((product) =>
    categoryMapping[productType]?.includes(product.Type)
  );

  return (
    <div className="all-products-page">
      <Banner />
      <h2 style={{ marginLeft: '70px', fontWeight: 'normal' }}>
        ALL {productType?.toUpperCase()}
      </h2>
      <hr style={{ width: '90%' }} />

      <div className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.ID} className="product-card">
              <Link to={`/${product.ID}`}>
                <img
                  src={product.PriceCard}
                  alt={product.Name}
                  className="product-image"
                />
              </Link>
              <h3>{product.Name}</h3>
              <Link to={`/${product.ID}`}>
                <button className="add-to-cart-button">VIEW PRODUCT</button>
              </Link>
            </div>
          ))
        ) : (
          <p>No products found for this category.</p>
        )}
            
      </div>
      <CartButtonPage 
        cart={cart} 
        increaseQuantity={increaseQuantity} 
        decreaseQuantity={decreaseQuantity}
        removeAllFromCart={removeAllFromCart}
        products={products} // Pass products here
      />
      <Footer />
    </div>
  );
}

export default AllProductCards;
