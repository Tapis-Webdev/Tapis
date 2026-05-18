import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Banner from './Banner';
import Footer from './Footer';
import CartButtonPage from './CartButtonPage';

function ProductType({ products, cart, increaseQuantity, decreaseQuantity, removeAllFromCart }) {  
  const { productType } = useParams();

  // Filter products by series (case-insensitive)
  const filteredProducts = products.filter(
    (product) => product.Type?.toLowerCase() === (productType?.toLowerCase() || "")
  );

  const [hoveredImage, setHoveredImage] = useState({});

  const handleMouseEnter = (productId, color) => {
    const product = products.find((p) => p.ID === productId);
    if (product && product.Thumbnail && product.Thumbnail[color]) {
      setHoveredImage((prev) => ({
        ...prev,
        [`${productId}-${color}`]: product.Thumbnail[color][0],
      }));
    }
  };

  const handleMouseLeave = (productId, color) => {
    setHoveredImage((prev) => {
      const newHovered = { ...prev };
      delete newHovered[`${productId}-${color}`];
      return newHovered;
    });
  };

  if (filteredProducts.length === 0) {
    return <div>No products found for this type.</div>;
  }

  return (
    <div className="series-page">
      <Banner />
      <h2 style={{ marginLeft: '70px', fontWeight: 'normal' }}>{productType}</h2>
      <hr style={{ width: '90%' }} />
      <div className="product-list">
        {filteredProducts.map((product) =>
          Object.keys(product.Colors).map((color) => (
            <div
              key={`${product.ID}-${color}`}
              className="product-card"
              onMouseEnter={() => handleMouseEnter(product.ID, color)}
              onMouseLeave={() => handleMouseLeave(product.ID, color)}
            >
              <Link to={`/${product.ID}/${color}`} style={{ textDecoration: 'none' }}>
                <img
                  src={
                    hoveredImage[`${product.ID}-${color}`]
                      ? hoveredImage[`${product.ID}-${color}`]
                      : product.Images[color]
                  }
                  alt={`${product.Name} - ${color}`}
                  className="product-image"
                />
                <h3>{product.Name} - {color}</h3>
                {product.SalePrice > 0 ? (
                  <p>
                    <span className="original-price">₱{product.Price}</span>
                    <span className="sale-price"> ₱{product.SalePrice}</span>
                  </p>
                ) : (
                  <p>₱{product.Price}</p>
                )}
              </Link>
              {/* <Link to={`/${product.ID}`}>
                <button className="add-to-cart-button">VIEW PRODUCT</button>
              </Link> */}
            </div>
          ))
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

export default ProductType;
