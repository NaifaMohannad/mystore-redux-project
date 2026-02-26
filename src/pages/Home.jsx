import React, { useEffect, useState } from "react";
import Carousel from "../components/Carousel";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { setSelectedCategory } from "../features/categories/categorySlice";
import { toast } from "react-toastify";

import electronics from "../assets/electronics.jpg";
import fashion from "../assets/fashion.jpg";
import homeappliences from "../assets/homeappliences.jpg";
import ornaments from "../assets/ornaments.jpg";

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=8")
      .then((res) => res.json())
      .then((data) => {
        const updated = data.map((product) => ({
          ...product,
          isNew: product.id % 3 === 0,
          onOffer: product.id % 4 === 0,
        }));
        setFeaturedProducts(updated);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const buyNowHandler = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.title} added to cart`);
    navigate("/cart");
  };

  const handleAddToCartWithToast = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.title} added to cart`);
  };

  const offers = [
    {
      title: "Electronics Sale",
      description: "Up to 50% Off on Gadgets",
      image: electronics,
      category: "Electronics",
    },
    {
      title: "Trending Fashion",
      description: "Latest Styles at Best Prices",
      image: fashion,
      category: "Fashion",
    },
    {
      title: "Home Essentials",
      description: "Everything for Your Home Needs",
      image: homeappliences,
      category: "Home Essentials",
    },
    {
      title: "Ornaments",
      description: "Born to Shine",
      image: ornaments,
      category: "Jewellery",
    },
  ];

  const handleCategoryClick = (category) => {
    dispatch(setSelectedCategory(category));
    navigate("/products");
  };

  return (
    <div>
      <Carousel />

      {/* Category Cards with modern background */}
      <div
        className="container-fluid py-4"
        style={{
          marginTop: 0,
          paddingTop: 20,
          backgroundColor: "#fff7e6", 
          
        }}
      >
        <div className="row g-4">
          {offers.map((offer, index) => (
            <div key={index} className="col-12 col-sm-6 col-lg-3">
              <div
                className="offer-card-modern"
                style={{ cursor: "pointer" }}
                onClick={() => handleCategoryClick(offer.category)}
              >
                <img src={offer.image} alt={offer.title} />
                <div className="offer-overlay">
                  <h5>{offer.title}</h5>
                  <p>{offer.description}</p>
                  <button
                    className="btn btn-warning btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCategoryClick(offer.category);
                    }}
                  >
                    Shop Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Featured Products */}
      <div className="container mb-5">
        <h3 className="mb-4">Featured Products</h3>
        <div className="row g-4">
          {featuredProducts.length === 0 ? (
            <p>Loading products...</p>
          ) : (
            featuredProducts.map((product) => (
              <div key={product.id} className="col-6 col-md-3">
                <ProductCard
                  product={product}
                  handleAddToCart={() => handleAddToCartWithToast(product)}
                  handleBuyNow={(p) => buyNowHandler(p)}
                  handleCardClick={(p) =>
                    navigate(`/products/${p.id}`, { state: { product: p } })
                  }
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;