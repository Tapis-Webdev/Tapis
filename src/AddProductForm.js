import React, { useState, useEffect } from 'react';
import './AddProductForm.css';


function AddProductForm() {
  const [productID, setProductID] = useState('');
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productSalePrice, setProductSalePrice] = useState(0); // Default to 0
  const [productDescription, setProductDescription] = useState('');
  const [productDesignFor, setProductDesignFor] = useState('');
  const [productFabTech, setProductFabTech] = useState('');
  const [productSizeChart, setProductSizeChart] = useState('');
  const [productFitment, setProductFitment] = useState('');
  const [productType, setProductType] = useState('');
  const [productGender, setProductGender] = useState('');
  const [productSeries, setProductSeries] = useState('');
 // const [productFeatures1, setProductFeatures1] = useState('');
 // const [productFeatures2, setProductFeatures2] = useState('');
 // const [productFeatures3, setProductFeatures3] = useState('');
 // const [productFeatures1label, setProductFeatures1label] = useState('');
 // const [productFeatures2label, setProductFeatures2label] = useState('');
 // const [productFeatures3label, setProductFeatures3label] = useState('');
  const [productColors, setProductColors] = useState([]);
  const [productImageLinks, setProductImageLinks] = useState({});
  const [productThumbnails, setProductThumbnails] = useState({});
  const [productPriceCard, setProductPriceCard] = useState('');
  const [message, setMessage] = useState('');
  const [products, setProducts] = useState([]); // State to store fetched product data
  const [bestSeller, setBestSeller] = useState(1);

  // Fetch product list from the API when the componenat mounts
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://my-product-api.tapis-webdev.workers.dev/?id=1");
        const data = await response.json();

        if (response.ok) {
          setProducts(data); // Save product data to state
        } else {
          console.error("Failed to fetch products:", data);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const handleProductColorsChange = (e) => {
    const colorsInput = e.target.value.split(',').map((color) => color.trim());
    setProductColors(colorsInput);
  };

  const handleProductImageLinksChange = (e) => {
    const imageLinks = e.target.value.split(',').reduce((acc, pair) => {
      const [color, link] = pair.split('=').map((part) => part.trim());
      if (color && link) {
        acc[color] = link;
      }
      return acc;
    }, {});
    setProductImageLinks(imageLinks);
  };

  const handleProductThumbnailsChange = (e) => {
    const thumbnails = e.target.value.split('-').reduce((acc, pair) => {
      const [color, ...urls] = pair.split('=').map((part) => part.trim());
      if (color && urls.length > 0) {
        acc[color] = urls.join(',').split(',').map(url => url.trim());  // Store URLs as an array
      }
      return acc;
    }, {});
    setProductThumbnails(thumbnails);
  };
  const handleAddProduct = async () => {
    // Check for empty or whitespace-only fields
    if (
      !productID.trim() ||
      !productName.trim() ||
      !productPrice.trim() ||
      !productDescription.trim() ||
   //   !productDesignFor.trim() ||
// !productFabTech.trim() ||
      !productType.trim() ||
//      !productGender.trim() ||
 //     !productSeries.trim() ||
      !productColors.length ||
      !productImageLinks  
 //     !productPriceCard.trim()
    ) {
      setMessage('Please fill in all required fields correctly.');
      setTimeout(() => setMessage(''), 3000);
      return; // Prevent adding the product if validation fails
    }

    // Check if a product with the same ID already exists in the fetched products
    const existingProduct = products.find((product) => product.ID === productID);
    if (existingProduct) {
      setMessage('Product with this ID already exists');
      setTimeout(() => setMessage(''), 3000);
      return; // Don't proceed further if the product ID exists
    }

    const newProduct = {
      ID: productID,
      Name: productName,
      Price: productPrice,
      SalePrice: productSalePrice || 0, // Set to 0 if no sale price
      Description: productDescription,
      DesignFor: productDesignFor,
      FabTech: productFabTech,
      SizeChart:productSizeChart,
      Fitment: productFitment,
      Type: productType,
      Gender: productGender,
      Series: productSeries,
     // Features1: productFeatures1,
     // Features2: productFeatures2,
     // Features3: productFeatures3,
     // Features1label: productFeatures1label,
     // Features2label: productFeatures2label,
     // Features3label: productFeatures3label,
      Colors: productColors.length > 0 
      ? productColors.reduce((acc, color) => {
          const productLabel = color.match(/=\d+/)?.[0].replace('=', ''); // Extract numeric label
          const colorName = color.split('=')[0].trim(); // Extract color name
          acc[colorName] = { XS: 5, S: 5, M: 5, L: 5, XL: 5, '2XL': 5, '3XL': 5, "Label": parseInt(productLabel) }; // Use the numeric label
          return acc;
        }, {}) 
      : {}, // Use an empty object if productColors is empty
      Images: productImageLinks,
      Thumbnail: productThumbnails,
      PriceCard: productPriceCard,
    };

    // Send POST request to the Cloudflare Worker to update the KV storage
    const response = await fetch('https://my-product-api.tapis-webdev.workers.dev/add-product', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newProduct),
    });

    if (response.ok) {
      setProducts([...products, newProduct]); // Add the new product to the products list
      setProductName('');
      setProductPrice('');
      setProductSalePrice(0); // Reset sale price to 0
      setProductDescription('');
      setProductDesignFor('');
      setProductFabTech('');
      setProductColors([]);
      setProductImageLinks({});
      setProductThumbnails([]);
      setProductPriceCard('');
      setProductID('');
      setMessage('Product added successfully!');
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage('Failed to add product');
    }
  };

  // Handle deleting a product
  const handleDeleteProduct = async (id) => {
    const confirmation = window.confirm('Are you sure you want to delete this product?');
  
    if (confirmation) {
      try {
        // Send DELETE request to the correct Cloudflare Worker endpoint
        const response = await fetch(`https://my-product-api.tapis-webdev.workers.dev/delete-product`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json', // Ensure the correct content type
          },
          body: JSON.stringify({ productID: id }), // Send the product ID as part of the request body
        });
  
        const responseText = await response.text(); // Get the response text first
  
        if (response.ok) {
          setProducts(products.filter((product) => product.ID !== id)); // Remove deleted product from state
          setMessage('Product deleted successfully!');
          setTimeout(() => setMessage(''), 3000);
        } else {
          // Try to parse the response as JSON if possible
          try {
            const errorData = JSON.parse(responseText);
            setMessage(`Failed to delete product: ${errorData.message || 'Unknown error'}`);
          } catch (e) {
            // If not JSON, treat the response as plain text
            setMessage(`Failed to delete product: ${responseText}`);
          }
          setTimeout(() => setMessage(''), 3000);
        }
      } catch (error) {
        console.error('Error deleting product:', error);
        setMessage('Error deleting product');
        setTimeout(() => setMessage(''), 3000);
      }
    }
  };

  return (
    <div>
      {message && <div className="notification">{message}</div>}
      <div className='product-data-container'>
      <nav className='product-data-nav'><h2 style={{ color: 'white', marginLeft: '15px'}}>Add Product</h2></nav>
      <form className="add-product-form" onSubmit={(e) => e.preventDefault()}>
     
        <div>
          <label>Product ID:</label>
          <input
            type="text"
            value={productID}
            onChange={(e) => setProductID(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Product Name:</label>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Product Price:</label>
          <input
            type="number"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Sale Price (optional):</label>
          <input
            type="number"
            value={productSalePrice}
            onChange={(e) => setProductSalePrice(e.target.value || 0)} // Set to 0 if empty
          />
        </div>

        <div>
          <label>Product Description:</label>
          <input
            type="text"
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            required
          />
        </div>
        {/* <div>
          <label>Product DesignFor:</label>
          <select
            value={productDesignFor}
            onChange={(e) => setProductDesignFor(e.target.value)}
            required
          >
            <option value="">Select Design For</option>
            <option value="BL - Base Layer - Next-to-Skin Comfort">BL - Base Layer - Next-to-Skin Comfort</option>
            <option value="COB - Condition Black - Advance Apparel Designs with multilple utilitarian Properties">COB - Condition Black - Advance Apparel Designs with multilple utilitarian Properties</option>
            <option value="EVU - Everyday - Advance technical apparel for everyday use">EVU - Everyday - Advance technical apparel for everyday use</option>
            <option value="PRF - High intensity - Engineered for high performance activities">PRF - High intensity - Engineered for high performance activities</option>
            <option value="RST - Rest Day - For Restful Moments">RST - Rest Day - For Restful Moments</option>
            <option value="SPR - Sport and Training - Constructed with advance tech fabrics">SPR - Sport and Training - Constructed with advance tech fabrics</option>
          </select>
        </div>
        <div>
          <label>Product FabTech:</label>
          <select
            type="text"
            value={productFabTech}
            onChange={(e) => setProductFabTech(e.target.value)}
            required
          >
            <option value="">Select Fabric Technology</option>
            <option value="aerocotton">aerocotton</option>
            <option value="aeroflex">aeroflex</option>
            <option value="aeromesh">aeromesh</option>
            <option value="carbonite">carbonite</option>
            <option value="duraflex">duraflex</option>
            <option value="durasoft">durasoft</option>
            <option value="flex knit">flex knit</option>
            <option value="light fleece">light fleece</option>
            <option value="membrane">membrane</option>
            <option value="mithril">mithril</option>
            <option value="mithril 2.0">mithril 2.0</option>
            <option value="tech terry">tech terry</option>
            <option value="tech waffle">tech waffle</option>
            <option value="troika">troika</option>
          </select>
        </div> */}
        {/* <div>
          <label>Product Size Chart:</label>
          <input
            type="text"
            value={productSizeChart}
            onChange={(e) => setProductSizeChart(e.target.value)}
            placeholder="Only use http or https - e.g., https://example.com/red.jpg"
            required
          />
        </div> */}
        {/* <div>
          <label>Product Fitment:</label>
          <select
            type="text"
            value={productFitment}
            onChange={(e) => setProductFitment(e.target.value)}
            required
          >
            <option value="">Select Fitment</option>
            <option value="standard fit">Standard Fit</option>
            <option value="relaxed fit">Relaxed Fit</option>
            <option value="adaptive fit">Adaptive Fit</option>
          </select>
        </div> */}
            <div>
          <label>Product Type:</label>
          <input
            type="text"
            value={productType}
            onChange={(e) => setProductType(e.target.value)}
            required
          />
        </div>
        {/* <div>
          <label>Product Type:</label>

         <select
            value={productType}
            onChange={(e) => setProductType(e.target.value)}
            required
          >
            <option value="">Select Product Type</option>
            <option value="accessories">accessories</option>
            <option value="bags">bags</option>
            <option value="hats & headwear">hats & headwear</option>
            <option value="long sleeves">long sleeves</option>
            <option value="pants">pants</option>
            <option value="shorts">shorts</option>
            <option value="short sleeves">short sleeves</option>
            <option value="tank tops">tank tops</option>
          </select>
        </div> */}
        {/* <div>
          <label>Product Gender:</label>
          <select
            value={productGender}
            onChange={(e) => setProductGender(e.target.value)}
            required
          >
            <option value="">Select Gender</option>
            <option value="Mens">Mens</option>
            <option value="Womens">Womens</option>
            <option value="Unisex">Unisex</option>
          </select>
        </div> */}
        {/* <div>
          <label>Product Series:</label>
          <input
            type="text"
            value={productSeries}
            onChange={(e) => setProductSeries(e.target.value)}
            placeholder='e.g., membrane, active...'
            required
          />
        </div> */}
         {/*
        <div>
          <label>Product Features1:</label>
          <input
            type="text"
            value={productFeatures1}
            onChange={(e) => setProductFeatures1(e.target.value)}
            placeholder='Feature img link 1'
            required
          />
        </div>
        <div>
          <label>Product Features2:</label>
          <input
            type="text"
            value={productFeatures2}
            onChange={(e) => setProductFeatures2(e.target.value)}
            placeholder='Feature img link 2'
            required
          />
        </div>
        <div>
          <label>Product Features3:</label>
          <input
            type="text"
            value={productFeatures3}
            onChange={(e) => setProductFeatures3(e.target.value)}
            placeholder='Feature img link 3'
            required
          />
        </div>
  <div>

          <label>Product Features Label 1:</label>
          <input
            type="text"
            value={productFeatures1label}
            onChange={(e) => setProductFeatures1label(e.target.value)}
            placeholder='Feature1 label'
            required
          />
        </div>
        <div>
          <label>Product Features Label 2:</label>
          <input
            type="text"
            value={productFeatures2label}
            onChange={(e) => setProductFeatures2label(e.target.value)}
            placeholder='Feature2 label'
            required
          />
        </div>
        <div>
          <label>Product Features Label 3:</label>
          <input
            type="text"
            value={productFeatures3label}
            onChange={(e) => setProductFeatures3label(e.target.value)}
            placeholder='Feature3 label'
            required
          />
        </div> */}
        <div>
          <label>Colors</label>
          <input
            type="text"
            placeholder="e.g.,RED=1 (1 means best seller, 2 one of a kind, 3 classic, 4 masterpiece, 5 special edition)"
            value={productColors.join(',')}
            onChange={handleProductColorsChange}
            required
          />
        </div>

        <div>
          <label>Image Links</label>
          <input
            type="text"
            placeholder="e.g., RED=https://example.com/red.jpg"
            onChange={handleProductImageLinksChange}
            required
          />
        </div>

        <div>
          <label>Thumbnails (comma-separated for each Thumbnail):</label>
          <input
            type="text"
            placeholder="e.g., red=https://example.com/red1.jpg, https://example.com/red2.jpg"
            onChange={handleProductThumbnailsChange}
            required
          />
        </div>
{/* 
        <div>
          <label>Price Card Image URL:</label>
          <input
            type="text"
            value={productPriceCard}
            onChange={(e) => setProductPriceCard(e.target.value)}
            required
          />
        </div> */}

        <button type="button" onClick={handleAddProduct}>
          Add Product
        </button>
      </form>
    </div>
    </div>
  );
}

export default AddProductForm;