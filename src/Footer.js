import React from "react";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaLinkedin, FaEnvelope, FaTiktok } from "react-icons/fa"; // Import icons
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div>
     <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-section">
          <h4 className="footer-heading">ABOUT</h4>
          <ul className="footer-list">
           {/* <li> <a href="https://sites.google.com/view/tapisph/how we work/" style={{textDecoration:"none", color:"#000000a8"}} target="_blank" rel="noopener noreferrer"> 
           HOW WE WORK</a></li> */}
              <li>
            <Link style={{textDecoration:"none", color:"#f5f0e6"}} to='/howwework'   onClick={(e) => {e.preventDefault(); window.location.href = "/howwework"}}>HOW WE WORK</Link>
            </li>
           {/* <li> <a href="https://sites.google.com/view/tapisph/Animal Aid/" style={{textDecoration:"none", color:"#000000a8"}} target="_blank" rel="noopener noreferrer"> 
           ANIMAL SUPPORT</a></li> */}
           <li>
           <Link style={{textDecoration:"none", color:"#f5f0e6"}} to='/animalaid' onClick={(e) => {e.preventDefault(); window.location.href = "/animalaid"}} >ANIMAL SUPPORT</Link>
           </li>
           {/* <li> <a href="https://sites.google.com/view/tapisph/Sustainability/" style={{textDecoration:"none", color:"#000000a8"}} target="_blank" rel="noopener noreferrer"> 
           SUSTAINABILITY</a></li> */}
           <li>
           <Link style={{textDecoration:"none", color:"#f5f0e6"}} to='/sustainability' onClick={(e) => {e.preventDefault(); window.location.href = "/sustainability"}}>SUSTAINABILITY</Link>
           </li>
          </ul>
        </div>

        {/* Services Section */}
        <div className="footer-section">
          <h4 className="footer-heading">SERVICES</h4>
          <ul className="footer-list">
          <li>  <Link style={{textDecoration:"none", color:"#f5f0e6"}} to='/faqspage' onClick={(e) => {e.preventDefault(); window.location.href = "/faqspage"}}>FAQS</Link></li>
          <li>
           <Link style={{textDecoration:"none", color:"#f5f0e6"}} to='/privacypolicy' onClick={(e) => {e.preventDefault(); window.location.href = "/privacypolicy"}} >PRIVACY POLICY</Link>
           </li>
           <li>
           <Link style={{textDecoration:"none", color:"#f5f0e6"}} to='/termofservice' onClick={(e) => {e.preventDefault(); window.location.href = "/termofservice"}}>TERMS OF SERVICE</Link>
           </li>
           <li>
           <Link style={{textDecoration:"none", color:"#f5f0e6"}} to='/returnpolicy' onClick={(e) => {e.preventDefault(); window.location.href = "/returnpolicy"}}>RETURN AND EXCHANGE POLICY</Link>
           </li>
          </ul>
        </div>

        {/* Connect Section */}
        <div className="footer-section">
          <h4 className="footer-heading">CONNECT</h4>
          <div className="footer-connect-links">
            <a href="https://www.facebook.com/tapisph444" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF className="connect-icon" />
            </a>
            <a href="https://www.instagram.com/tapisph/" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="connect-icon" />
            </a>
            <a href="https://www.threads.net/@tapisph?igshid=NTc4MTIwNjQ2YQ%3D%3D" target="_blank" rel="noopener noreferrer" aria-label="Threads" style={{marginTop:'-2px'}}>
            <div className="connect-icon"> <span className="fa-brands fa-threads"/></div>
            </a>
            <a href="mailto:tapisph444@gmail.com" aria-label="Email" target="_blank" rel="noopener noreferrer">
              <FaEnvelope className="connect-icon" />
            </a>
          </div>
        </div>
      </div>
      </footer>
    <div className="footer-copyright">
    <p>
      Copyright &copy; 2025 - <span>TAPIS</span>
    </p>
  </div>
  </div>
  );
};

export default Footer;
