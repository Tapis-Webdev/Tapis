import React, { useState, useEffect } from 'react';
import { useSwipeable } from 'react-swipeable';
import CartButtonPage from './CartButtonPage';
import Footer from './Footer';
import './SwipeBanner.css';

function SwipeBanner() {

  const [currentThumbnail, setCurrentThumbnail] = useState('');
  const [currentThumbnailIndex, setCurrentThumbnailIndex] = useState(0); // Set initial index to 0
  const [images, setImages] = useState([]);

  // Fetch images from the API
  useEffect(() => {
    fetch('https://my-product-api.tapis-webdev.workers.dev/swipebanner')
      .then((response) => response.json())
      .then((data) => {
        setImages(data.images);  // Update the state with the fetched images
        console.log('Fetched images:', data.images);  // Log the fetched images
      })
      .catch((error) => console.error('Error fetching images:', error));
  }, []); // Empty dependency array means it will run once on component mount

  // Handle thumbnail navigation
  const handlePreviousThumbnail = () => {
    setCurrentThumbnailIndex((prevIndex) =>
      prevIndex > 0 ? prevIndex - 1 : images.length - 1 // Wrap around to the last image
    );
  };

  const handleNextThumbnail = () => {
    setCurrentThumbnailIndex((prevIndex) =>
      prevIndex < images.length - 1 ? prevIndex + 1 : 0 // Loop back to the first image
    );
  };

  // Handle swipe navigation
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

  const handleThumbnailClick = (image) => {
    setCurrentThumbnail(image);
  };

  const handleDotClick = (index) => {
    setCurrentThumbnailIndex(index);
  };

  // Automatically change image every 3 seconds
  useEffect(() => {
    const intervalId = setInterval(() => {
      handleNextThumbnail();
    }, 2000);
  
    return () => clearInterval(intervalId);
  }, [handleNextThumbnail]); // Add dependency
  

  return (
    <div>
      <div className="banner-gallery" {...swipeHandlers}>
        {/* Thumbnail Gallery */}
        <div className="thumbnail-gallery1" style={{display:'none'}
        }>
          {images.length > 0 ? (
            images.map((thumbnail, index) => (
              <img
                key={index}
                src={thumbnail}
                alt={`Thumbnail ${index}`}
                className="thumbnail"
                onClick={() => handleThumbnailClick(thumbnail)}
              />
            ))
          ) : (
            <div>Loading...</div> // Show loading if images are still being fetched
          )}
        </div>

        {/* Main Image Display */}
        <button className="arrow-button left" onClick={handlePreviousThumbnail}></button>

        {/* Main Thumbnail Image */}
        <div className="banner-image">
          {images.length > 0 ? (
            <img 
              src={images[currentThumbnailIndex]}  // Always use currentThumbnailIndex to pick an image
              alt={`Thumbnail ${currentThumbnailIndex}`} 
              loading="lazy" 
            />
          ) : (
            <div>Loading...</div> // Show a placeholder while the image is loading
          )}
        </div>

        <button className="arrow-button right" onClick={handleNextThumbnail}></button>
      </div>

      {/* Thumbnail Dots (optional) */}
      {/* <div>
        <div className="thumbnail-dots">
          {images.length > 0 && images.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentThumbnailIndex ? 'active' : ''}`}
              onClick={() => handleDotClick(index)}
              aria-label={`Thumbnail ${index + 1}`}
            ></button>
          ))}
        </div>
      </div> */}
    </div>
  );
}

export default SwipeBanner;
