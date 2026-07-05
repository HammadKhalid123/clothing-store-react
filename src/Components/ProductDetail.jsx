import React, { useEffect, useState } from "react";
import Detailslider from "./Detailslider";
import { useParams } from "react-router-dom";
import {useSelector } from "react-redux";
import { useDispatch } from 'react-redux';
import { setcartProducts } from "../lib/Features/Cartslice";
import { FiCheckCircle } from "react-icons/fi";
function ProductDetail() {
  const params = useParams();  
  useEffect(()=>{
  window.scrollTo(0,0)
},[])
  // To get the title from the URL
  const [showAlert, setShowAlert] = useState(false);
  const Productlist = useSelector((state) => state.products.product);

  const formatTitleForUrl = (title) => {
    return title.replace(/\s+/g, '_');  // Replace spaces with underscores
  };
  var selectedProduct = Productlist.find(
    (item) => formatTitleForUrl(item.title) === params.id
  );
  console.log("Selected Product",selectedProduct)
  console.log("All Product",Productlist)
  // Agar sliderlist me nahi mila, to clothlist me find karein
  if (!selectedProduct) {
    selectedProduct = Productlist.find(
      (item) => formatTitleForUrl(item.title) === params.id
    );
  }
  const[mainImage,setMainImage] = useState(selectedProduct.images[0])
  const sizes = ["S", "M", "L", "XL"];
  const [activeTab, setActiveTab] = useState("details");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
 
    const dispatch = useDispatch();
  
    const handleAddToCart = () => {
      dispatch(setcartProducts(selectedProduct));
      setShowAlert(true);

        // ✅ 2 sec baad alert auto hide ho jayega
        setTimeout(() => {
            setShowAlert(false);
        }, 2000)
    };
  return (
    <div>
      <div className=" flex flex-row justify-around">
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-4">
          {selectedProduct.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Small ${index}`}
                className="w-[150px]  object-cover cursor-pointer border border-gray-300 rounded"
                 onClick={() => setMainImage(img)}  //Update the main image on click
              />
            ))}
          </div>

          <div>
            <img
              src={mainImage}
              alt="Main"
              className="w-[413px] h-[490px] object-cover border border-gray-500 rounded-lg"
            />
          </div>
        </div>
        {selectedProduct ? (
          <div className="flex flex-col gap-[32px] ">
            <div className="flex flex-col gap-[16px] mt-7">
              <div className="flex flex-col gap-[24px]">
                <h1 className="text-3xl font-semibold">{selectedProduct.title}</h1>{" "}
                {/* Dynamic Title */}
                <div className="flex flex-col gap-[16px]">
                  <p><strong>Brand Name:</strong> {selectedProduct.brand}</p> {/* Dynamic Brand Name */}
                  <p><strong>Sold By:</strong> Seller Name</p> {/* Dynamic Seller Name */}
                </div>
              </div>

              <div className="flex items-center gap-[10px]">
              <p className="tfont-semibold text-600">
              <strong>Rating</strong>⭐ {selectedProduct.rating}/5
            </p>
                <p>{selectedProduct.reviews.length} Reviews</p>
              </div>
              <div className="flex flex-row gap-5 items-center">
                <p className="text-[20px]">
                  <b>Rs: ${selectedProduct.price}</b> Dynamic Price
                </p>
                <p className="text-green-600 text-[20px] italic">
                  {selectedProduct.discountPercentage}% off
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <h1 className="text-lg font-bold">Select Size</h1>
                <p className="text-gray-500">Size Chart</p>
                { <div className="flex gap-4">
          {sizes.map((size) => (
            <div
              key={size}
              className="w-12 h-12 flex items-center justify-center rounded-full border border-gray-400 text-sm font-medium text-gray-700 hover:bg-gray-100 cursor-pointer"
            >
              {size}
            </div>
          ))}
        </div> }
              </div>

              <div className="flex flex-col gap-5">
                <p className="text-lg font-bold">Select Color</p>
                <div className="flex gap-[10px]">
                  {/* {selectedProduct.colors.map((color) => (
            <div
              key={color}
              className={`w-[32px] h-[32px] rounded-full ${color}`}></div>
          ))} */}
                </div>
              </div>

              <div>
              <p className="text-lg font-bold">Best Offers</p>
<p>Price after discount: ${(selectedProduct.price * (1 - selectedProduct.discountPercentage / 100)).toFixed(2)}</p>

              </div>
            </div>
            <div>
            {showAlert && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white text-black px-4 py-2 rounded-md flex items-center space-x-2 shadow-lg">
                    <FiCheckCircle size={30} className="text-green-500" />
                    <span>Product is added</span>
                </div>
            )}
              <button onClick={handleAddToCart}  className="border-2 border-black rounded-[5px] text-white bg-black px-4 py-[4px]">
                Add to Cart
              </button>
             
            </div>
          </div>
        ) : (
          <p>Product not found</p>
        )}
      </div>

      <div className="w-full max-w-4xl mx-auto mt-8 px-4">
        <div className="flex justify-between border-b">
          <button
            className={`pb-2 px-4 text-lg font-medium ${
              activeTab === "details"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
            onClick={() => handleTabChange("details")}
          >
            Product Details
          </button>
          <button
            className={`pb-2 px-4 text-lg font-medium ${
              activeTab === "specs"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
            onClick={() => handleTabChange("specs")}
          >
            Specification
          </button>
          <button
            className={`pb-2 px-4 text-lg font-medium ${
              activeTab === "reviews"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
            onClick={() => handleTabChange("reviews")}
          >
            Ratings & Reviews
          </button>
        </div>
        <div className="mt-6">
          {activeTab === "details" && (
            <div>
            <h2 className="text-xl font-semibold">{selectedProduct.title}</h2>
            <p className="text-gray-600 mt-2">{selectedProduct.description}</p>
        
            <h3 className="text-lg font-semibold mt-4">Category</h3>
            <p className="text-gray-600 mt-2">{selectedProduct.category}</p>
        
            <h3 className="text-lg font-semibold mt-4">Brand</h3>
            <p className="text-gray-600 mt-2">{selectedProduct.brand}</p>
        
            <h3 className="text-lg font-semibold mt-4">Dimensions</h3>
            <p className="text-gray-600 mt-2">
              Width: {selectedProduct.dimensions.width} inches <br />
              Height: {selectedProduct.dimensions.height} inches <br />
              Depth: {selectedProduct.dimensions.depth} inches
            </p>
        
            <h3 className="text-lg font-semibold mt-4">Warranty</h3>
            <p className="text-gray-600 mt-2">{selectedProduct.warrantyInformation}</p>
        
            <h3 className="text-lg font-semibold mt-4">Return Policy</h3>
            <p className="text-gray-600 mt-2">{selectedProduct.returnPolicy}</p>
          </div>
          )}

          {activeTab === "specs" && (
            <div>
              <h2 className="text-xl font-semibold">Specification</h2>
              <p className="text-gray-600 mt-2">
              Crafted for style and comfort, this premium check shirt is a must-have for every modern man. 
      Designed with high-quality fabric, it ensures durability and a smart look.
              </p>
              <div>
        <strong>Customer Reviews:</strong>  
        <ul className="list-disc ml-5">
          {selectedProduct.reviews.slice(0, 3).map((review, index) => (
            <li key={index} className="text-gray-600">
              "{review.comment}" – <span className="text-gray-800 font-semibold">{review.reviewerName}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="col-span-2 font-semibold text-lg text-gray-900 border-b pb-1 mt-4">🔧 Warranty & Shipping</div>
      <div><strong>Warranty:</strong> 3 Years</div>
      <div><strong>Shipping Time:</strong> Ships in 1 month</div>
      <div>
        <strong>Scan for More Info:</strong><br />
        <img src={selectedProduct.meta.qrCode} alt="QR Code" className="w-20 h-20 mt-2" />
      </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div>
              <h2 className="text-xl font-semibold">Ratings & Reviews</h2>
              <strong>Customer Reviews:</strong>  
        <ul className="list-disc ml-5">
          {selectedProduct.reviews.slice(0, 3).map((review, index) => (
            <li key={index} className="text-gray-600">
              "{review.comment}" – <span className="text-gray-800 font-semibold">{review.reviewerName}</span>
            </li>
          ))}
        </ul>
         <p className="tfont-semibold text-600">
              <strong>Rating</strong>⭐ {selectedProduct.rating}/5
            </p>
            </div>
          )}
        </div>
      </div>

      <div className="pl-10 flex flex-col gap-4 mt-10">
          <Detailslider products={Productlist.filter((item)=>item.category==selectedProduct.category)} />


      </div>
    </div>
  );
}

export default ProductDetail;
