import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import { addToCart } from "../features/cart/cartSlice";
import { setSelectedCategory } from "../features/categories/categorySlice";
import { toast } from "react-toastify";

import home1 from "../assets/home1.jpg";
import home2 from "../assets/home2.jpg";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState([0, 1000]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const selectedCategory = useSelector(
    (state) => state.categories?.selectedCategory
  );

  // ✅ Get cart items at top level (React Hook rule)
  const cartItems = useSelector((state) => state.cart.items);

  // Updated Add to Cart handler with toast
  const handleAddToCart = (product) => {
    const exists = cartItems.find((i) => i.id === product.id);

    if (exists) {
      toast.info(`${product.title} is already in your cart`);
    } else {
      dispatch(addToCart(product));
      toast.success(`${product.title} added to cart`);
    }
  };

  const handleBuyNow = (product) => {
    dispatch(addToCart(product));
    navigate("/cart");
  };

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        const updated = data.map((product) => {
          let category = "";

          if (product.category === "electronics") category = "Electronics";
          else if (product.category === "jewelery") category = "Jewellery";
          else if (
            product.category === "men's clothing" ||
            product.category === "women's clothing"
          )
            category = "Fashion";
          else category = "Home Essentials";

          return {
            ...product,
            isNew: product.id % 3 === 0,
            onOffer: product.id % 4 === 0,
            category,
          };
        });

        const fakeHomeEssentials = [
          {
            id: 1001,
            title: "6 piece plastic box set",
            price: 49.99,
            description:
              "Keep your home organized with this 6-piece plastic box set! These versatile boxes are perfect for storing kitchen items, office supplies, toys, or any small essentials. Made from durable, lightweight plastic, they are easy to clean and stackable, helping you maximize space and reduce clutter. A practical and stylish addition to your home essentials collection.",
            image: home1,
            isNew: true,
            onOffer: false,
            category: "Home Essentials",
            rating: { rate: 4, count: 120 },
          },
          {
            id: 1002,
            title: "Wooden Chopping Board",
            price: 29.99,
            description: "Prepare your meals with ease on this durable wooden chopping board. Crafted from high-quality wood, it provides a sturdy and safe surface for cutting, slicing, and chopping all your favorite ingredients. Its natural wood finish adds a touch of elegance to your kitchen while being gentle on your knives. Perfect for everyday use and a must-have in every home.",
            image: home2,
            isNew: false,
            onOffer: true,
            category: "Home Essentials",
            rating: { rate: 4.5, count: 90 },
          },
        ];

        setProducts([...updated, ...fakeHomeEssentials]);
      });
  }, []);

  const categories = [
    "All Products",
    "Electronics",
    "Fashion",
    "Jewellery",
    "Home Essentials",
  ];

  const filteredProducts = products
    .filter((p) =>
      selectedCategory && selectedCategory !== "All Products"
        ? p.category === selectedCategory
        : true
    )
    .filter((p) => p.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((p) => p.price >= priceFilter[0] && p.price <= priceFilter[1])
    .filter((p) => p.rating?.rate >= ratingFilter);

  const FilterContent = () => (
    <>
      <input
        type="text"
        className="form-control search-input mb-3"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <h6>Categories</h6>

      <ul className="list-group category-list mb-4">
        {categories.map((cat) => (
          <li
            key={cat}
            className={`list-group-item ${
              selectedCategory === cat ||
              (!selectedCategory && cat === "All Products")
                ? "active"
                : ""
            }`}
            onClick={() => dispatch(setSelectedCategory(cat))}
          >
            {cat}
          </li>
        ))}
      </ul>

      <h6>Price Range</h6>

      <input
        type="range"
        min={0}
        max={1000}
        value={priceFilter[1]}
        className="form-range mb-2"
        onChange={(e) => setPriceFilter([0, Number(e.target.value)])}
      />

      <p>
        ${priceFilter[0]} - ${priceFilter[1]}
      </p>

      <h6>Minimum Rating</h6>

      <select
        className="form-select"
        value={ratingFilter}
        onChange={(e) => setRatingFilter(Number(e.target.value))}
      >
        <option value={0}>All Ratings</option>
        <option value={1}>1⭐ & up</option>
        <option value={2}>2⭐ & up</option>
        <option value={3}>3⭐ & up</option>
        <option value={4}>4⭐ & up</option>
        <option value={5}>5⭐</option>
      </select>
    </>
  );

  return (
    <div className="container page-content">
      <div className="row g-4">
        {/* Desktop Sidebar */}
        <div className="col-md-3 d-none d-md-block">
          <div className="filter-panel">
            <FilterContent />
          </div>
        </div>

        {/* Products Section */}
        <div className="col-12 col-md-9">
          {/* Mobile Filter Button */}
          <button
            className="btn btn-dark d-md-none mb-3"
            onClick={() => setShowFilters(true)}
          >
            Filters
          </button>

          <h3 className="mb-4">
            {selectedCategory ? selectedCategory : "All Products"}
          </h3>

          {/* Product Grid */}
          <div className="row g-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="col-6 col-md-4 col-lg-3">
                <ProductCard
                  product={product}
                  handleAddToCart={() => handleAddToCart(product)}
                  handleBuyNow={() => handleBuyNow(product)}
                />
              </div>
            ))}
          </div>

          {/* Recommended Section */}
          <div className="recommended mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold mb-0">Recommended for you</h5>
            </div>

            <div className="row g-4">
              {products.slice(0, 6).map((product) => (
                <div key={product.id} className="col-6 col-md-3">
                  <ProductCard
                    product={product}
                    handleAddToCart={() => handleAddToCart(product)}
                    handleBuyNow={() => handleBuyNow(product)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sliding Filter Panel */}
      <div
        className={`mobile-filter-overlay ${showFilters ? "show" : ""}`}
        onClick={() => setShowFilters(false)}
      />
      <div className={`mobile-filter-panel ${showFilters ? "open" : ""}`}>
        <div className="mobile-filter-header">
          <h5>Filters</h5>
          <button
            className="btn-close"
            onClick={() => setShowFilters(false)}
          ></button>
        </div>
        <div className="mobile-filter-body">
          <FilterContent />
        </div>
      </div>
    </div>
  );
};

export default ProductList;