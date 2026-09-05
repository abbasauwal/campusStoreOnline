import NavBar from "./NavBar";
import "./ProjectPageStyle.css";
const ProductPage = ({ darkMode, setDarkMode }) => {
  return (
    <div className="everything">
      <NavBar darkMode={darkMode} setDarkMode={setDarkMode} />
      <form className="submitForm" type="submit">
        <input type="search" placeholder="Search for products" className="searchInput"/>
        <button type="submit" className="searchButton">Search</button>
      </form>
      <h1>All Products</h1>
      <p>Showing all products...</p>
      <div className="productBoxes">
        <div className="productBox">
          <div className="productIcon"></div>
          <p>Bags</p>
          <h5>AUN Tote Bag</h5>
          <h5>$12,500</h5>
        </div>
        <div className="productBox">
          <div className="productIcon"></div>
          <p>Bags</p>
          <h5>AUN Tote Bag</h5>
          <h5>$12,500</h5>
        </div>
        <div className="productBox">
          <div className="productIcon"></div>
          <p>Bags</p>
          <h5>AUN Tote Bag</h5>
          <h5>$12,500</h5>
        </div>
        <div className="productBox">
          <div className="productIcon"></div>
          <p>Bags</p>
          <h5>AUN Tote Bag</h5>
          <h5>$12,500</h5>
        </div>
        <div className="productBox">
          <div className="productIcon"></div>
          <p>Bags</p>
          <h5>AUN Tote Bag</h5>
          <h5>$12,500</h5>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
