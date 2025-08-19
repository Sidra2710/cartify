import React, { useState, useEffect } from "react";
import axios from "axios";
import "./styles.css";

const Home = ({ cart, setCart }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState(""); // State for search query
  const [filteredProducts, setFilteredProducts] = useState([]); // State for filtered products

  useEffect(() => {
    // Fetch all products initially
    axios
      .get("http://localhost:5000/products")
      .then((response) => {
        setProducts(response.data);
        setFilteredProducts(response.data); // Initialize filtered products
        // Extract unique categories
        const uniqueCategories = [
          ...new Set(response.data.map((product) => product.category)),
        ];
        setCategories(uniqueCategories);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "") {
      // Fetch all products if "All" is selected
      axios
        .get("http://localhost:5000/products")
        .then((response) => {
          setProducts(response.data);
          setFilteredProducts(response.data);
        })
        .catch((error) => console.error("Error fetching products:", error));
    } else {
      // Fetch products by category
      axios
        .get(`http://localhost:5000/products/category/${category}`)
        .then((response) => {
          setProducts(response.data);
          setFilteredProducts(response.data);
        })
        .catch((error) => console.error("Error fetching filtered products:", error));
    }
  };

  const handleSearchChange = (event) => {
    const query = event.target.value.toLowerCase();
    setSearchQuery(query);
    const filtered = products.filter((product) =>
      product.name.toLowerCase().includes(query)
    );
    setFilteredProducts(filtered);
  };

  return (
    <div className="product-list">

      <h2>Product List</h2>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        <label htmlFor="category-select">Filter by Category:</label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => handleCategoryChange(e.target.value)}
        >
          <option value="">All</option>
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <div className="product-card" key={index}>
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.category}</p>
                <button onClick={() => addToCart(product)}>Add to Cart</button>
              </div>
            </div>
          ))
        ) : (
          <p>No products available matching your search.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
