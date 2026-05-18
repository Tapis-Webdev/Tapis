import React, { useEffect, useState } from "react";
import Footer from "./Footer";
import "./AboutUs.css";

export default function AboutUs() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://my-product-api.tapis-webdev.workers.dev/aboutusfetch")
      .then((res) => res.json())
      .then(setData)
      .catch((err) => console.error("Failed to load About Us data", err));
     console.log(data)
  }, []);

  if (!data) return <div className="loading-screen"></div>;

  return (
    <div>
      <div className="about-us-container">
        <img className="Thebrandimgdesktop" src={data.theBrand.images.desktop} />
        <img className="Thebrandimg" src={data.theBrand.images.mobile} />
        <div className="about-us-text">
          <h2>{data.theBrand.title}</h2>
          {data.theBrand.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          <div className="thepurpose">
            <div className="thepurposeimgdiv">
               <img className="Thebrandimgdesktop" src={data.thePurpose.images[0]} />
              {data.thePurpose.images
              .filter((_, i) => i !== 0)
              .map((src, i) => (
                <img key={i} className="thepurposeimg" src={src} />
              ))}
            </div>
            <div className="thepurposetxt">
              <h2>{data.thePurpose.title}</h2>
              {data.thePurpose.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <img className="Themakerimgdesktop" src={data.meetTheMaker.images.desktop} />
          <img className="Themakerimg" src={data.meetTheMaker.images.mobile} />
          <div className="meetthemakertxt">
            <h2>{data.meetTheMaker.title}</h2>
            {data.meetTheMaker.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>


   <div className='icons'>
    <div className="icon-item"> <img style={{backgroundColor:'#2b3422'}} src='https://i.pinimg.com/736x/ed/2f/3f/ed2f3f202c6889944148a8194d4e16ee.jpg'/> <p className='icons-text'>MADE IN THE <br></br>PHILIPPINES</p> </div>
    <div className="icon-item"> <img style={{backgroundColor:'#2b3422'}} src='https://i.pinimg.com/736x/31/f0/95/31f095e25889fa24e905650060f80dbe.jpg'/> <p className='icons-text'>SUSTAINABLE<br></br>ㅤ</p> </div>
    <div className="icon-item"> <img style={{backgroundColor:'#2b3422'}} src='https://i.pinimg.com/736x/3a/f7/15/3af715f9e4f3dc2396ce423cd7530af2.jpg'/> <p className='icons-text'>MADE TO <br></br>LAST</p> </div>
    <div className="icon-item"> <img style={{backgroundColor:'#2b3422'}} src='https://i.pinimg.com/736x/ff/7a/07/ff7a0744db9ec6ad9051042afd0fc353.jpg'/> <p className='icons-text'>ETHICAL <br></br> PRODUCTION</p></div>
      </div>
      <Footer />
    </div>
  );
}