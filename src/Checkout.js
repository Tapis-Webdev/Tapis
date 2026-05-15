import React, { useState, useEffect } from 'react';
import './Checkout.css';
import { regions } from './Countries';
import { Link } from 'react-router-dom';
import PolicyFooter from './PolicyFooter';
import { v4 as uuidv4 } from 'uuid';
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import emailjs from '@emailjs/browser';

function Checkout({ cart, setCart}) {
  const [proof, setProof] = useState(null);
  const [shippingInfo, setShippingInfo] = useState({
    orderId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    orderItems: [],
    orderTotal: 0,
    status: 'Pending',
    image: '',
    reference:'',
    apartment: '',
    postalCode: '',
    city: '',
    region: '',
    country: 'Philippines',
    shippingMethod: '',
    paymentMethod: '',
  });
  const [country, setCountry] = useState('Philippines');
  const [phoneError, setPhoneError] = useState('');
  const [formError, setFormError] = useState(''); // For custom error messages
  const [selectedShippingMethod, setSelectedShippingMethod] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [results, setResults] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false); // Track if the checkout is in progress
  const [checkout, setCheckout] = useState(true);
  const [shippingFee, setShippingFee] = useState(0);
  const [lbcShippingFee, setLBCShippingFee] = useState(0);
  const [isConfirm, setIsConfirm] = useState(false); // Track if the checkout is in progress
  const [orderId, setOrderId] = useState('');;

  const handlePaymentMethod = (event) => {
    const selectedValue = event.target.value;
    setSelectedPaymentMethod(selectedValue);
    setShippingInfo((prev) => ({
      ...prev,
      paymentMethod: selectedValue,
    }));
  };

  const totalPrice =  cart.reduce((acc, item) => {
    const itemTotal = item.SalePrice > 0
      ? item.SalePrice * item.quantity
      : item.Price * item.quantity;
    return acc + itemTotal;
  }, 0) + shippingFee + lbcShippingFee;

  const formattedTotalPrice = totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const subtotal =  cart.reduce((acc, item) => {
    const itemTotal = item.SalePrice > 0
      ? item.SalePrice * item.quantity
      : item.Price * item.quantity;
    return acc + itemTotal;
  }, 0);
  const formattedsubtotal = subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 2,
    }).format(price).replace('PHP', '₱').trim();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo({
      ...shippingInfo,
      [name]: value
    });
  };

  const handlePhoneChange = (e) => {
    let value = e.target.value;
  
    // Ensure the input always starts with "+63"
    if (!value.startsWith("+63")) {
      value = "+63";
    }
  
    // Extract only numeric values after "+63"
    let phoneNumber = value.replace("+63", "").replace(/[^0-9]/g, "");
  
    // Limit input to 10 digits after "+63"
    phoneNumber = phoneNumber.slice(0, 10);
  
    // Full phone number with +63 prefix
    value = "+63" + phoneNumber;
  
    // Validate if the phone number is exactly 10 digits after "+63"
    if (phoneNumber.length !== 10) {
      setPhoneError("Invalid phone number. Please enter a 10-digit number after +63");
    } else {
      setPhoneError("");
    }
  
    setShippingInfo({
      ...shippingInfo,
      phone: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!shippingInfo.firstName || !shippingInfo.lastName || !shippingInfo.email || !shippingInfo.phone || !shippingInfo.address || !shippingInfo.postalCode || !shippingInfo.city || !shippingInfo.region) {
      setFormError('Please fill out all required fields.');
      return;
    }
    if (!shippingInfo.shippingMethod) {
      setFormError('Please select a shipping method.');
      return;
    }
    if (!shippingInfo.paymentMethod) {
      setFormError('Please select a payment method.');
      return;
    }

    if (isProcessing) return; // If already processing, do nothing
    setIsProcessing(true);

    const groupedCart = cart.reduce((acc, item) => {
      acc[item.ID] = acc[item.ID] || [];
      acc[item.ID].push(item);
      return acc;
    }, {});

    const results = [];
    for (const productId in groupedCart) {
      for (const item of groupedCart[productId]) {
        const url = new URL("https://my-product-api.tapis-webdev.workers.dev");
        url.searchParams.append("id", "1");
        url.searchParams.append("productID", item.ID);
        url.searchParams.append("color", item.selectedColor);
        url.searchParams.append("sizes", item.selectedSize);
        url.searchParams.append("quantity", item.quantity); // Include quantity in the request
        url.searchParams.append("action", "purchase");

        try {
          const response = await fetch(url);
          const data = await response.json();

          if (response.ok) {
            results.push({ ...item, message: data.message, stock: data.stock });
          } else {
            results.push({ ...item, message: data.message || "Error during purchase" });
          }
        } catch (error) {
          console.error(`Error during checkout for Product ID ${item.ID}:`, error);
          results.push({ ...item, message: "An error occurred during the checkout process." });
        }
      }
    }

    setResults(results);

   

    const formattedOrderItems = cart.map((item) => {
      return `${item.quantity} ${item.Name} ${item.selectedColor || 'No color'} ${item.selectedSize || 'No size'}`;
    }).join('\n'); // Join each line with a newline for better readability

    const updatedShippingInfo = {
      ...shippingInfo,
      orderId,
      orderItems: formattedOrderItems,
      orderTotal: formattedTotalPrice,
    };

    try {
      // Replace the URL below with your deployed Cloudflare Worker URL
      const response = await fetch('https://googlesheets.tapis-webdev.workers.dev/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedShippingInfo), // Assuming shippingInfo is already defined
        
      });
  
      // Parse the JSON response
      const result = await response.json();
      if (result.success) {
        setCart([]); // Clear the cart
      } else {
        console.error('Error saving data: ', result);
      }
    } catch (error) {
      console.error('Error saving data:', error);
    }
    sendEmailNotification(); 
    setIsProcessing(false); // Reset processing state after all requests are complete
    setIsConfirm(true);
  };

  useEffect(() => {
    document.body.classList.remove('no-scroll');
  }, []);
  const handleButton = (event) => {
    const selectedValue = event.target.value;
    setSelectedShippingMethod(selectedValue);
    setShippingInfo((prev) => ({
      ...prev,
      shippingMethod: selectedValue,
    }));
  }
    useEffect(() => {
      let regionFee = 0;
      let LBCregionFee = 0;
      if (selectedShippingMethod === 'GoGo Express') {
        // Get the shipping fee based on the selected region
        
    
        // Check if the region is part of Metro Manila (GMM) areas
        if (
          shippingInfo.region === 'Metro Manila' ||
          shippingInfo.region === 'Bulacan' ||
          shippingInfo.region === 'Cavite' ||
          shippingInfo.region === 'Laguna' ||
          shippingInfo.region === 'Rizal'
        ) {
          regionFee = 180; // GMM shipping fee
        } else if (regions["Luzon"].some(item => item.name === shippingInfo.region)) {
          regionFee = 200; // Luzon shipping fee
        } else if (regions["Visayas"].some(item => item.name === shippingInfo.region)) {
          regionFee = 250; // Visayas shipping fee
        } else if (regions["Mindanao"].some(item => item.name === shippingInfo.region)) {
          regionFee = 250; // Mindanao shipping fee
        } else if (regions["Special"].some(item => item.name === shippingInfo.region)) {
          regionFee = 250; // Special regions shipping fee
        }
    
        setShippingFee(regionFee);  // Set the shipping fee based on the region
        setLBCShippingFee(0);
      }
      else if(selectedShippingMethod === 'LBC')
      {
       
        if (
          shippingInfo.region === 'Metro Manila' ||
          shippingInfo.region === 'Bulacan' ||
          shippingInfo.region === 'Cavite' ||
          shippingInfo.region === 'Laguna' ||
          shippingInfo.region === 'Rizal'
        ) {
          LBCregionFee = 180; // GMM shipping fee
        } else if (regions["Luzon"].some(item => item.name === shippingInfo.region)) {
          LBCregionFee = 200; // Luzon shipping fee
        } else if (regions["Visayas"].some(item => item.name === shippingInfo.region)) {
          LBCregionFee = 250  ; // Visayas shipping fee
        } else if (regions["Mindanao"].some(item => item.name === shippingInfo.region)) {
          LBCregionFee = 250; // Mindanao shipping fee
        } else if (regions["Special"].some(item => item.name === shippingInfo.region)) {
          LBCregionFee = 250; // Special regions shipping fee
        }
        setLBCShippingFee(LBCregionFee); 
        setShippingFee(0); 
      }
      else {
        setShippingFee(0); 
        setLBCShippingFee(0);  // No shipping fee for other methods
      }
      
    }, [shippingInfo.region, selectedShippingMethod]);

  const handlePayment = ()=>
  {
    const dporderId = `TS-${uuidv4().slice(0, 8)}`.toUpperCase(); // Generate unique order ID
    setOrderId(dporderId);
    if (!shippingInfo.firstName || !shippingInfo.lastName || !shippingInfo.email || !shippingInfo.phone || !shippingInfo.address || !shippingInfo.postalCode || !shippingInfo.city || !shippingInfo.region) {
      setFormError('Please fill out all required fields.');
      return;
    }
    if (!shippingInfo.shippingMethod) {
      setFormError('Please select a shipping method.');
      return;
    }
    if (!shippingInfo.paymentMethod) {
      setFormError('Please select a payment method.');
      return;
    }
    setCheckout(false);
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(',')[1]; // Get the base64 data
        setShippingInfo((prevState) => ({
          ...prevState,
          image: base64String, // Store the base64 string in the state
          
        }));
      };
   
      reader.readAsDataURL(file);
    }
  };
  const handleReferenceChange = (e) => {
    const referenceNumber = e.target.value;
    setShippingInfo({
      ...shippingInfo,
      reference: referenceNumber
    });
  };

  const sendEmailNotification = () => {
    const OrderedItems = cart.map((item) => {
      return `${item.quantity} ${item.Name} ${item.selectedColor || 'No color'} ${item.selectedSize || 'No size'}`;
    }).join('\n'); // Join each line with a newline for better readability
    emailjs.send(
        "service_bdv89hs",  // Replace with your EmailJS service ID
        "template_qf8xf9k", // Replace with your EmailJS template ID
        {
          order_id: orderId,
          customer_name: `${shippingInfo.firstName} ${shippingInfo.lastName}`,
          customer_email: shippingInfo.email,
          customer_phone: shippingInfo.phone,
          shipping_address: `${shippingInfo.address}, ${shippingInfo.apartment}, ${shippingInfo.city}, ${shippingInfo.region}, ${shippingInfo.postalCode}, ${shippingInfo.country}`,
          order_items: OrderedItems,
          order_total: `${totalPrice}`,
          shipping_method: shippingInfo.shippingMethod,
          payment_method: shippingInfo.paymentMethod,
          order_status: shippingInfo.status,
          order_date: new Date().toLocaleString(),
        },
        "5IApz2OAO3rvvGiaY" // Replace with your EmailJS public key
    ).then(response => {
        console.log("Email sent successfully!", response);
    }).catch(error => {
        console.error("Error sending email:", error);
    });
};
  return (
    <div className="checkout-container">
      {cart.length === 0 ? (
        <div className='thankyoupage'>
          {isConfirm ? (<div className='checkout-confirm'><div className="container">
      <h1>Order {orderId}</h1>
      <h2>Thank you, {shippingInfo.firstName || "Customer"}!</h2>

      {/* Map Display */}
      <div className="map-container">
        <h3>Shipping address</h3>
        <p>{shippingInfo.address}, {shippingInfo.city}, {shippingInfo.region}</p>
        <div style={{ height: "200px", width: "100%" }}>
          <iframe
            title="Map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(shippingInfo.region)}&output=embed`}
          ></iframe>
        </div>
      </div>

      {/* Order Confirmation */}
      <div className="order-details">
        <h3>Your order is confirmed</h3>
        <p>
        Your order will be processed and shipped as soon possible. Once it’s on its way, we’ll send you a tracking number so you can follow your package’s journey to your doorstep. 
        </p>
        <p>
        If you have any questions or need assistance, feel free to reach out to us at tapisph444@gmail.com. We’re here to help!   
        </p>
        <p>
        Thank you for trusting us with your purchase. We hope you love your new Tapis items as much as we loved creating them for you.
        </p>
        <p>
        Love,<br></br>
        Tapis Team 
        </p>
  
        <p>
        P.S. Don’t forget to tag us on social media @tapisph when your order arrives – we’d love to see how you style it!
        </p>
      </div>

      {/* Order Details */}
      <div className="order-details">
        <h3>Order Details</h3>
        <div className="details-section">
          <div>
            <h4>Contact Information</h4>
            <p>
              {shippingInfo.firstName} {shippingInfo.lastName}
            </p>
            <p>{shippingInfo.email}</p>
            <p>{shippingInfo.phone}</p>
          </div>
          <div>
            <h4>Payment Method</h4>
            <p>{shippingInfo.paymentMethod}</p>
          </div>
        </div>
        
        <div className="details-section">
          <div>
            <h4>Shipping Address</h4>
            <p>{shippingInfo.address}</p>
            <p>{shippingInfo.phone}</p>
          </div>
          
        </div>
        <h4>Shipping Method</h4>
        <p>{shippingInfo.shippingMethod}</p>
      </div>

      {/* Footer */}
      <div className="checkout-footer">
        <p>Need Help? <a href="mailto:statsfxl@gmail.com" aria-label="Email" target="_blank" rel="noopener noreferrer">
          Contact Us</a> </p>
        <Link to={'/'}><button>Continue Shopping</button></Link>
      </div>
      <hr></hr>
      <PolicyFooter/>
    </div>
    
    </div>) : (<div><p>Your cart is empty. Please add items to proceed</p></div>)}
        </div>
      ) : (
        <form className="checkout-content" onSubmit={handleSubmit}>
          {checkout ? (
            <div className='shipping'>  {/* Left Column - Shipping Information */}
            <div className="shipping-details">
              {/* Error Message */}
           
          
              {/* Contact Information */}
              <section className="contact-info">
                <h2>Contact Information</h2>
                <label htmlFor="email">Email: </label>
                <input
                  type="email"
                  name="email"
                  value={shippingInfo.email}
                  onChange={handleChange}
                  required
                />
              </section>
  
              {/* Shipping Address */}
              <section className="shipping-address">
              <div className="form-group">
                  <label htmlFor="country">Country:</label>
                  <select
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  >               
                    <option value="Philippines">Philippines</option>
                    {/* Add other countries as needed */}
                  </select>
                </div>
                <div className="name-fields">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name:</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={shippingInfo.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
  
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name:</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={shippingInfo.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
  
                <div className="form-group">
                  <label htmlFor="address">Address: (Please don't forget to include your Barangay)</label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={shippingInfo.address}
                    onChange={handleChange}
                    required
                  />
                </div>
  
                <div className="form-group">
                  <label htmlFor="apartment">Apartment, suite, etc. (optional):</label>
                  <input
                    type="text"
                    id="apartment"
                    name="apartment"
                    value={shippingInfo.apartment}
                    onChange={handleChange}
                  />
                </div>
  
                <div className="form-group">
                  <label htmlFor="postalCode">Postal Code:</label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    value={shippingInfo.postalCode}
                    onChange={handleChange}
                    required
                  />
                </div>
  
                <div className="form-group">
                  <label htmlFor="city">City: <br></br></label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={shippingInfo.city}
                    onChange={handleChange}
                    required
                  />
                </div>
  
                <div className="form-group">
                  <label htmlFor="region">Region:</label>
                  <select name="region" 
                    value={shippingInfo.region} 
                    onChange={handleChange}
                    required
                  >
        <option value="" disabled>Select your region</option>
  {Object.keys(regions).map((regionCategory) => (
    <optgroup key={regionCategory} label={regionCategory}>
      {regions[regionCategory].map((province) => (
        <option key={province.name} value={province.name}>
          {province.name}
        </option>
      ))}
    </optgroup>
  ))}
</select>
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone (PH):</label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={shippingInfo.phone}
                    onChange={handlePhoneChange}
                    placeholder='e.g. +639123456789'
                    required
                  />
                  {phoneError && <p className="error-message" style={{color:'red'}}>{phoneError}</p>}
                </div>
  
               {/* Shipping Method */}
               <div className="form-group">
               <h2 className='h2Payment'>Shipping Method:</h2>
                  <label htmlFor="shippingMethod"></label>
                  <div className="button-group">
                    <button
                      type="button"
                      name="shippingMethod"
                      value="GoGo Express"
                      onClick={handleButton}
                      className={`shipping-button ${selectedShippingMethod === 'GoGo Express' ? 'active' : ''}`}
                    >
                    <span className="shipping-method1">GoGo Express</span>
                    <strong className="shipping-fee">{shippingFee === 0 ? '' : `₱${shippingFee}`}</strong>
                    </button>
                    <button
                      type="button"
                      name="shippingMethod"
                      value="LBC"
                      onClick={handleButton}
                      className={`shipping-button ${selectedShippingMethod === 'LBC' ? 'active' : ''}`}
                    >
                    <span className="shipping-method1">LBC</span><strong className="shipping-fee">{lbcShippingFee === 0 ? '' : `₱${lbcShippingFee}` }</strong>
                    </button>
                    <button
                      type="button"
                      name="shippingMethod"
                      value="Same-day delivery"
                      onClick={handleButton}
                      className={`shipping-button ${selectedShippingMethod === 'Same-day delivery' ? 'active' : ''}`}
                    >
                     <span className="shipping-method1">Same-day delivery</span> 
                    </button>
                    <button
                      type="button"
                      name="shippingMethod"
                      value="Store Pick-up"
                      onClick={handleButton}
                      className={`Same-day-delivery`}
                    >
                      <span className="shipping-method1">Store Pick-up</span>
                    </button>
                  </div>
                  {selectedShippingMethod === 'Same-day delivery' && (
    <p className='samedaynote'>*Once your order is complete, we offer same-day delivery within Metro Manila—shipping fees will apply.</p>
  )}
                </div>
                <div className="form-group">
                  <h2 className='h2Payment'>Payment Method:</h2>
    <label htmlFor="paymentMethod"></label>
    <div className="button-group">
      <button
        type="button"
        name="paymentMethod"
        value="BDO"
        onClick={handlePaymentMethod}
        className={`payment-button ${selectedPaymentMethod === 'BDO' ? 'active' : ''}`}
      >
      BDO
      </button>
      <button
        type="button"
        name="paymentMethod"
        value="Gcash"
        onClick={handlePaymentMethod}
        className={`payment-button ${selectedPaymentMethod === 'Gcash' ? 'active' : ''}`}
      >
       Gcash
      </button>
      <button
        type="button"
        name="paymentMethod"
        value="BPI"
        onClick={handlePaymentMethod}
        className={`payment-button ${selectedPaymentMethod === 'BPI' ? 'active' : ''}`}
      >
        BPI
      </button>
    </div>
  </div>
              </section>
            
              <button
                className={`submit-button`}
                onClick={handlePayment}
              >
              Continue to Payment
              </button>
              
            
              {formError && <p className="error-message">{formError}</p>}
              <div>
              <hr className='checkout-hr'></hr>
              <PolicyFooter/>
              </div>
            </div>
            
  
            {/* Right Column - Order Summary */}
            <div className="order-summary">
              <h2>Order Summary</h2>
              {cart.map((item, index) => (
                <div className='order-summary-details' key={index}>
            <div className="image-container">
            <img
              src={item.Images[item.selectedColor]}
              alt={item.Name}
              className="order-summary-item-image"
              loading="lazy"
            />
            <div className="quantity-badge">{item.quantity}</div>
              </div>
                  <div className="order-summary-item-details">
                    <h3>{item.Name}</h3>
                    <p> {item.selectedColor || 'No color selected'}</p>
                    <p> {item.selectedSize || 'No size selected'}</p>
                    
                  </div>
                  {item.SalePrice > 0 ? (
                      <div className="price-container">
                        <p className="sale-price">Price: {formatPrice(item.Price * item.quantity)} </p>
                        
                      </div>
                    ) : (
                      <p>Price: {formatPrice(item.Price * item.quantity)} </p>
                    )}
                </div>
              ))}
                <div className="shipping-fee">
                <p> Subtotal: ₱{formattedsubtotal}</p>
  {selectedShippingMethod === 'GoGo Express' ? (
    <p>Shipping Fee: ₱{shippingFee}</p>
  ) : selectedShippingMethod === 'LBC' ? (
    <p>Shipping Fee: ₱{lbcShippingFee}</p>
  ) : (
    <p></p>
  )}
</div>
  <div className="total-price">
    <h3>

     Total: ₱{formattedTotalPrice}
    </h3>
  </div>
            </div>
            </div>
          ) : (
           
            <div className='shipping1'>
            
            <div className='payment-details'>
            <h2>Total <span className="amount">₱{formattedTotalPrice}</span></h2>
      <p className="pending">Pending</p>
      {/*Gcash*/}
      {selectedPaymentMethod === 'Gcash' && (
      <div className="payment-method">
        <div>
        <p>Pay Using <strong>GCash</strong></p>
      </div>
    
      <div className="payment-details1">
      {/* QR Code */}
      <div className="qr-code">
        <p>Scan QR Code:</p>
        <img
          src="https://i.pinimg.com/736x/7b/2a/b7/7b2ab737b935f39b67ab8104a279669c.jpg"
          alt="GCash QR Code"
          className="qr-image"
        />
      </div>
        <div className="info">
          <p>Account Number:</p>
          <p>0945 789 5304</p>
        </div>
        <div className="info">
          <p>Account Name:</p>
          <p>Joycee Baluarte</p>
        </div>
        <div className="info">
          <p>ID:</p>
          <p>{orderId}</p>
        </div>
      </div>
    </div>
    )}
      {/*BDO*/}
      {selectedPaymentMethod === 'BDO' && (
      <div className="payment-method">
        <div>
        <p>Pay Using <strong>BDO</strong></p>
      <div className="payment-details1">
      {/* QR Code */}
      <div className="qr-code">
        <p>Scan QR Code:</p>
        <img
          src="https://i.pinimg.com/736x/fd/98/e9/fd98e90de33d7c60964ded3ed2c214ea.jpg"
          alt="BDO QR Code"
          className="qr-image"
        />
      </div>
        <div className="info">
          <p>Account Number:</p>
          <p>0108 6005 2737</p>
        </div>
        <div className="info">
          <p>Account Name:</p>
          <p>Joycee Baluarte</p>
        </div>
        <div className="info">
          <p>ID:</p>
          <p>{orderId}</p>
        </div>
      </div>
    </div>
    </div>
    )}
 {/*MAYA*/}
 {selectedPaymentMethod === 'BPI' && (
      <div className="payment-method">
        <div>
        <p>Pay Using <strong>BPI</strong></p>
      </div>
    
      <div className="payment-details1">
      {/* QR Code */}
      <div className="qr-code">
        <p>Scan QR Code:</p>
        <img
          src="https://i.pinimg.com/736x/9e/88/73/9e88735685c1c7241e3a064e7f1a7dc0.jpg"
          alt="BPI QR Code"
          className="qr-image"
        />
      </div>
        <div className="info">
          <p>Account Number:</p>
          <p>6269041318</p>
        </div>
        <div className="info">
        <p>Account Name:</p>
        <p>Joycee Baluarte</p>
        </div>
        <div className="info">
          <p>ID:</p>
          <p>{orderId}</p>
        </div>
      </div>
    </div>
    )}

      {/* Upload Proof */}
      <div className="upload-section">
        <label htmlFor="proof">Upload Proof of Payment</label>
        <input
          type="file"
          id="proof"
          accept="image/*"
          onChange={handleFileChange}
          className='referenceInput'
          required
        />
        {proof && <p>File uploaded: {proof.name}</p>}
        
      </div>

      {/* Reference Number */}
      <div className="reference-section">
        <label htmlFor="reference">Reference Number</label>
        <input
          type="text"
          id="reference"
          placeholder="Enter reference number"
          onChange={handleReferenceChange}
          required
          className='referenceInput'
        />
      </div>


      <p className="note">
       DO NOT SEND WITH MONEY CLIP OR MONEY PROTECT Payment
        must be completed within 24-hrs.
      </p>
            <button
                type="submit"
                className={`submit-button1 ${isProcessing ? 'disabled' : ''}`}
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : ' Submit Payment'}
              </button>
              <div><hr style={{marginTop:'40px'}}></hr>
              <PolicyFooter/></div>
            </div>
            <div className="order-summary">
              <h2>Order Summary</h2>
              {cart.map((item, index) => (
                <div className='order-summary-details' key={index}>
            <div className="image-container">
            <img
              src={item.Images[item.selectedColor]}
              alt={item.Name}
              className="order-summary-item-image"
              loading="lazy"
            />
            <div className="quantity-badge">{item.quantity}</div>
              </div>
                  <div className="order-summary-item-details">
                    <h3>{item.Name}</h3>
                    <p> {item.selectedColor || 'No color selected'}</p>
                    <p> {item.selectedSize || 'No size selected'}</p>
                    
                  </div>
                  {item.SalePrice > 0 ? (
                      <div className="price-container">
                        <p className="sale-price">Price: {formatPrice(item.Price * item.quantity)} </p>
                        
                      </div>
                    ) : (
                      <p>Price: {formatPrice(item.Price * item.quantity)} </p>
                    )}
                </div>
              ))}
     <div className="shipping-fee">
     <p> Subtotal: ₱{formattedsubtotal}</p>
  {selectedShippingMethod === 'GoGo Express' ? (
    <p>Shipping Fee: ₱{shippingFee}</p>
  ) : selectedShippingMethod === 'LBC' ? (
    <p>Shipping Fee: ₱{lbcShippingFee}</p>
  ) : (
    <p>Shipping Fee: ₱0</p>
  )}
</div>

  <div className="total-price">
    <h3>
    Total: ₱{formattedTotalPrice}
    </h3>
  </div>
            </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
}

export default Checkout;
