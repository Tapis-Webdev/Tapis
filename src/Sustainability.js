import React from 'react';
import Footer from './Footer';
import './Sustainability.css';

function Sustainability() {
  return (
    <>
      <div className="sustainability-container">
        <img 
          className="sustainabilityimgdesktop" 
          src="https://i.imgur.com/B8zohz5.jpeg" 
          alt="Sustainability Desktop"
        />
        <img 
          className="sustainabilityimgmobile" 
          src="https://i.imgur.com/XkecUSD.jpeg" 
          alt="Sustainability Mobile"
        />
        
        <main className="sustainability-text">
          <h2>Sustainability</h2>
          
          <p>
            At Tapis, our tagline "Rooted in Nature, Soulfully Designed" reflects our deep commitment to the planet and our Filipino heritage. Based in the Philippines, a country blessed with breathtaking natural beauty, we feel a profound responsibility to protect the environment that inspires us.
          </p>
          
          <p>
            We prioritize sustainable practices at every stage, from design to production, ensuring that our processes are as kind to the Earth as they are to you.
          </p>
          
          <p>
            By choosing Tapis, you’re not just investing in timeless, soulfully designed swimwear—you’re supporting a brand that values sustainability, ethical practices, and the preservation of our planet’s natural wonders. Together, let’s celebrate the beauty of nature while safeguarding it for generations to come.
          </p>
          
          <p style={{ textAlign: 'center', marginTop: '30px' }}>
            ꕥ Rooted in nature, soulfully designed ꕥ<br />
            — Tapis
          </p>
        </main>
      </div>
      <Footer />
    </>
  );
}

export default Sustainability;