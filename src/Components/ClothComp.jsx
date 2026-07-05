import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleLike } from "../lib/Features/Likeslice"; // Make sure the import path is correct

function ClothComp({ product }) {
  const dispatch = useDispatch();
  const likedProducts = useSelector((state) => state.likes.likedProducts); // Get liked products from Redux state

  const isLiked = likedProducts.includes(product.id); // Check if this product is liked

  const handleLike = () => {
    dispatch(toggleLike(product.id)); // Dispatch action to toggle like state
  };

  const formatTitleForUrl = (title) => {
    if (!title) return ""; // Handle undefined title
    return title.replace(/\s+/g, "_");
  };

  return (
    <div className="image-card p-7">
      <div className="relative">
        <Link to={`/ProductDetail/${formatTitleForUrl(product.title)}`}>
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-[250px] h-[250px]"
          />
        </Link>
        {/* Like/Unlike button */}
        <img
          src={isLiked ? "Red Like.png" : "Like.png"} // Change image based on like state
          alt="Like icon"
          className="absolute top-2 right-6 w-8 h-8 cursor-pointer"
          onClick={handleLike} // Call handleLike function on click
        />
      </div>

      <div className="flex flex-col items-center font-semibold text-[20px]">
        <p>{product.name}</p>
        <div className="flex flex-row gap-2">
          <p>${product.price}</p>
          <p className="pl-5 pr-3 font-light">|</p>
          <p>{product.rating}</p>
          <img src="star.png" alt="star" className="w-4 h-4 mt-1" />
        </div>
      </div>
    </div>
  );
}

export default ClothComp;
