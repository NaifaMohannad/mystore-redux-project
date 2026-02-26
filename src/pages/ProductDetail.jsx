import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import ProductCard from "../components/ProductCard";
import { toast } from "react-toastify"; 

// Fake Home Essentials images
import home1 from "../assets/home1.jpg";
import home2 from "../assets/home2.jpg";

// Fake Home Essentials products
const fakeHomeEssentials = [
  {
    id: 1001,
    title: "6 piece plastic box set",
    price: 49.99,
    description: "Keep your home organized with this 6-piece plastic box set! These versatile boxes are perfect for storing kitchen items, office supplies, toys, or any small essentials. Made from durable, lightweight plastic, they are easy to clean and stackable, helping you maximize space and reduce clutter. A practical and stylish addition to your home essentials collection.",
    image: home1,
    isNew: true,
    onOffer: false,
    category: "Home Essentials",
  },
  {
    id: 1002,
    title: " Wooden Chopping Board",
    price: 29.99,
    description: "Prepare your meals with ease on this durable wooden chopping board. Crafted from high-quality wood, it provides a sturdy and safe surface for cutting, slicing, and chopping all your favorite ingredients. Its natural wood finish adds a touch of elegance to your kitchen while being gentle on your knives. Perfect for everyday use and a must-have in every home.",
    image: home2,
    isNew: false,
    onOffer: true,
    category: "Home Essentials",
  },
];

// Shuffle helper function
const shuffleArray = (arr) =>
  arr
    .map((v) => ({ value: v, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const cartItems = useSelector((state) => state.cart.items); 

  // Fetch product & all products
  useEffect(() => {
    if (location.state?.product) {
      setProduct(location.state.product);
      setLoading(false);
    } else {
      const fakeProduct = fakeHomeEssentials.find((p) => p.id.toString() === id);
      if (fakeProduct) {
        setProduct(fakeProduct);
        setLoading(false);
      } else {
        fetch(`https://fakestoreapi.com/products/${id}`)
          .then((res) => res.json())
          .then((data) => {
            const updated = {
              ...data,
              isNew: data.id % 3 === 0,
              onOffer: data.id % 4 === 0,
              category:
                data.category === "electronics"
                  ? "Electronics"
                  : data.category === "jewelery"
                  ? "Beauty Products"
                  : data.category.includes("men") || data.category.includes("women")
                  ? "Fashion"
                  : "Home Essentials",
            };
            setProduct(updated);
            setLoading(false);
          })
          .catch((err) => console.error(err));
      }
    }

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        const updated = data.map((product) => {
          let category = "";
          if (product.category === "electronics") category = "Electronics";
          else if (product.category === "jewelery") category = "Beauty Products";
          else if (
            product.category === "men's clothing" ||
            product.category === "women's clothing"
          )
            category = "Fashion";
          else category = "Home Essentials";

          return { ...product, category };
        });

        setAllProducts([...updated, ...fakeHomeEssentials]);
      })
      .catch((err) => console.error(err));
  }, [id, location.state]);

  if (loading) return <p className="text-center mt-5">Loading product...</p>;
  if (!product) return <p className="text-center mt-5">Product not found</p>;

  // ✅ Updated Add to Cart handler with toast
  const handleAdd = () => {
    const exists = cartItems.find((i) => i.id === product.id);
    if (exists) {
      toast.info(`${product.title} is already in your cart`);
    } else {
      dispatch(addToCart(product));
      toast.success(`${product.title} added to cart`);
    }
  };

  const handleBuyNow = () => {
    dispatch(addToCart(product));
    navigate("/cart");
  };

  const recommendedProducts = (() => {
    const sameCategory = allProducts.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    const otherCategory = allProducts.filter((p) => p.category !== product.category);
    return [
      ...shuffleArray(sameCategory).slice(0, 2),
      ...shuffleArray(otherCategory).slice(0, 2),
    ];
  })();

  return (
    <div className="container page-content my-4">
      <div className="row g-4">
        {/* Product Image */}
        <div className="col-md-6 text-center  product-image-container">
          {product.isNew && (
            <div className="ribbon-wrapper">
              <div className="ribbon new">
                <span>New Arrival</span>
              </div>
            </div>
          )}
          {product.onOffer && (
            <div className="ribbon-wrapper">
              <div className="ribbon offer">
                <span>Offer</span>
              </div>
            </div>
          )}
          <img
            src={product.image}
            alt={product.title}
            className="   product-detail-img"
          />
        </div>

        {/* Product Details */}
        <div className="col-md-6">
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <h4 className="text-success">${product.price}</h4>

          {product.rating && (
            <p>
              Rating: {product.rating.rate} ⭐ ({product.rating.count})
            </p>
          )}

          <div className="mt-4 d-flex gap-2 flex-wrap">
            <button className="btn btn-warning" onClick={handleAdd}>
              Add to Cart
            </button>
            <button className="btn btn-success" onClick={handleBuyNow}>
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Recommended Products Section */}
      {recommendedProducts.length > 0 && (
        <div className="recommended mt-5 position-relative">
          <h4>You Might Also Like</h4>

          {/* Left arrow */}
          <button
            className="arrow-left d-md-none"
            onClick={() => {
              const row = document.querySelector(".products-row");
              row.scrollBy({ left: -170, behavior: "smooth" });
            }}
          >
            &#8249;
          </button>

          {/* Right arrow */}
          <button
            className="arrow-right d-md-none"
            onClick={() => {
              const row = document.querySelector(".products-row");
              row.scrollBy({ left: 170, behavior: "smooth" });
            }}
          >
            &#8250;
          </button>

          <div className="products-row">
            {recommendedProducts.map((p) => (
              <div key={p.id} className="col-6 col-md-3">
                <ProductCard
                  product={p}
                  handleAddToCart={() => dispatch(addToCart(p))}
                  handleBuyNow={() => {
                    dispatch(addToCart(p));
                    navigate("/cart");
                  }}
                  handleCardClick={() =>
                    navigate(`/products/${p.id}`, { state: { product: p } })
                  }
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;