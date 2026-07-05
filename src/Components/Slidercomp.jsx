import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleLike } from "../lib/Features/Likeslice";

function Slidercomp({ products }) {
  const sliderRef = useRef(null); // Create a ref for the slider
  const likedProducts = useSelector((state) => state.likes.likedProducts);
  const dispatch = useDispatch();

  const settings = {
    dots: true, // To show navigation dots
    infinite: true, // Infinite looping
    speed: 500, // Transition speed
    slidesToShow: 5, // Number of slides to show at a time
    slidesToScroll: 1, // Number of slides to scroll at a time
  };

  const handleLike = (id) => {
    dispatch(toggleLike(id)); // Dispatch action to toggle like state
  };

  const formatTitleForUrl = (title) => {
    return title.replace(/\s+/g, "_"); // Replace all spaces with underscores
  };

  return (
    <div className="relative">
      <Slider ref={sliderRef} {...settings}>
        {products.map((d, index) => {
          const isLiked = likedProducts.includes(d.id);
          console.log("THESE Are liked", isLiked);
          const producttitle = formatTitleForUrl(d.title);

          return (
            <div key={index} className="image-card px-6">
              <div className="flex justify-center">
                <Link to={`/ProductDetail/${producttitle}`}>
                  <img
                    src={d.images[0]}
                    alt={d.name}
                    className="w-[250px] h-[250px]"
                  />
                </Link>
               
              </div>
              <img src={isLiked ? "Red Like.png" : "Like.png"} 
              className="absolute top-1  w-8 h-8 cursor-pointer"   
              onClick={() => handleLike(d.id)}/>
              
              <div className="flex flex-col items-center font-semibold">
                <p>{d.title}</p>
                <div className="flex flex-row gap-3">
                  <p>{d.price}</p>
                  <p>|</p>
                  <p>{d.rating}</p>
                  <img src="star.png" alt="star" className="w-4 h-4 mt-1" />
                </div>
              </div>
            </div>
          );
        })}
      </Slider>

      {/* Left Arrow */}
      <img
        src="Icon a.png" // Replace with your left arrow image path
        alt="Previous"
        onClick={() => sliderRef.current.slickPrev()}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 h-5 cursor-pointer w-5"
      />

      {/* Right Arrow */}
      <img
        src="Icon.png" // Replace with your right arrow image path
        alt="Next"
        onClick={() => sliderRef.current.slickNext()}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 w-5 h-5 cursor-pointer"
      />
    </div>
  );
}

export default Slidercomp;
