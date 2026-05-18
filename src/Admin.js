import React, { useState, useEffect } from 'react';
import './Admin.css';  // Import the CSS file

function Admin() {
  const [productID, setProductID] = useState("");
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [message, setMessage] = useState("");
  const [stock, setStock] = useState(null);
  const [products, setProducts] = useState([]); // State to store fetched product data
  const [productThumbnails, setProductThumbnails] = useState({});
  const [newThumbnailURL, setNewThumbnailURL] = useState("");


  // Fetch all product data on component mount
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

  const handleStockChange = (productID, color, size, newStock) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        if (product.ID === productID) {
          const updatedColors = { ...product.Colors };
          updatedColors[color] = { ...updatedColors[color], [size]: newStock };
          return { ...product, Colors: updatedColors };
        }
        return product;
      })
    );
  };

  const handleSaveSalePrice = async (productID, newPrice) => {
    const url = new URL("https://my-product-api.tapis-webdev.workers.dev");
    url.searchParams.append("id", "1");
    url.searchParams.append("productID", productID);
    url.searchParams.append("action", "updatePrice");
    url.searchParams.append("price", newPrice);

    try {
      const response = await fetch(url, { method: "POST" });
      const data = await response.json();

      if (response.ok) {
        setMessage("Data updated successfully!");
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product.ID === productID
              ? { ...product, SalePrice: newPrice }
              : product
          )
        );
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Error updating");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      console.error("Error updating sale price:", error);
      setMessage("An error occurred while updating the sale price.");
    }
  };

  const handleSaveStock = async (productID, color, size, newStock) => {
    const url = new URL("https://my-product-api.tapis-webdev.workers.dev");
    url.searchParams.append("id", "1");
    url.searchParams.append("productID", productID);
    url.searchParams.append("color", color);
    url.searchParams.append("sizes", size);
    url.searchParams.append("quantity", newStock);
    url.searchParams.append("action", "updateStock");

    try {
      const response = await fetch(url, { method: "POST" });
      const data = await response.json();

      if (response.ok) {
        setMessage("Data updated successfully!");

        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product.ID === productID
              ? {
                  ...product,
                  Colors: {
                    ...product.Colors,
                    [color]: {
                      ...product.Colors[color],
                      [size]: newStock,
                    },
                  },
                }
              : product
          )
        );
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Error updating.");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      console.error("Error updating stock:", error);
      setMessage("An error occurred while updating stock.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const handleSave = async (productID, newPrice, color, size, newStock) => {
    // Save Sale Price
    await handleSaveSalePrice(productID, newPrice);

    // Save Stock
    await handleSaveStock(productID, color, size, newStock);
  };
  
  const handleThumbnailChange = async (productID, color, index, newThumbnail) => {
    const url = new URL("https://my-product-api.tapis-webdev.workers.dev");
    url.searchParams.append("id", "1");
    url.searchParams.append("productID", productID);
    url.searchParams.append("action", "updateThumbnail");
    url.searchParams.append("color", color);
    url.searchParams.append("index", index);
    url.searchParams.append("newURL", newThumbnail);
  
    try {
      const response = await fetch(url, { method: "POST" });
      const data = await response.json();
  
      if (response.ok) {
        setMessage("Thumbnail updated successfully!");
        // Optionally update the product data in the state to reflect the change
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product.ID === productID
              ? {
                  ...product,
                  Thumbnail: {
                    ...product.Thumbnail,
                    [color]: data.thumbnail, // Update the thumbnail for the given color
                  },
                }
              : product
          )
        );
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Error updating thumbnail.");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      console.error("Error updating thumbnail:", error);
      setMessage("An error occurred while updating the thumbnail.");
      setTimeout(() => setMessage(""), 3000);
    }
  };
  const handleAddThumbnail = async (productID, color, newThumbnailURL) => {
    const url = new URL("https://my-product-api.tapis-webdev.workers.dev");
    url.searchParams.append("id", "1");
    url.searchParams.append("productID", productID);
    url.searchParams.append("action", "addThumbnail");
    url.searchParams.append("color", color);
    url.searchParams.append("newURL", newThumbnailURL);
  
    if (!productID || !newThumbnailURL || !color) {
      setMessage("Please provide a valid product ID, color, and thumbnail URL.");
      setTimeout(() => setMessage(""), 3000);
      return;
    }
  
    try {
      const response = await fetch(url, { method: "POST" });
      const data = await response.json();
  
      if (response.ok) {
        // Update the product list with the new thumbnail
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product.ID === productID
              ? {
                  ...product,
                  Thumbnail: {
                    ...product.Thumbnail,
                    [color]: [
                      ...(product.Thumbnail[color] || []), // Ensure previous thumbnails are included
                      newThumbnailURL, // Add the new thumbnail URL
                    ],
                  },
                }
              : product
          )
        );
        setNewThumbnailURL(""); // Clear the input field
        setMessage("Thumbnail added successfully!");
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Failed to add thumbnail.");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      console.error("Error adding thumbnail:", error);
      setMessage("An error occurred while adding the thumbnail.");
      setTimeout(() => setMessage(""), 3000);
    }
  };


  return (
    <div>
      {message && <div className="notification">{message}</div>}
      {stock !== null && <p>Updated stock: {stock}</p>}
      <div className='product-data-container'>
      <nav className='product-data-nav'><h2 style={{ color: 'white', marginLeft: '15px'}}>Stocks, Sale, Thumbnails</h2></nav>
      <table>
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Name</th>
            <th>Color</th>
            {/* <th>Image</th> */}
            <th>Size</th>
            <th>Stocks</th>
            <th>Sale Price</th>
            <th>Thumbnails</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) =>
            Object.entries(product.Colors)
            .map(([color, sizes]) =>
              Object.entries(sizes)
            .filter(([size]) => size !== "3XL" && size !== "2XL")
            .map(([size, stock], index, arr) => (
                <tr key={`${product.ID}-${color}-${size}`}>
                  <td>{product.ID}</td>
                  <td>{product.Name}</td>
                  <td>{color}</td>
                  <td>{size}</td>
                  <td>
  {index === arr.length - 1 ? (
    <select
      value={stock | ""}
      onChange={(e) =>
        handleStockChange(product.ID, color, size, e.target.value)

      }
      className='label-select'
    >
      <option value="0">None</option>
      <option value="1">Best Seller</option>
      <option value="2">One of a kind</option>
      <option value="3">Classic</option>
      <option value="4">Masterpiece</option>
      <option value="5">Few Stocks</option>
    </select>
  ) : (
    <input
      type="number"
      value={stock}
      onChange={(e) =>
        handleStockChange(product.ID, color, size, e.target.value)
      }
    />
  )}
</td>
<td>
                    <input
                      type="number"
                      value={product.SalePrice || ""}
                      onChange={(e) =>
                        setProducts((prevProducts) =>
                          prevProducts.map((p) =>
                            p.ID === product.ID
                              ? { ...p, SalePrice: e.target.value }
                              : p
                          )
                        )
                      }
                    />
                  </td>
                  {/* <td>{product.Images[Object.keys(product.Images)[0]]}</td> */}
                  <td>
  {color &&
    product.Thumbnail[color]?.map((thumbnail, index) => (
      <div key={index}>
        <label>
          Thumbnail {index + 1}:
          <input
            type="text"
            value={thumbnail}
            onChange={(e) =>
              setProducts((prevProducts) =>
                prevProducts.map((p) =>
                  p.ID === product.ID
                    ? {
                        ...p,
                        Thumbnail: {
                          ...p.Thumbnail,
                          [color]: p.Thumbnail[color].map((t, i) =>
                            i === index ? e.target.value : t
                          ),
                        },
                      }
                    : p
                )
              )
            }
          />
        </label>
        <button
          onClick={() =>
            handleThumbnailChange(product.ID, color, index, thumbnail) // Save updated thumbnail
          }
          className="button"
        >
          Save Thumbnail
        </button>
      </div>
    ))}

  {/* Input for adding a new thumbnail */}
  <div>
                      <label>
                      New Thumbnail:
                        <input
                          type="text"
                          value={newThumbnailURL}
                          onChange={(e) => setNewThumbnailURL(e.target.value)}
                        />
                      </label>
                      <button
                        onClick={() => handleAddThumbnail(product.ID, color, newThumbnailURL)}
                        className="button"
                      >
                        Add Thumbnail
                      </button>
                    </div>
</td>
                 
                 
                  <td>
                    <button
                      onClick={() =>
                        handleSave(product.ID, product.SalePrice, color, size, stock)
                      }
                      className="button"
                    >
                      Save
                    </button>
                  </td>
                </tr>
              ))
            )
          )}
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default Admin;
