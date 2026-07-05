import React from "react";
import { SlHandbag } from "react-icons/sl";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";

function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const location = useLocation();
  const [activeItem, setActiveItem] = useState("HOME"); // Initially "HOME" active hoga
  const [showFavourites, setShowFavourites] = useState(false); // State for toggling favourites
  const likedProducts = useSelector((state) => state.likes.likedProducts);
  const Productlist = useSelector((state) => state.products.product);
  
  const likedProductsdetail = Productlist.filter((product) =>
    likedProducts.includes(product.id)
  );

  const handlesearch = (e) => {
    const queryenter = e.target.value;
    
    setSearchQuery(queryenter);
    if (queryenter.trim() === "") {
      setFilteredProducts([]); // Clear suggestions if input is empty
    } else {
      const filtered = Productlist.filter((product) => 
        product.title.toLowerCase().includes(queryenter.toLowerCase())
      );
     
      setFilteredProducts(filtered);
    }
  };
  const toggleFavourites = () => {
    setShowFavourites(!showFavourites); // Toggle visibility
  };
  const handleItemClick = (item) => {
    setActiveItem(item); // Active item set karo
  };
  const formatTitleForUrl = (title) => {
    if (!title) return ""; // Handle undefined title
    return title.replace(/\s+/g, "_");
  };
  useEffect(() => {
    setShowFavourites(false);
  }, [location]);

  console.log("These are filtered",filteredProducts)
  return (
    <div>
      <div className="flex flex-row gap-[100px] justify-center pt-[40px] bg-[#EFE8C2]">
        <div className="flex flex-row items-center gap-[20px]">
          <h1 className="font-extrabold text-[30px] text-[#224F34]">LOGO</h1>
          <div className=" relative">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={handlesearch}
            className="border-2 border-[#224F34] rounded-[10px] w-[350px] py-2 text-[16px] focus:outline-none px-2"
          />
           
          {filteredProducts.length > 0 && (
            <div className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-lg shadow-md mt-1">
              <ul>
                {filteredProducts.map((product) => (
                  <li
                    key={product.id}
                    className="p-2 hover:bg-gray-100 cursor-pointer"
                  >
                    <Link to={`/ProductDetail/${formatTitleForUrl(product.title)}`}>
                      {product.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          </div>
        </div>
        <ul className="flex flex-row gap-16 font-medium items-center text-[18px] text-[#224F34]">
          <li>
            <Link
              to="/Home"
              onClick={() => handleItemClick("HOME")}
              className={
                activeItem === "HOME" ? "underline cursor-pointer" : ""
              }
            >
              HOME
            </Link>
          </li>
          <li>
            <Link
              to="/productpage"
              onClick={() => handleItemClick("SHOP")}
              className={
                activeItem === "SHOP" ? "underline cursor-pointer" : ""
              }
            >
              SHOP
            </Link>
          </li>

          <li>
            <button
              onClick={() => {
                handleItemClick("Favourites");
                toggleFavourites(); // ✅ Toggle Favourites Panel
              }}
              className={
                activeItem === "Favourites" ? "cursor-pointer" : ""
              }
            >
              FAVOURITES
            </button>
          </li>
          <li>
            <Link
              to="/Contact Us"
              onClick={() => handleItemClick("CONTACT")}
              className={
                activeItem === "CONTACT" ? "underline cursor-pointer" : ""
              }
            >
              CONTACT
            </Link>
          </li>
          <Link to="/ProductCart">
            <li className="scale-150">
              <SlHandbag />
            </li>
          </Link>
          
        </ul>
      </div>

      {showFavourites && (
        <div className="absolute top-20 right-72 bg-white shadow-2xl p-6 w-80 border border-gray-200 rounded-lg z-50 transform transition-all duration-300 ease-in-out">
          <h3 className="text-xl font-bold mb-4 text-gray-800">
            Liked Products
          </h3>

          {/* Check if no products are liked */}
          {likedProductsdetail.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No favourites yet.</p>
          ) : (
            <ul className="space-y-4">
              {likedProductsdetail.map((product) => (
                <li
                  key={product.id}
                  className="border-b border-gray-100 pb-4 last:border-b-0"
                >
                  <div className="flex items-center space-x-4">
                    <Link
                      to={`/ProductDetail/${formatTitleForUrl(product.title)}`}
                      className="hover:opacity-80 transition-opacity duration-200"
                    >
                      <div className="w-16 h-16 flex-shrink-0">
                        <img
                          src={product.images[0]}
                          alt={product.title}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1">
                      <p className="text-lg font-semibold text-gray-800">
                        {product.name}
                      </p>
                      <div className="flex items-center space-x-2">
                        <p className="text-gray-600">${product.price}</p>
                        <span className="text-gray-300">|</span>
                        <div className="flex items-center space-x-1">
                          <img src="star.png" alt="star" className="w-4 h-4" />
                          <p className="text-gray-600">{product.rating}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default Header;
