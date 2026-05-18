import React, { useState, useEffect } from "react";

function UpdateSizeChart() {
  const [message, setMessage] = useState("");
  const [products, setProducts] = useState([]);
  const handleSaveProductImage = async (productID, newImageURL) => {
    const url = new URL("https://my-product-api.tapis-webdev.workers.dev");
    url.searchParams.append("id", "1"); // Modify this as needed.
    url.searchParams.append("productID", productID);
    url.searchParams.append("action", "updateImage");
    url.searchParams.append("Images", newImageURL);
  
    try {
      const response = await fetch(url, { method: "POST" });
      const data = await response.json();
  
      if (response.ok) {
        setMessage("Product image updated successfully!");
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product.ID === productID
              ? {
                  ...product,
                  Images: {
                    ...product.Images,
                    [Object.keys(product.Images)[0]]: newImageURL,
                  },
                }
              : product
          )
        );
  
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage(`Error updating: ${data.message || "Unknown error"}`);
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      console.error("Error updating product image:", error);
      setMessage("An error occurred while updating the product image.");
      setTimeout(() => setMessage(""), 3000);
    }
  };
  

  const handleSaveSizeChart = async (productID, newSizeChart) => {
    const url = new URL("https://my-product-api.tapis-webdev.workers.dev");
    url.searchParams.append("id", "1"); // Modify this as needed.
    url.searchParams.append("productID", productID);
    url.searchParams.append("action", "updateSizeChart");
    url.searchParams.append("SizeChart", newSizeChart);

    try {
      const response = await fetch(url, { method: "POST" });
      const data = await response.json();

      if (response.ok) {
        setMessage("Size chart updated successfully!");
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product.ID === productID
              ? { ...product, SizeChart: newSizeChart }
              : product 
          )
        );
        
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage(`Error updating: ${data.message || "Unknown error"}`);
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      console.error("Error updating size chart:", error);
      setMessage("An error occurred while updating the size chart.");
      setTimeout(() => setMessage(""), 3000);
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://my-product-api.tapis-webdev.workers.dev/?id=1"
        );
        if (!response.ok) {
          throw new Error(`Error fetching products: ${response.statusText}`);
        }
        const data = await response.json();
        setProducts(data); // Save product data to state
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
       <div className='product-data-container'>
       <nav className='product-data-nav'><h2 style={{ color: 'white', marginLeft: '15px'}}>Size Chart</h2></nav>
       <div className='product-data-table-container'>
      {message && <p className="notification">{message}</p>}
      <table>
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Name</th>
            <th>Color</th>
            <th>Image</th>
            <th>Size Chart</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.ID}>
              <td>{product.ID}</td>
              <td>{product.Name}</td>
              <td>{Object.keys(product.Colors)}</td>
              <td>
              <input
                  type="text"
                  value={product.Images[Object.keys(product.Images)[0]] || ""}
                  onChange={(e) =>
                    setProducts((prevProducts) =>
                      prevProducts.map((p) =>
                        p.ID === product.ID
                          ? {
                              ...p,
                              Images: {
                                ...p.Images, // Keep existing images
                                [Object.keys(p.Images)[0]]: e.target.value, // Update only the first image URL
                              },
                            }
                          : p
                      )
                    )
                  }
                />
               </td>
              <td>
                <input
                  type="text"
                  value={product.SizeChart || ""}
                  onChange={(e) =>
                    setProducts((prevProducts) =>
                      prevProducts.map((p) =>
                        p.ID === product.ID
                          ? { ...p, SizeChart: e.target.value }
                          : p
                      )
                    )
                  }
                />
              </td>
              <td>
                <button
                  className="button"
                  onClick={() =>
                    handleSaveSizeChart(product.ID, product.SizeChart)
                  }
                >
                  Save Size Chart
                </button>
                <button
                  className="button"
                  onClick={() =>
                    handleSaveProductImage(product.ID, product.Images[Object.keys(product.Images)[0]])
                  }
                >
                  Save Image
                </button>
               
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
    </div>
  );
}

export default UpdateSizeChart;
