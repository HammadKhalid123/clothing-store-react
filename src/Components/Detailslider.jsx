import React, { useRef, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { RxStarFilled } from "react-icons/rx";

function Detailslider({products}) {
  const sliderRef = useRef(null); // Create a ref for the slider
  const [isScrolling, setIsScrolling] = useState(false); // State to handle scroll

  const settings = {
    dots: true,           // To show navigation dots
    infinite: true,       // Infinite looping
    speed: 500,           // Transition speed
    slidesToShow: 4,      // Number of slides to show at a time
    slidesToScroll: 1,    // Number of slides to scroll at a time
    draggable: true,      // Enable dragging
    swipeToSlide: true,   // Enable swipe to slide
  };

  // Throttle wheel event to prevent multiple scroll actions
  const handleWheel = (e) => {
    if (isScrolling) return; // Ignore if already scrolling
    setIsScrolling(true);

    if (sliderRef.current) {
      if (e.deltaY < 0) {
        sliderRef.current.slickPrev(); // Move to previous slide
      } else {
        sliderRef.current.slickNext(); // Move to next slide
      }

      // Reset the scrolling state after 500ms (speed of transition)
      setTimeout(() => {
        setIsScrolling(false);
      }, 500); // Adjust the timeout based on the transition speed
    }
  };
    // if (!Array.isArray(products)) {
    //   // Agar product array nahi hai, toh usse object me convert karein (agar zaroorat ho toh)
    //   product = Object.values(product);
    // }
  return (
    <div className="relative" onWheel={handleWheel}> {/* Handle mouse wheel event */}
      <Slider ref={sliderRef} {...settings}>
        {products.map((d, index) => (
          <div key={index} className="image-card px-2">
            <div>
              <img
                src={d.thumbnail}
                alt={d.name}
                className="w-[250px] h-[250px]"
              />
            </div>
            <div className="flex flex-col items-center font-semibold mt-2">
              <p>{d.title}</p>
              <div className="flex flex-row gap-3 items-center">
                <p>{d.price}</p>
                <p>|</p>
                <p>{d.rating}</p>
                <RxStarFilled />
              </div>
              <div className="flex flex-row gap-3">
                <p>{d.Rs}</p>
                <p className="text-gray-500 line-through">Rs {Math.round(d.price / 0.7)}</p>
                <p className="text-green-600"> (30% off)</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default Detailslider;
