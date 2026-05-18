import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import './Style.css';
import './Accordion.css';
import './Features.css';
import CartButtonPage from './CartButtonPage';
import {useSwipeable } from 'react-swipeable';
import Footer from './Footer';
import Icon from './Icon';
import './recommended.css'


function ProductDetails({ addToCart, cart, increaseQuantity, decreaseQuantity, removeAllFromCart }) {
  const { productId, color } = useParams(); 
  const [products, setProducts] = useState([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  //const [isModalOpen, setIsModalOpen] = useState(false);
  const [notification, setNotification] = useState('');
  const [cartNotification, setCartNotification] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [currentThumbnail, setCurrentThumbnail] = useState('');
  const [expandedSection, setExpandedSection] = useState(null);
  const [Descriptions, setDecriptions] = useState('');
  const [DesignFor, setDesignFor] = useState('');
  const [FabTech, setFabTech] = useState('');
  const [SizeChart, setSizeChart] = useState('');
  const [currentThumbnailIndex, setCurrentThumbnailIndex] = useState(-1);
  const [sizeChartClicked, setSizeChartClicked] = useState(false);
  const [randomProducts, setRandomProducts] = useState([]);
  const product = products.find((p) => p.ID === productId);
  const [customSize, setCustomSize] = useState('');
  const [showCustomSizeInput, setShowCustomSizeInput] = useState(false);
  const [slideDirection, setSlideDirection] = useState(""); // "left" or "right"

  // Set a default color if one exists (e.g., first color of the product)
  useEffect(() => {
    fetch('https://my-product-api.tapis-webdev.workers.dev/?id=1')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data); // Set products data
        console.log(data);
         // Select random products for "You May Also Like
       
      })
   
      .catch((error) => console.error('Error fetching product data:', error));
  }, []);

  /* useEffect(() => {
    if (product) {
      const currentProductSeries = product.Series;
      const otherProducts = products
        .map((p) => {
  
          const variations = Object.keys(p.Images).map((color) => {
            const sizes = Object.keys(p.Colors[color]).filter((size) => size !== 'Label');
            return { color, sizes };
          });
          return { ...p, variations }; 
        });
  
      const shuffled = otherProducts.sort(() => 0.5 - Math.random());
      setRandomProducts(shuffled.slice(0, 4)); 
        console.log(otherProducts);
    }
  }, [products, productId]); */
  useEffect(() => {
    if (!product) return;
  
    // Check for specific ID (SLBT4) and suggest Laya Bikini Bottom
    if (product.ID === 'SLBT4') {
      const layaBikiniBottom = products.filter(
        (p) => p.Name === "Laya Bikini Bottom " && p.ID !== productId
      );
  
      // Shuffle the filtered list and limit to 4 (even though there's only one in this case)
      const shuffledLayaBikiniBottom = [...layaBikiniBottom].sort(() => Math.random() - 0.5);
      setRandomProducts(shuffledLayaBikiniBottom.slice(0, 4)); // Limit to 4 items
      return;
    }
    if (product.ID === 'SLBB4') {
      const layaBikiniBottom = products.filter(
        (p) => p.Name === "Isla Bikini Top" && p.ID !== productId
      );
  
      // Shuffle the filtered list and limit to 4 (even though there's only one in this case)
      const shuffledLayaBikiniBottom = [...layaBikiniBottom].sort(() => Math.random() - 0.5);
      setRandomProducts(shuffledLayaBikiniBottom.slice(0, 4)); // Limit to 4 items
      return;
    }
  
    if (product) {
      const customSuggestions = {
        "Paraiso Onesie": ["Malaya Skirt", "Sinaya Skirt"],
        "Diwata Onesie": ["Malaya Skirt", "Sinaya Skirt"],
        "Isla Bikini Top": ["Malaya Skirt", "Sinaya Skirt", "Laya Bikini Bottom "],
        "Sinta Bikini Top": ["Hiraya Bikini Bottom", "Sinaya Skirt", "Malaya Skirt"],
        "Mutya Bikini Top": ["Ligaya Bikini Bottom", "Sinaya Skirt", "Malaya Skirt"],
        "Tala Bikini Top": ["Ligaya Bikini Bottom", "Sinaya Skirt", "Malaya Skirt"],
        "Laya Bikini Bottom ": ["Isla Bikini Top", "Sinaya Skirt", "Malaya Skirt"],
        "Hiraya Bikini Bottom": ["Sinta Bikini Top", "Sinaya Skirt", "Malaya Skirt"],
        "Ligaya Bikini Bottom": ["Mutya Bikini Top", "Sinaya Skirt", "Malaya Skirt"],
        "Sinaya Skirt": ["Isla Bikini Top", "Mutya Bikini Top", "Laya Bikini Bottom ", "Ligaya Bikini Bottom"],
        "Malaya Skirt": ["Isla Bikini Top", "Mutya Bikini Top", "Laya Bikini Bottom ", "Ligaya Bikini Bottom"],
      };
      const selectedColor = product.Colors ? Object.keys(product.Colors)[0] : null; // Get selected color
      console.log("Selected color:", selectedColor); // Debugging line
  
      // If custom suggestions exist for the product
      if (customSuggestions[product.Name]) {
        // Filter suggestions based on selected color
        const customSuggestionsWithColor = customSuggestions[product.Name].map((suggestedProductName) => {
          return `${suggestedProductName} ${selectedColor}`;
        });
        console.log("Custom Suggestions with Color:", customSuggestionsWithColor); // Debugging line
  
        // Filter products that match both Name and Color
        const matchedProducts = products.filter(
          (p) =>
            p.ID !== productId &&
            customSuggestions[product.Name].includes(p.Name) && // Match by name
            p.Colors[selectedColor] // Ensure the color exists in the product's Colors object
        );
        
        console.log("Matched products:", matchedProducts); // Debugging line
  
        // Remove duplicates and limit to 4 products
        const uniqueProducts = [];
        const seenNames = new Set();
  
        for (const item of matchedProducts) {
          if (!seenNames.has(item.Name)) {
            seenNames.add(item.Name);
            uniqueProducts.push(item);
          }
          if (uniqueProducts.length === 4) break;
        }
  
        setRandomProducts(uniqueProducts);
        return;
      }
  
      // If no custom suggestions, fallback to type-based suggestions
      const suggestedTypes = {
        "Bikini Top": ["Bikini Bottom", "Skirt", "Sarong"],
        "Bikini Bottom": ["Bikini Top", "Skirt", "Sarong"],
        "Skirt": ["Bikini Top", "Bikini Bottom", "Onesie"],
        "Onesie": ["Skirt", "Bikini Top", "Bikini Bottom", "Sarong"],
        "Sarong": ["Onesie", "Skirt", "Bikini Bottom"],
      };
  
      const otherProducts = products.filter(
        (p) =>
          p.ID !== productId &&
          suggestedTypes[product.Type]?.includes(p.Type)
      );
  
      const shuffled = otherProducts.sort(() => 0.5 - Math.random());
  
      const uniqueProducts = [];
      const seenNames = new Set();
  
      for (const item of shuffled) {
        if (!seenNames.has(item.Name)) {
          seenNames.add(item.Name);
          uniqueProducts.push(item);
        }
        if (uniqueProducts.length === 4) break;
      }
  
      setRandomProducts(uniqueProducts);
    }
  }, [products, productId, product]);
  
  useEffect(() => {
    if (product && Object.keys(product.Colors).length > 0) {
      const defaultColor = Object.keys(product.Colors)[0]; // Automatically select the first color
      setSelectedColor(color || defaultColor);
      // Set the default thumbnail based on the selected color
      setCurrentThumbnail(product.Images[color || defaultColor]);
      setCurrentThumbnailIndex(-1)
    }
  }, [product, color]);

  const handlePreviousThumbnail = () => {
   
    if(currentThumbnailIndex < 0)
    {
      setCurrentThumbnailIndex(-1)
    }
    if(currentThumbnailIndex === 0)
      {
        setSlideDirection("slide-out-left"); // Slide out animation
      }

    setTimeout(() => {
      setSlideDirection("slide-in-left"); // Slide in animation
      setCurrentThumbnailIndex((prevIndex) =>
        prevIndex > 0 ? prevIndex - 1 :  - 1
      );
    }, 300); // Matches CSS animation duration
  };

  const handleNextThumbnail = () => {
    setSlideDirection("slide-out-right"); // Slide out animation
    setTimeout(() => {
      setCurrentThumbnailIndex((prevIndex) => {
        const thumbnails = product.Thumbnail[selectedColor];
        // Check if thumbnails exist and have a length
        if (!thumbnails || thumbnails.length === 0) {
          return -1; // Reset or provide a default index when no thumbnails exist
        }
        // Move to the next thumbnail or loop back
        return prevIndex < thumbnails.length - 1 ? prevIndex + 1 : -1;
      });
      setSlideDirection("slide-in-right"); // Slide in animation
    }, 300); //
  };
  const handleSwipeLeft = () => {
    handleNextThumbnail();
  };

  const handleSwipeRight = () => {
    handlePreviousThumbnail();
  };

  const swipeHandlers = useSwipeable({
    onSwipedLeft: handleSwipeLeft,
    onSwipedRight: handleSwipeRight,
    preventDefaultTouchmoveEvent: true,
    trackMouse: true, // Optional: Enables swipe with a mouse
  });

  // Ensure product and selectedColor are available before accessing them
 // const currentImage = selectedColor && product ? product.Images[selectedColor] : null;
  //const availableSizes = selectedColor && product ? product.Colors[selectedColor] || [] : [];
  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };
  useEffect(() => {
    if (product) {
      setDecriptions(product.Description || 'Details will be available soon!');
      setDesignFor(product.DesignFor || 'New arrival—details being prepared for you!');
      setFabTech(product.FabTech || 'More info coming your way shortly!');
      setSizeChart(product.SizeChart ||'Our size chart is in the works—stay tuned!');
    
    }
  }, [product]);
  const handleSizeChartClick = () => {
    setSizeChartClicked(true); // Show the overlay when the image is clicked
  };
  
  const handleCloseModal = () => {
    setSizeChartClicked(false); // Close the modal when clicked
  };

  const sections = [
    { title: 'DESCRIPTION', content: Descriptions },
    {
      title: 'SIZE GUIDE & FIT',
      content: /^https?:\/\//.test(product?.SizeChart) ? (
        <div>
          {product?.Type !== 'Sarong' && (
            <p className='mcare'>
              1. Take exact measurements using soft tape measure.<br></br>
              2. Measure bust, waist and hips using our guide.<br></br>
              3. Please note, coverage is minimal. If you are after more coverage, please size up.
            </p>
          )}
          <img
            src={product.SizeChart}
            alt="Size Chart"
            className="sizechartimage"
            onClick={handleSizeChartClick}
          />
        </div>
      ) : (
        <div>
          {product?.Type !== 'Sarong' && (
            <p className='mcare'>
              1. Take exact measurements using soft tape measure.<br></br>
              2. Measure bust, waist and hips using our guide.<br></br>
              3. Please note, coverage is minimal. If you are after more coverage, please size up.
            </p>
          )}
          <img
            src="https://i.pinimg.com/736x/08/74/cd/0874cde7adb4b2a6d75fb52467171e5c.jpg"
            alt="Size Chart"
            className="sizechartimage"
            onClick={handleSizeChartClick}
          />
        </div>
      ),
    },
    { title: 'MATERIAL CARE', content: <p className='mcare'>{"To make this a long-term relationship, here is the material care:\n\n᯽ Wash it in cold water and avoid using a washing machine.\n\n᯽ Let it dry in the shade to keep its vibrant colors intact and to prevent sun-bleaching.\n\n᯽ Do not use fabric softener or bleach.\n\n᯽ Never leave to soak or rolled up wet.\n\n᯽ Avoid abrasive surfaces, excessive contact with suntan oils and lotions, and over-chlorinated pools.\n\n᯽ Do not dry clean, iron, spin, or tumble dry.\n\nThank you for taking care of your new favorite pieces!"}</p>},
    
  ];

  useEffect(() => {
    if (product && product.Colors) {
      const availableColors = Object.keys(product.Colors);
      if (!availableColors.includes(color)) {
        setSelectedColor(availableColors[0]); // Default to the first color if the URL color is invalid
      } else {
        setSelectedColor(color); // Sync with URL parameter
      }
      setSelectedSize(''); // Reset size when the URL color changes
    }
  }, [color, product]);
  const handleColorChange = (color) => {
    setSelectedColor(color);
    setSelectedSize('');
  };
const handleSizeChange = (size) => {
  setSelectedSize(size);
  setShowCustomSizeInput(false); // Hide input after selecting

};

useEffect(()=>{
  if(showCustomSizeInput)
    {
      setSelectedSize(customSize);
    }
})

  const handleAddToCart = () => {
    if (selectedSize && selectedColor) {
      const selectedProduct = { ...product, selectedSize, selectedColor, quantity};
      addToCart(selectedProduct);
      setCartNotification('Item added to cart!');
      setTimeout(() => setCartNotification(''), 3000);
    //  setIsModalOpen(false); // Close the modal after adding to cart
    } else {
      setNotification('Please select both a size and color.');
      setTimeout(() => setNotification(''), 3000); // Clear the notification after 3 seconds
    }
  };

 // const openModal = () => {
  //  if (product) {
      // Set the default color to the first in the list
    ///  const defaultColor = Object.keys(product.Colors)[0];
   //   setSelectedColor(defaultColor);
   //   setSelectedSize(''); // Reset the size whenever the modal is opened
 //   }
 //   setIsModalOpen(true);
//  };

  //Close the modal if clicked outside of it
  //useEffect(() => {
  //  const handleClickOutside = (event) => {
    //  if (event.target.classList.contains('modal-overlay')) {
      //  setIsModalOpen(false);
      //}
    //};

    // Add event listener to the document
  //  document.addEventListener('click', handleClickOutside);

    // Clean up the event listener when the component unmounts or modal state changes
 //   return () => {
   //   document.removeEventListener('click', handleClickOutside);
    //};
 // }, []);
//thumbnail
useEffect(() => {
  if (selectedColor && product?.Images) {
    setCurrentThumbnail(product.Images[selectedColor]);
  }
}, [selectedColor, product?.Images]);

  const handleThumbnailClick = (thumbnail) => {
    setCurrentThumbnail(thumbnail);
  };
  if (!product) {
    return <p></p>;
  }
  const thumbnails = product.Thumbnail[selectedColor] || [];
  const handleDotClick = (index) => {
    setCurrentThumbnailIndex(index);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2,
    }).format(price).replace('PHP', '₱').trim();
  };

  return (
    <div>
      <div className='whole-page'>
      {/* <nav className='titlenav'>
        <h2 className="titlenavh2">ꕥ Rooted in nature, soulfully designed ꕥ</h2> */}
         <div className="cart-container">
        <CartButtonPage
        cart={cart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        removeAllFromCart={removeAllFromCart}
        products={products}
        />
        </div>
      {/* </nav> */}
           <div className="product-page">
          <div className="image-gallery" {...swipeHandlers}>
  {/* Thumbnail Gallery */}
  <div className="thumbnail-gallery">
    {selectedColor && product.Thumbnail[selectedColor]?.map((thumbnail, index) => (
      <img
        key={index}
        src={thumbnail }
        alt={`${selectedColor}-${index}`}
        className="thumbnail"
        onClick={() => handleThumbnailClick(thumbnail)}
      />
    ))}
  </div>

  {/* Main Image Display */}
  <button className="arrow-button left" onClick={handlePreviousThumbnail}>
        
        </button>

        {/* Main Thumbnail Image */}
        <div className="main-image">
  <img
    src={currentThumbnailIndex === -1 ? currentThumbnail : thumbnails[currentThumbnailIndex]}
    alt={`Thumbnail ${currentThumbnailIndex}`}
    className={slideDirection}
    loading="lazy"
  />
</div>


        <button className="arrow-button right" onClick={handleNextThumbnail}>
         
        </button>

</div>
<div>
   <div className="thumbnail-dots">
   <button
    className={`dot ${currentThumbnailIndex === -1 ? 'active' : ''}`}
    onClick={() => handleDotClick(-1)}
    aria-label="Main Image"
  ></button>
          {thumbnails.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentThumbnailIndex ? 'active' : ''}`}
              onClick={() => handleDotClick(index)}
              aria-label={`Thumbnail ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
           <div className="product-details">
            <div className='nameprice'>
             <h2>{product.Name} - <span>{selectedColor}</span></h2>
               {/* Display Sale Price and Original Price */}
             {product.SalePrice > 0 ? (
    <p>
      <p className="original-price">{formatPrice(product.Price)}</p>
      <p className="sale-price">{formatPrice(product.SalePrice)}</p>
    </p>
  ) : (
    <p className='price'>{formatPrice(product.Price)}</p>
  )}
           

  </div>
  {/* {selectedColor && (<h3 className="selected-thumbnail"> {selectedColor}</h3> )} */}

           {/* Color Options */}
{product && product.Images && (
  <div className="color-options">
    {Object.keys(product.Images).map((color) => (
      <Link to={`/${product.ID}/${color}`} key={color}>
        <button
          className={`color-button ${selectedColor === color ? 'selected' : ''}`}
          onClick={() => handleColorChange(color)}
        >
          <img src={product.Images[color]} alt={color} className="color-image" />
        </button>
      </Link>
    ))}
  </div>
)}
     {/* Size Options */}
{selectedColor && product && product.Colors && product.Colors[selectedColor] && (
  <div className="size-options">
    {Object.keys(product.Colors[selectedColor])
      .filter((size) => size !== "Label" && size !== "3XL" && size !== "2XL" ) // Exclude the "BestSeller" key from sizes
      .map((size) => (
      <button
        key={size}
        className={`size-button ${selectedSize === size ? 'selected' : ''}`}
        onClick={() => handleSizeChange(size)}
        disabled={product.Colors[selectedColor][size] <= 0} // Disable button if out of stock
        title={product.Colors[selectedColor][size] <= 0 ? 'Out of Stock' : ''}
      >
        {size}
      </button>
    ))}
        {/* Custom Size Option */}
        <button 
      className={`size-button ${selectedSize === customSize ? 'selected' : ''}`} 
      onClick={() => setShowCustomSizeInput(true)}
    >
      C
    </button>

    {showCustomSizeInput && (
      <div className="custom-size-container">
  <input
    className="custom-size-input"
    placeholder="Enter custom size"
    value={customSize} // Hide "C: " visually but keep it in the actual value
    onChange={(e) => {
      let value = e.target.value.replace(/^C:\s*/, ""); // Remove "C: " if duplicated
      setCustomSize(value);
    }}
    onBlur={() => handleSizeChange(`C: ${customSize.trim()}`)} // Ensure "C: " is part of the final value
    onKeyDown={(e) => {
      if (e.key === "Backspace" && customSize === "") {
        e.preventDefault(); // Prevent clearing the field completely
      }
    }}
  />
</div>
    )}
  </div>
  
)}

     
             {/* Quantity Selector
             <div className="quantity-container">
               <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
               <span>{quantity}</span>
               <button onClick={() => setQuantity(quantity + 1)}>+</button>
             </div> */}
             {notification && (<div className="sizenotification">{notification}</div>)}
             <button className="add-to-cart-button" onClick={handleAddToCart}>Add to Cart</button>
             <div className="accordion">
      {sections.map((section, index) => (
        <div key={index} className="accordion-section">
          <button
            className="accordion-header"
            onClick={() => toggleSection(index)}
          >
            <span>{section.title}</span>
            <span className="accordion-icon">{expandedSection === index ? '-' : '+'}</span>
          </button>
          {expandedSection === index && (
          <div className="accordion-content">
            {typeof section.content === 'string' ? (
              <p className='mcare'>{section.content}</p>
            ) : (
              section.content
            )}
          </div>
        )}
        </div>
      ))}
        {/* Modal-like overlay for size chart */}
    {sizeChartClicked && (
      <div className="sizechartclicked" onClick={handleCloseModal}>
        <div className='sizechartcontainer'  onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%'}}>
          <h2 style={{ display: 'block', marginLeft: 'auto', marginRight: 'auto'}}> 
           SIZE GUIDE</h2> 
          <p className='close-button' style={{marginLeft:'-50px'}} onClick={handleCloseModal}></p>
        </div>
        <img 
          src={/^https?:\/\//.test(product?.SizeChart) ? product.SizeChart : 'https://i.pinimg.com/736x/08/74/cd/0874cde7adb4b2a6d75fb52467171e5c.jpg'} 
          alt="Size Chart" 
          className="sizechartimage" 
          onClick={e => e.stopPropagation()} // Prevent click from closing modal when image clicked
        />
      </div>
      </div>
    )}
    </div>
           </div>
         </div>
        {cartNotification && (<div className="cart-notification">{cartNotification}</div>)}
    </div>
    {/* {product.Features1 && (
      <div>
      <div className="features">
      <p style={{fontWeight:'Bold'}}>Features</p>
      <hr />
      <div className="feature-image">
  <div className="feature-main-image">
    <div className="image-label-container">
      <img className="feature-main-image" src={product.Features1} alt="Feature 1" />
      <p>{product.Features1label}</p>
    </div>
    <div className="image-label-container">
      <img className="feature-main-image" src={product.Features2} alt="Feature 2" />
      <p>{product.Features2label}</p>
    </div>
    <div className="image-label-container">
      <img className="feature-main-image" src={product.Features3} alt="Feature 3" />
      <p>{product.Features3label}</p>
    </div>
  </div>
</div>
    </div>
    </div>
    )} */}
    {/* {product.technical1 && (
      <div>
      <div className="technical">
      <p style={{fontWeight:'Bold'}}>Technical Highlight</p>
      <hr />
      <div className="technical-image">
  <div className="technical-main-image">
    <img className="technical-main-image" src={product.technical1} alt="technical 1" />
    <img className="technical-main-image" src={product.technical2} alt="technical 2" />
    <img className="technical-main-image" src={product.technical3} alt="technical 3" />
  </div>
</div>
<div className='technical-label'>
  <p>{product.technical1label}</p>
  <p>{product.technical2label}</p>
  <p>{product.technical3label}</p>
</div>
    </div>
    </div>
    )} */}
        {/* "You May Also Like" Section */}
        <div className="recommended-products">
        <hr style={{ border: '0', height: '1px', backgroundColor: '#ccc' }} />
          <h2 style={{display:'block', marginLeft:'auto', marginRight:'auto'}}>You'll also love</h2>
          <div className="recommended-products-grid">
          {randomProducts.map((recommended) => (
              <div
                key={`${recommended.ID}-${color}`}
                className="recommended-product"
            
              >
                <Link style={{ textDecoration: 'none', color:'#1b1b1b' }} onClick={() => window.location.href = `/${recommended.ID}/${color}` }>
                  <img
                    src={recommended.Images[Object.keys(recommended.Images)[0]]}
                    alt={`${recommended.Name} - ${color}`}
                    className="product-image"
                  />
                  <h3>{recommended.Name} - {[Object.keys(recommended.Colors)[0]]}</h3>
                  {recommended.SalePrice > 0 ? (
                    <p>
                      <span className="original-price">{formatPrice(recommended.Price)}</span>
                      <span className="sale-price"> {formatPrice(recommended.Price)}</span>
                    </p>
                  ) : (
                    <p>{formatPrice(recommended.Price)}</p>
                  )}
                </Link>
                {/* <Link to={`/${product.ID}`}>
                  <button className="add-to-cart-button">VIEW PRODUCT</button>
                </Link> */}
               
              </div>
))}
          </div>
        </div>
        <Icon/>
      <Footer/>
    </div>
   )
}

export default ProductDetails;
