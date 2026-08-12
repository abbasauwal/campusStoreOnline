import { useState } from "react";
import "./ShopCategoryStyle.css";

const categories = [
  "All",
  "Stationery",
  "Books",
  "Electronics",
  "Clothing",
  "Accessories",
  "Food & Drinks",
  "Others",
];

const ShopCategory = ({ darkMode, setDarkMode }) => {
  const [selected, setSelected] = useState("All");

  return (
    <>
      <div className="header">
        <h3 className="shop">Shop by Category</h3>
      </div>
      <div className="my-btns">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`thebtn ${selected === cat ? "selected" : "notSelected"}`}
          >
            {cat}
          </button>
        ))}
      </div>
    </>
  );
};

export default ShopCategory;
