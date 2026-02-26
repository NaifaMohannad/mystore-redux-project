import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product, handleAddToCart, handleBuyNow }) => {
  const navigate = useNavigate();

  return (
    <div
      className="product-card-modern position-relative d-flex flex-column"
      onClick={() => navigate(`/products/${product.id}`)}
    >
      {/* Ribbon */}
      {product.isNew && (
        <div className="ribbon-wrapper">
          <div className="ribbon new">
            <span>New</span>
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

      {/* Image */}
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </div>

      {/* Info */}
      <div className="product-info p-3 d-flex flex-column flex-grow-1">
        <h6 className="product-title">{product.title}</h6>

        <p className="product-desc text-truncate">
          {product.description}
        </p>

        <div className="mt-auto">

          <p className="product-price">
            <strong>${product.price}</strong>
          </p>

          {product.rating && (
            <p className="product-rating">
              Rating: {product.rating.rate} ⭐ ({product.rating.count})
            </p>
          )}

          <div className="d-flex gap-2">

            <button
              className="btn btn-sm btn-add flex-fill"
              onClick={(e) => {
                e.stopPropagation();
                handleAddToCart(product);
              }}
            >
              Add to Cart
            </button>

            <button
              className="btn btn-sm btn-buy flex-fill"
              onClick={(e) => {
                e.stopPropagation();
                handleBuyNow(product);
              }}
            >
              Buy Now
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;