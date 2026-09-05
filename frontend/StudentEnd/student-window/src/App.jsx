import NavBar from "./Components/NavBar";
import Hero from "./Components/Hero";
import { useState } from "react";
import { useEffect } from "react";
import "./App.css";
import FeaturedProducts from "./Components/FeaturedProducts";
import ShopCategory from "./Components/ShopCategory";
import StoreStatus from "./Components/StoreStatus";
import ProductPage from "./Components/ProductPage";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function Home({ darkMode, setDarkMode }) {
  return (
    <div className={darkMode ? "dark-mode" : "light-mode"}>
      <NavBar darkMode={darkMode} setDarkMode={setDarkMode} />
      <br></br>
      <Hero darkMode={darkMode} setDarkMode={setDarkMode} />
      <br></br>
      <StoreStatus darkMode={darkMode} setDarkMode={setDarkMode} />
      <br></br>
      <ShopCategory darkMode={darkMode} setDarkMode={setDarkMode} />
      <br></br>
      <FeaturedProducts darkMode={darkMode} setDarkMode={setDarkMode} />
    </div>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home darkMode={darkMode} setDarkMode={setDarkMode} />}
        />
        <Route
          path="/products"
          element={
            <ProductPage darkMode={darkMode} setDarkMode={setDarkMode} />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
