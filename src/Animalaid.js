import React from 'react'
import Footer from './Footer'
import './Animalaid.css'
function Animalaid() {
    return (
        <div>
            <div className="animal-aid-container">
            <img className="animalaidimg" src="https://i.pinimg.com/736x/1c/15/60/1c156052f698bc01b22119046688f39f.jpg" />
                   <br></br>
                   <br></br>
              <div className="animal-aid-text">
              <h2>Animal Support</h2>
                <p>As a lifelong dog mom, I’ve always believed in the power of compassion and care. That’s why I’m proud to share that Tapis has partnered with Pawssion Project, an organization dedicated to providing shelter, love, and care to dogs and cats in need. A portion of every purchase you make will go directly toward supporting their mission, helping these animals find safety, comfort, and forever homes.  
                </p>
                <p>
                For me, this partnership is deeply personal. My own furry babies have brought so much joy and love into my life, and I want to extend that same kindness to animals who need it most. Together, through your support, we can make a meaningful difference—one swimsuit at a time.  
</p>
                <p>
                Thank you for joining me in this journey to create not just beautiful swimwear, but a better world for our furry friends.
</p>
<p> <span style={{display:'flex',textAlign:'center'}}><span style={{whiteSpace: "pre"}}>- </span>J♡YCEE BAUTISTA
<br></br>
 The Maker, Tapis</span>
</p>
              </div>
            </div>
            <Footer/>
            </div>
  )
}

export default Animalaid