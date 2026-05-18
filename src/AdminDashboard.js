import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './AdminDashboard.css';
import AddProductForm from './AddProductForm';
import UpdateSizeChart from './UpdateSizeChart';
import BannerManager from './BannerManager';
import Admin from './Admin';
import AboutUsAdmin from './AboutUsAdmin';

const AdminDashboard = () => {
    const location = useLocation();
    const [products, setProducts] = useState([]);
    const [message, setMessage] = useState('');
    const [activeSection, setActiveSection] = useState('dashboard');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch("https://my-product-api.tapis-webdev.workers.dev/?id=1");
                const data = await response.json();
                if (response.ok) {
                    setProducts(data);
                } else {
                    console.error("Failed to fetch products:", data);
                }
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        };
        fetchProducts();
    }, []);

    const handleDeleteProduct = async (id) => {
        const confirmation = window.confirm('Are you sure you want to delete this product?');
        if (confirmation) {
            try {
                const response = await fetch(`https://my-product-api.tapis-webdev.workers.dev/delete-product`, {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ productID: id }),
                });
                if (response.ok) {
                    setProducts(products.filter((product) => product.ID !== id));
                    setMessage('Product deleted successfully!');
                } else {
                    setMessage('Failed to delete product');
                }
                setTimeout(() => setMessage(''), 3000);
            } catch (error) {
                console.error('Error deleting product:', error);
                setMessage('Error deleting product');
                setTimeout(() => setMessage(''), 3000);
            }
        }
    };

    return (
        <div>
            <nav className='titlenav'>
                <h2 className="titlenavh2">ꕥ Rooted in nature, soulfully designed ꕥ</h2>
            </nav>
            <div className="admin-dashboard">
                <div className="button-group1">
                    <button className={`dashboard-button ${activeSection === "dashboard" ? "active" : ""}`} onClick={() => setActiveSection("dashboard")}>Dashboard</button>
                    <button className={`dashboard-button ${activeSection === "addProduct" ? "active" : ""}`}onClick={() => setActiveSection("addProduct")}>Add Product</button>
                    <button className={`dashboard-button ${activeSection === "UpdateHomepage" ? "active" : ""}`} onClick={() => setActiveSection("UpdateHomepage")}>Update Homepage</button>
                    <button className={`dashboard-button ${activeSection === "banner" ? "active" : ""}`} onClick={() => setActiveSection("banner")}>Update Banner</button>
                    <button className={`dashboard-button ${activeSection === "UpdateSizeChart" ? "active" : ""}`} onClick={() => setActiveSection("UpdateSizeChart")}>Update Size Chart</button>
                    <button className={`dashboard-button ${activeSection === "admin" ? "active" : ""}`} onClick={() => setActiveSection("admin")}>Update Stocks and Sale Price</button>
                </div>
                <div className='content-section'>
                    {activeSection === "dashboard" && (
                        <div className='product-data-container'>
                            <nav className='product-data-nav'><h2 style={{ color: 'white', marginLeft: '15px' }}>Product Data</h2></nav>
                            <div className='product-data-table-container'>
                                <table className='product-data-table'>
                                    <thead>
                                        <tr>
                                            <th>Product ID</th>
                                            <th>Name</th>
                                            <th>Price</th>
                                            <th>Sale Price</th>
                                            <th>Description</th>
                                            <th>Type</th>
                                            <th>Colors</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map((product) => (
                                            <tr key={product.ID}>
                                                <td>{product.ID}</td>
                                                <td>{product.Name}</td>
                                                <td>{product.Price}</td>
                                                <td>{product.SalePrice}</td>
                                                <td>{product.Description}</td>
                                                <td>{product.Type}</td>
                                                <td>{Object.keys(product.Colors).join(", ")}</td>
                                                <td>
                                                    <button onClick={() => handleDeleteProduct(product.ID)} className='button'>Delete</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                    {activeSection === "addProduct" && <AddProductForm />}
                    {activeSection === "UpdateSizeChart" && <UpdateSizeChart/>}
                    {activeSection === "UpdateHomepage" && <AboutUsAdmin/>}
                    {activeSection === "banner" && <BannerManager />}
                    {activeSection === "admin" && <Admin />}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
