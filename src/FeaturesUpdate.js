import React, { useState, useEffect } from 'react';
import './Admin.css'; // Import the CSS file

function FeaturesUpdate() {
  const [products, setProducts] = useState([]); // State to store fetched product data
  const [message, setMessage] = useState("");

  // Fetch all product data on component mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://my-product-api.stats-webdev.workers.dev/?id=1");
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

  const handleSaveFeature = async (productID, featureType, newFeature) => {
    const url = new URL("https://my-product-api.stats-webdev.workers.dev");
    url.searchParams.append("id", "1");
    url.searchParams.append("productID", productID);
    url.searchParams.append("action", "updateFeature");
    url.searchParams.append("Feature1", featureType === 'Features1' ? newFeature : products.find(p => p.ID === productID).Features1);
    url.searchParams.append("Feature2", featureType === 'Features2' ? newFeature : products.find(p => p.ID === productID).Features2);
    url.searchParams.append("Feature3", featureType === 'Features3' ? newFeature : products.find(p => p.ID === productID).Features3);
    url.searchParams.append("Feature1label", featureType === 'Features1label' ? newFeature : products.find(p => p.ID === productID).Features1label);
    url.searchParams.append("Feature2label", featureType === 'Features2label' ? newFeature : products.find(p => p.ID === productID).Features2label);
    url.searchParams.append("Feature3label", featureType === 'Features3label' ? newFeature : products.find(p => p.ID === productID).Features3label);

    try {
      const response = await fetch(url, { method: "POST" });
      const data = await response.json();

      if (response.ok) {
        setMessage("Data updated successfully!");
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product.ID === productID
              ? { ...product, [featureType]: newFeature }
              : product
          )
        );
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Error updating");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      console.error("Error updating Features:", error);
      setMessage("An error occurred while updating.");
    }
  };

  const handleSave = (productID, featureType, newFeature) => {
    handleSaveFeature(productID, featureType, newFeature);
  };

  return (
    <div>
      <h1>Admin Panel - Update Features</h1>
      {message && <div className="notification">{message}</div>}
      <h2>Product Data</h2>
      <table>
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Name</th>
            <th>Feature 1</th>
            <th>Feature 2</th>
            <th>Feature 3</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.ID}>
              <td>{product.ID}</td>
              <td>{product.Name}</td>
              <td>
                <input
                  type="text"
                  placeholder="Feature 1 Value"
                  value={product.Features1 || ""}
                  onChange={(e) => handleSave(product.ID, 'Features1', e.target.value)}
                />
                <br />
                <input
                  type="text"
                  placeholder="Feature 1 Label"
                  value={product.Features1label || ""}
                  onChange={(e) => handleSave(product.ID, 'Features1label', e.target.value)}
                />
              </td>
              <td>
                <input
                  type="text"
                  value={product.Features2 || ""}
                  onChange={(e) => handleSave(product.ID, 'Features2', e.target.value)}
                />
                <br />
                <input
                  type="text"
                  placeholder="Feature 2 Label"
                  value={product.Features2label || ""}
                  onChange={(e) => handleSave(product.ID, 'Features2label', e.target.value)}
                />
              </td>
              <td>
                <input
                  type="text"
                  value={product.Features3 || ""}
                  onChange={(e) => handleSave(product.ID, 'Features3', e.target.value)}
                />
                <br />
                <input
                  type="text"
                  placeholder="Feature 3 Label"
                  value={product.Features3label || ""}
                  onChange={(e) => handleSave(product.ID, 'Features3label', e.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FeaturesUpdate;
