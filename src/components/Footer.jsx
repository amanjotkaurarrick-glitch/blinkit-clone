import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      
      <div className="footer-top">

        
        <div className="footer-links">
          <h3>Useful Links</h3>
          <div className="footer-links-grid">
            <div className="footer-column">
              <p><a href="#">Blog</a></p>
              <p><a href="#">Privacy</a></p>
              <p><a href="#">Terms</a></p>
              <p><a href="#">FAQs</a></p>
              <p><a href="#">Security</a></p>
              <p><a href="#">Contact</a></p>
            </div>
            <div className="footer-column">
              <p><a href="#">Partner</a></p>
              <p><a href="#">Franchise</a></p>
              <p><a href="#">Seller</a></p>
              <p><a href="#">Warehouse</a></p>
              <p><a href="#">Deliver</a></p>
              <p><a href="#">Resources</a></p>
            </div>
            <div className="footer-column">
              <p><a href="#">Recipes</a></p>
              <p><a href="#">Bistro</a></p>
              <p><a href="#">District</a></p>
              <p><a href="#">Blinkit Ambulance</a></p>
              <p><a href="#">Feeding India</a></p>
            </div>
          </div>
        </div>

        
        <div className="footer-links">
          <h3>Categories <a href="#" className="see-all">see all</a></h3>
          <div className="footer-links-grid">
            <div className="footer-column">
              <p><a href="#">Bath & Body</a></p>
              <p><a href="#">Beauty & Cosmetics</a></p>
              <p><a href="#">Health & Pharma</a></p>
              <p><a href="#">Atta, Rice & Dal</a></p>
              <p><a href="#">Bakery & Biscuits</a></p>
              <p><a href="#">Kitchenware & Appliances</a></p>
              <p><a href="#">Drinks & Juices</a></p>
              <p><a href="#">Sauces & Spreads</a></p>
              <p><a href="#">Home & Lifestyle</a></p>
              <p><a href="#">Stationery & Games</a></p>
              <p><a href="#">Rakhi Gifts</a></p>
            </div>
            <div className="footer-column">
              <p><a href="#">Hair</a></p>
              <p><a href="#">Feminine Hygiene</a></p>
              <p><a href="#">Sexual Wellness</a></p>
              <p><a href="#">Oil, Ghee & Masala</a></p>
              <p><a href="#">Dry Fruits & Cereals</a></p>
              <p><a href="#">Chips & Namkeen</a></p>
              <p><a href="#">Tea, Coffee & Milk Drinks</a></p>
              <p><a href="#">Paan Corner</a></p>
              <p><a href="#">Cleaners & Repellents</a></p>
              <p><a href="#">Print Store</a></p>
            </div>
            <div className="footer-column">
              <p><a href="#">Skin & Face</a></p>
              <p><a href="#">Baby Care</a></p>
              <p><a href="#">Vegetables & Fruits</a></p>
              <p><a href="#">Dairy, Bread & Eggs</a></p>
              <p><a href="#">Chicken, Meat & Fish</a></p>
              <p><a href="#">Sweets & Chocolates</a></p>
              <p><a href="#">Instant Food</a></p>
              <p><a href="#">Ice Creams & More</a></p>
              <p><a href="#">Electronics</a></p>
              <p><a href="#">E-Gift Cards</a></p>
            </div>
          </div>
        </div>

      </div>

      <hr className="footer-line" />

    
      <div className="footer-bottom">
        <p>© Blink Commerce Private Limited, 2016-2026</p>

        <div className="footer-right">
          <span className="download-text">Download App</span>
          <span className="app-badge">App Store</span>
          <span className="app-badge">Google Play</span>

         
        </div>
      </div>

      
      <p className="footer-disclaimer">
        "Blinkit" is owned & managed by "Blink Commerce Private Limited" and is not
        related to "GROFFR.COM".
      </p>

    </footer>
  );
}

export default Footer;