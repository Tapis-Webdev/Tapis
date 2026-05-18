
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import CartButtonPage from './CartButtonPage';
import Banner from './Banner';
import Product from './Product';
import Footer from './Footer';
import './Filter.css';
import './loadingscreen.css';
import Icon from './Icon';

function ProductsList({ cart, increaseQuantity, decreaseQuantity,removeAllFromCart }) {
  
  const [cartNotification] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hoveredImage, setHoveredImage] = useState({});
  const [showFilter, setShowFilter] = useState(false);
  const [chosenColor, setChosenColor] = useState('');
  const [hover, setHover] = useState(false);
  const [selectedSize, setSelectedSize] = useState(null);
  const [colorName, setColorName] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [removePagination, setRemovePagination]=useState(false);
  const [selectedType, setSelectedType] = useState('');
  const [showproducts, setShowproducts] = useState(true);
  const colorsPerPage = 12;
  const [filters, setFilters] = useState({
    Color: '',
    type: '',
    gender: '',
    series: '',
    FabTech: '',
  });
  const colorMapping = {
    '#1e1e1e': ['GRAPHITE', 'OBSIDIAN', 'BLACKOUT', 'BLACK GOLD'],
    '#5b5b5d': ['LIGHT SLATE', 'SHALE', 'COAL', 'SLATE GRAY', 'CHARCOAL BLUE','SMOKE', 'DEEP TAUPE'],
    '#f2f2f2': ['GHOST', 'DICE'],
    '#ece7db': ['BEIGE', 'IVORY'],
    '#562313':['DARK EARTH', 'TRENCH', 'COPPER'],
    '#b92025':['PORTLAND RED', 'MAUL', 'BURGUNDY', 'MAROON', 'BRICK', 'FADED WINE','TAMPA', 'TAMPA PINK'],
    '#ff5500':['MOONCAKE', 'PUMPKIN', 'MELO MAX ORANGE', 'FLAME', 'REEF'],
    '#f2df2c':['KOBE23 YELLOW', 'BRUCE LEE YELLOW GOLD', 'BUTTER', 'GLITCH POP', 'WOOD DRAGON'],
    '#28af0c':['LIME', 'DARK MOON'],
    '#0e3a90':['MELO BLUE', 'CALCITE BLUE', 'TAMPA BLUE'],
    '#3e226b':['MIDNIGHT', 'PURPLE', 'PURPLE COAL', 'BUBBLE GUM'],
   //'linear-gradient(to right, #ff4500, #ff8c00, #ffd700)':['MAUL', 'BURGUNDY', 'MAROON','FADED WHITE', 'TAMPA PINK', 'BRICK', 'PUMPKIN', 'FLAME', 'REEF', 'KOBE23', 'BRUCE LEE', 'BUTTER'],
   //'linear-gradient(to right, #00c6ff, #0072ff, #7b2ff7)':['LIME', 'DARK MOON', 'CALCITE BLUE', 'CHARCOAL BLUE', 'TAMPA BLUE', 'MIDNIGHT', 'PURPLE'],
   camouflage:['WHITE BRUSH','MOONLIGHT BRUSH', 'BLACK BRUSH','WOODLAND BRUSH', 'GAITER CAMO', 'RUST BRUSH']
  };
  
  
  const handleFilterChange = (filterCategory, value) => {
    setShowproducts(true);
    const formattedCategory = filterCategory.toLowerCase();
  
    let mappedValue = value;
    if (formattedCategory === 'color') {
      // Map the displayed color to the actual data keys
      const colorKeys = colorMapping[value.toLowerCase()];
      mappedValue = colorKeys || [value];
      setChosenColor((prev) => 
        prev.includes(mappedValue[0]) ? prev.filter((color) => !mappedValue.includes(color)) : [...prev, ...mappedValue]
      );
      setFilters((prevFilters) => ({
        ...prevFilters,
        color: prevFilters.color === mappedValue ? '' : mappedValue, // Toggle filter
      }));
    }
    if( JSON.stringify(mappedValue) === JSON.stringify(selectedColor)) {
      setChosenColor(''); // Clear all color selections
    }
  
    setFilters((prevFilters) => ({
      ...prevFilters,
      [formattedCategory]: prevFilters[formattedCategory] === mappedValue ? '' : mappedValue, // Toggle filter
    }));
  };
  const selectedColor = chosenColor;

  const filteredProducts = products.filter((product) => {
    // Filter by color
   
    // Filter by other attributes
    return (
      (!filters.type || product.Type === filters.type) &&
      (!filters.gender || product.Gender === filters.gender) &&
      (!filters.series || product.Series === filters.series) &&
      (!filters.fitment || product.Fitment === filters.fitment) &&
      (!filters.fabtech || product.FabTech === filters.fabtech) &&
      (!filters.designfor || product.DesignFor === filters.designfor)
    );
  }).map((product) => {
    if (selectedColor) {
      // Return only selected color data if a specific color is selected
      const selectedKeys = Array.isArray(selectedColor) ? selectedColor : [selectedColor];
      const filteredColors = Object.fromEntries(
        Object.entries(product.Colors).filter(([key]) =>
          selectedKeys.includes(key)
        )
      );
      return {
        ...product,
        Colors: filteredColors,
      };
    }
    return product;
  }).map((product) => {
    if (selectedSize) {
      const validColors = Object.entries(product.Colors).filter(([color, sizes]) => sizes[selectedSize] > 0);
      if (validColors.length === 0) {
        return null; // Exclude products with no stock for the selected size
      }
  
      // Modify the product to only include valid colors
      return {
        ...product,
        Colors: Object.fromEntries(validColors),
      };
    }
    return product; // If no size selected, return the original product
  }).filter(Boolean); // Remove null values from the array

  useEffect(() => {
    fetch('https://my-product-api.tapis-webdev.workers.dev/?id=1')
      .then((response) => response.json())
      .then((data) => {
        setProducts(data); // Set products data
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      })
      .catch((error) => console.error('Error fetching product data:', error));
  }, []);

  const handleMouseEnter = (productId, color) => {
    const product = products.find((p) => p.ID === productId);
    if (product && product.Thumbnail && product.Thumbnail[color]) {
      setHoveredImage((prev) => ({
        ...prev,
        [`${productId}-${color}`]: product.Thumbnail[color][0], // Use the first thumbnail if it exists
      }));
    }
  };
  const handleMouseLeave = (productId, color) => {
    setHoveredImage((prev) => {
      const newHovered = { ...prev };
      delete newHovered[`${productId}-${color}`]; // Remove hover state for the specific variation
      return newHovered;
    });
  };
  const [activeFilter, setActiveFilter] = useState(null);

  const handleToggle = (filterName) => {
    setActiveFilter(activeFilter === filterName ? null : filterName);
  };
  const handleFilterClick = () => {
    setShowFilter(!showFilter); // Toggles the visibility of the <hr>
  };      
  useEffect(() => {
      if (showFilter) {
        document.body.classList.add('no-scroll1');
      } else {
        document.body.classList.remove('no-scroll1');
      }
    }, [showFilter]);

    const designforlist = [
      "BL - Base Layer - Next-to-Skin Comfort", 
      "COB - Condition Black - Advance Apparel Designs with multilple utilitarian Properties", 
      "EVU - Everyday - Advance technical apparel for everyday use.", 
      "PRF - High intensity - Engineered for high performance activities",
      "RST - Rest Day - For Restful Moments.","SPR - Sport and Training - Constructed with advance tech fabrics" ]

    // console.log(Object.keys(product.Colors).map.length)
     // Flatten the filteredProducts array to get all colors
  const allColors = [];
  filteredProducts.forEach((product) => {
    Object.keys(product.Colors).forEach((color) => {
      allColors.push({ product, color });
    });
  });

  // Paginate: Get colors for the current page
  const totalColors = allColors.length;
  const totalPages = Math.ceil(totalColors / colorsPerPage);
  const startIndex = (currentPage - 1) * colorsPerPage;
  const endIndex = startIndex + colorsPerPage;
  const colorsToDisplay = allColors.slice(startIndex, endIndex);

  // Handle page change
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1); // Set to the last page if the next page exceeds the total pages
    } else if (currentPage < 1) {
      setCurrentPage(1); // Prevent going to a page less than 1
    }
    if(totalPages < 1)
    {
      setRemovePagination(true);
    }
    else
    {
      setRemovePagination(false);
    }
    
  }, [currentPage, totalPages]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };
  
// Handle page change when clicking on NEXT or PREV
const handlePrev = () => {
  handlePageChange(currentPage - 1);
};

const handleNext = () => {
  handlePageChange(currentPage + 1);
};

  const uniqueSeries = Array.from(
    new Set((products.map(item => item.Series) || []))
  );
  const uniqueFabTech = Array.from(
    new Set((products.map(item => item.FabTech) || []))
  );
  const uniqueDesignFor = Array.from(
    new Set((products.map(item => item.DesignFor) || []))
  );
  const uniqueProductType = Array.from(
    new Set((products.map(item => item.Type) || []))
  );
  if (loading) {
    return <div className="loading-screen">
    {/* <div className="loading-text"><img style={{objectFit:'cover'}} src='https://i.pinimg.com/736x/63/df/62/63df6275b5e55d9ea82f2a0da027f7eb.jpg'/></div> */}
  </div>
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2,
    }).format(price).replace('PHP', '₱').trim();
  };

  
  return (
    <div >
      {/* <div className='desktopbanner'>
        <Banner /> 
        </div>
       <img className='mobilebanner' src='https://i.imgur.com/Y4ZEo07.jpeg'/> */}
      {/* <h2 className="titleh2">{'ALL PRODUCTS'}</h2> */}
      {/* <hr className="titlehr"/> */}
      {/* <nav className='titlenav'> */}
        {/* <button className='titlenavbutton' onClick={handleFilterClick}> Show Filters</button> */}
        {/* <h2 className="titlenavh2">ꕥ Rooted in nature, soulfully designed ꕥ</h2> */}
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
      {/* {!showproducts && (
   <div className="categories">
   {["Onesie", "Bikini Top", "Bikini Bottom","Skirt","Sarong"].map((type) => {
     const categoryMap = {
       "Onesie": "One Piece",
       "Bikini Top": "Tops",
       "Bikini Bottom": "Bottoms",
       "Skirt": "Cover-up",
       "Sarong": "Sarong" // You can leave Sarong as is or modify similarly
     };
 
     const displayName = categoryMap[type];
 
     return (
       <div key={type} className="category-item" onClick={() => setSelectedType(type)}>
         <img
           src={`${type}.JPEG`}
           //src='https://i.pinimg.com/736x/2e/a9/fe/2ea9fe1111097e1340f8111b4d9493c4.jpg'
           alt={type}
           className="category-image"
           onClick={() => handleFilterChange("type", type)}
         />
         <span className='producttypetitle'>{displayName}</span>
       </div>
     );
   })}
 </div>
    )} */}
      <div className='product-page1'>
      <div className={`Productlistpanel ${showFilter ? 'show' : ''}`} >
          </div>
       <aside className={`filter-sidebar ${showFilter ? 'show' : ''}`} >
          {/* Product Type */}
         <div>
          <nav className='sidebarnav'>
            <p className='sidebarnavtitle'>
              Filters
            </p>
            <button className="filter-close-button" onClick={handleFilterClick}> </button>
          </nav>
          </div>
   
          <div className="filter-group">
        
            <h4 onClick={() => handleToggle("type")}>
              Product Type
              <span className={`toggle-icon ${activeFilter === "type" ? 'active' : ''}`} id='toggleButton'></span>
            </h4>
            {activeFilter === "type" && (
              <div className="filter-options">
                {uniqueProductType.map((type) => (
                  <div className='filter-button-line' key={type} >
                  <button
                    className={`filter-button ${filters.type === type ? 'active' : ''}`}
                    onClick={() => handleFilterChange("type", type)}
                  >
                   {type}
                   
                  </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <hr></hr>
           {/* Gender */}
           <div className="filter-group">
            <h4 onClick={() => handleToggle("gender")}>
              Gender
              <span className={`toggle-icon ${activeFilter === "gender" ? 'active' : ''}`}></span>
            </h4>
            {activeFilter === "gender" && (
              <div className="filter-options">
                {["Mens", "Womens", "Unisex"].map((gender) => (
                  <button
                  className={`filter-button ${filters.gender === gender ? 'active' : ''}`}
                    onClick={() => handleFilterChange("gender", gender)}
                    key={gender}
                  >
                    {gender}
                  </button>
                ))}
              </div>
            )}
          </div>
          <hr></hr>
              {/* DesignFor */}
              <div className="filter-group">
  <h4 onClick={() => handleToggle("designfor")}>
    Designed For
    <span className={`toggle-icon ${activeFilter === "designfor" ? 'active' : ''}`}></span>
  </h4>
  {activeFilter === "designfor" && (
    <div className="filter-options">
      {uniqueDesignFor.map((designfor) => {
        // Extract only the second part (the name)
        const name = designfor.split(" - ")[1];
        return (
          <button
            className={`filter-button ${filters.designfor === designfor ? 'active' : ''}`}
            onClick={() => handleFilterChange("designfor", designfor)}
            key={designfor}
          >
            {name}
          </button>
        );
      })}
    </div>
  )}
</div>
          <hr></hr>
          {/* Colors */}
          <div className="filter-group">
  <h4 onClick={() => handleToggle("color")}>
    Color
    <span className={`toggle-icon ${activeFilter === "color" ? 'active' : ''}`}></span>
  </h4>
  {activeFilter === "color" && (
    <div className="filter-options" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)' }}>
      {Object.keys(colorMapping).map((color) => {
        const selectedColorArray = Array.isArray(selectedColor) ? selectedColor : [selectedColor];
        const isSelected = selectedColorArray.some(selected => colorMapping[color]?.includes(selected));
        const handleMouseEnterColor = (color) => {
          setHover(true);
          if (color === 'linear-gradient(to right, #ff4500, #ff8c00, #ffd700)') {
            setColorName('warm'); // For gradient
          } 
          else if (color === 'linear-gradient(to right, #00c6ff, #0072ff, #7b2ff7)') {
            setColorName('cool'); // For gradient
          } 
          else if (color === '#1e1e1e') {
            setColorName('black'); // For gradient
          }  else if (color === '#5b5b5d') {
            setColorName('gray'); // For gradient
          }  else if (color === '#f2f2f2') {
            setColorName('white'); // For gradient
          }  else if (color === '#ece7db') {
            setColorName('off-white'); // For gradient
          }  else if (color === '#562313') {
            setColorName('earth'); // For gradient
          }  else if (color === '#b92025') {
            setColorName('red'); // For gradient
          } else if (color === '#ff5500') {
            setColorName('orange'); // For gradient
          } else if(color === '#f2df2c'){
            setColorName('yellow'); // For gradient
          } else if(color === '#28af0c'){
            setColorName('green'); // For gradient
          } else if(color === '#0e3a90'){
            setColorName('blue'); // For gradient
          } else if(color === '#3e226b'){
            setColorName('violet'); // For gradient
          }
          else {
            setColorName(color); // For other colors
          }
        };
        
        const handleMouseLeaveColor = () => {
          setHover(false);
          setColorName('');
        };
      // console.log(Object.keys(colorMapping).length - 1)
        return (
          <div key={color} className="color-item">
            <button
              className={`color-box ${isSelected ? 'active' : ''}`}
              onClick={() => handleFilterChange('color', color)}
              onMouseEnter={() => handleMouseEnterColor(color)}
              onMouseLeave={handleMouseLeaveColor}
              
              style={{
                background: color,
                border: isSelected ? '2px solid #ccc' : '1px solid #ccc',
              }}
            >
        {color === 'camouflage' && (
          <img className ='colorbox' src='https://imagizer.imageshack.com/v2/1600x1200q70/923/1nE6jS.jpg'/>
        )}
            </button>
              {hover &&  (colorName === color || (colorName === 'warm' && color === 'linear-gradient(to right, #ff4500, #ff8c00, #ffd700)') || 
              (colorName === 'cool' && color === 'linear-gradient(to right, #00c6ff, #0072ff, #7b2ff7)') || 
              (colorName === 'black' && color === '#1e1e1e') ||
              (colorName === 'gray' && color === '#5b5b5d') ||
              (colorName === 'white' && color === '#f2f2f2') ||
              (colorName === 'off-white' && color === '#ece7db') ||
              (colorName === 'earth' && color === '#562313') ||
              (colorName === 'red' && color === '#b92025') ||
              (colorName === 'orange' && color === '#ff5500') ||
              (colorName === 'yellow' && color === '#f2df2c') ||
              (colorName === 'green' && color === '#28af0c') ||
              (colorName === 'blue' && color === '#0e3a90') ||
              (colorName === 'violet' && color === '#3e226b')) && (
              <div className="color-tooltip">
                {colorName}
              </div>
            )}
          </div>
        );
      })}
    </div>
  )}
</div>
          <hr></hr>

         
          <div className="filter-group">
            <h4 onClick={() => handleToggle("series")}>
              Series
              <span className={`toggle-icon ${activeFilter === "series" ? 'active' : ''}`}></span>
            </h4>
            {activeFilter === "series" && (
              <div className="filter-options">
                {uniqueSeries.map((series) => (
                  <button
                  className={`filter-button ${filters.series === series ? 'active' : ''}`}
                    onClick={() => handleFilterChange("series", series)}
                    key={series}
                  >
                    {series}
                  </button>
                ))}
              </div>
            )}
          </div>
          <hr></hr>
          <div className="filter-group">
            <h4 onClick={() => handleToggle("fabtech")}>
            fabtech
              <span className={`toggle-icon ${activeFilter === "fabtech" ? 'active' : ''}`}></span>
            </h4>
            {activeFilter === "fabtech" && (
              <div className="filter-options">
                {uniqueFabTech.map((fabtech) => (
                  <button
                  className={`filter-button ${filters.fabtech === fabtech ? 'active' : ''}`}
                    onClick={() => handleFilterChange("fabtech", fabtech)}
                    key={fabtech}
                  >
                    {fabtech}
                  </button>
                ))}
              </div>
            )}
          </div>
          <hr></hr>
          <div className="filter-group">
            <h4 onClick={() => handleToggle("fitment")}>
            fitment
              <span className={`toggle-icon ${activeFilter === "fitment" ? 'active' : ''}`}></span>
            </h4>
            {activeFilter === "fitment" && (
              <div className="filter-options">
                {["standard fit", "relaxed fit", "adaptive fit"].map((fitment) => (
                  <button
                  className={`filter-button ${filters.fitment === fitment ? 'active' : ''}`}
                    onClick={() => handleFilterChange("fitment", fitment)}
                    key={fitment}
                  >
                    {fitment}
                  </button>
                ))}
              </div>
            )}
          </div>
          <hr></hr>
          <div className="filter-group">
          <h4 onClick={() => handleToggle("size")}>
            Size
              <span className={`toggle-icon ${activeFilter === "size" ? 'active' : ''}`}></span>
            </h4>
            {activeFilter === "size" && (
  <div className="filter-options" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
    {["XS", "S", "M", "L", "XL", "2XL", "3XL"].map((size) => (
      <button
        key={size}
        className={`filter-button1 ${selectedSize === size ? 'active' : ''}`}
        onClick={() => setSelectedSize(selectedSize === size ? null : size)} // Toggle selection
        style={{
       
          padding:'5px',
          fontSize:'10px',
          textAlign:'center',
          marginLeft:'2px',
          marginBottom:'2px',
          backgroundColor:'transparent'
        }}
      >
        {size}
      </button>
    ))}
  </div>
   )}
</div>
<hr></hr>
          {/* Add more filter categories similarly */}
        </aside>
         {/* CARDS {products.map((product) => (
            <div key={product.ID} className="product-card">
              <Link to={`/${product.ID}`}>
                <img src={product.PriceCard} alt={product.Name}className="product-image" />
              </Link>
              <h3>{product.Name}</h3>
              <Link to={`/${product.ID}`}>
              <button className="add-to-cart-button">Add to Cart</button>
              </Link>
            </div>
          ))} */}
{showproducts && (
  <section className="product-grid">

    {['Onesie', 'Bikini Top', 'Bikini Bottom', 'Skirt', 'Sarong'].map((category) => {
      const filteredByCategory = filteredProducts.filter(
        (product) => product.Type.toLowerCase() === category.toLowerCase()
      );

      if (filteredByCategory.length === 0) return null;
      const categoryMap = {
        "Onesie": "ONE PIECE",
        "Bikini Top": "TOPS",
        "Bikini Bottom": "BOTTOMS",
        "Skirt": "COVER-UP",
        "Sarong": "SARONG"
      };
  
      const displayName = categoryMap[category];

      return (
        <div key={category} className="product-section">
          <div className="category-heading">{displayName}</div>
          <div className="category-products">
            {filteredByCategory.map((product) =>
              Object.keys(product.Colors).map((color) => (
                <div
                  key={`${product.ID}-${color}`}
                  className="product-card"
                  onMouseEnter={() => handleMouseEnter(product.ID, color)}
                  onMouseLeave={() => handleMouseLeave(product.ID, color)}
                >
                  <Link to={`/${product.ID}/${color}`} style={{ textDecoration: 'none' }}>
                    {/* Tags */}
                    {product.Colors[color].Label === 1 && (
                      <div className="bestseller-tag">BESTSELLER</div>
                    )}
                    {product.Colors[color].Label === 2 && (
                      <div className="onsale-tag">ONE OF A KIND</div>
                    )}
                    {product.Colors[color].Label === 3 && (
                      <div className="bestseller-tag">CLASSIC</div>
                    )}
                    {product.Colors[color].Label === 4 && (
                      <div className="bestseller-tag">MASTERPIECE</div>
                    )}
                    {product.Colors[color].Label === 5 && (
                      <div className="bestseller-tag">SPECIAL EDITION</div>
                    )}
                    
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
                        <span className="original-price">{formatPrice(product.Price)}</span>
                        <span className="sale-price"> {formatPrice(product.SalePrice)}</span>
                      </p>
                    ) : (
                      <p>{formatPrice(product.Price)}</p>
                    )}
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      );
    })}
  </section>
)}
      
        </div>
       
     {/* Pagination controls
<div className={removePagination ? "pagination-controls-hide" : "pagination-controls"}>
    <button onClick={handlePrev} disabled={currentPage === 1}>
      PREV
    </button>
    <span>{`Page ${currentPage} of ${totalPages}`}</span>
    <button onClick={handleNext} disabled={currentPage === totalPages}>
      NEXT
    </button>
</div>
 */} 
  
      {cartNotification && <div className="cart-notification">{cartNotification}</div>}
      <Icon/>
      <Footer/>
    </div>
  );
}

export default ProductsList;
