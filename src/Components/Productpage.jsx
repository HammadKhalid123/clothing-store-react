import React, { useState, useEffect } from "react";
import ClothComp from "./ClothComp";
import { useSelector, useDispatch } from "react-redux";
import Handleslider from "../Fetctdetailproduct";

function Productpage() {
  const products = useSelector((state) => state.products.product); 
  const categories = [...new Set(products.map((item) => item.category))];
  const [Productlist, setProductlist] = useState([]); 
  useEffect(() => {
    setProductlist(products);  // Sync state when Redux products update
  }, [products]); 
  
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;

  // Ensure Productlist exists before calculating indexes
  const totalPages = Productlist.length > 0 ? Math.ceil(Productlist.length / productsPerPage) : 1;
  
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = Productlist.slice(indexOfFirstProduct, indexOfLastProduct);

  // Previous Page Handler
  const prevPageHandler = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // Next Page Handler
  const nextPageHandler = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };// Runs whenever products change
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isexpand, setexpand] = useState(false);
  const [showprice, setprice] = useState(false);
  const [showfilter, setfilter] = useState(false);
  const [showbrand, setbrand] = useState(false);
  const [showcategorie, setcategorie] = useState(false);
  const [showsize, setsize] = useState(false);
  
  
  const showByCategory = (category) => {
    setProductlist(products.filter((item) => item.category === category.toLowerCase()));
  };
  const handleprice = () => {
    setprice(!showprice);
  };
  const handlefilter = () => {
    setfilter(!showfilter);
  };
  const handlebrand = () => {
    setbrand(!showbrand);
  };
  const handlecategorie = () => {
    setcategorie(!showcategorie);
  };
  const handlesize = () => {
    setsize(!showsize);
  };

  const handleexpand = () => {
    setexpand(!isexpand);
  };

  const Filters = ["Women", "Men", "Girls", "Babies"];

  const Brands = [
    "Victoria’s Secret",
    "Dior",
    "Gucci",
    "Fendi",
    "Prada",
    "Versace",
    "Dolce & Gabbana",
    "Chane",
  ];

  const Clothsize = ["Medium", "Large", "Plus Size", "Sexy Plus Size"];

  return (
    <div>
      <div className="pl-14 pr-[200px] py-14">
        <div className=" bg-[#6F6A42] text-white p-6">
          <h1 className="font-semibold text-[25px]">Ladies Top</h1>
          {isexpand
            ? "Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque reiciendis beatae, repellat quisquam cupiditate totam sunt hic fuga doloribus rem, adipisci quos harum animi magnam! Soluta velit ab modi quam."
            : "Lorem ipsum dolor sit amet consectetur adipisicing elit..."}
          <button onClick={handleexpand}>
            {" "}
            {isexpand ? "Read Less" : "Read More"}
          </button>
        </div>

        <div className=" py-10 ">
          <span>1-20</span>
          <span>Showing </span>
          <span>out of 2,356 Products</span>
        </div>

        <div className=" flex flex-row gap-5">
          <ul className="px-5 bg-gray-50 ">
            <li className="font-bold py-5">
              <span className="flex flex-row gap-[197px]">
                {" "}
                Prices
                <img src="Expand.png" alt="" onClick={handleprice} />
              </span>
              {showprice && (
                <div>
                  <div className="flex flex-row gap-20 pb-2 font-normal py-[2px]">
                    <p>Range</p>
                    <p>$120-$300</p>
                  </div>
                  <div className="w-[200px]">
                    <div className="relative h-2 bg-gray-300 rounded">
                      <div className="absolute left-7 w-32 h-2 bg-red-500 rounded"></div>
                    </div>
                  </div>
                </div>
              )}
            </li>
            <li className="font-bold py-5">
              <span className="flex flex-row gap-[197px]">
                {" "}
                Filters
                <img src="Expand.png" alt="" onClick={handlefilter} />
              </span>
              {showfilter && (
                <div>
                  {Filters.map((fil, index) => (
                    <div key={index} className="font-normal py-[2px]">
                      <input
                        type="checkbox"
                        name="filter"
                        id={`filter-${index}`}
                      />
                      <label htmlFor={`filter-${index}`}>{fil}</label>
                    </div>
                  ))}
                </div>
              )}
            </li>


            <li className="font-bold py-5">
              <span className="flex flex-row gap-[150px]">
                {" "}
                Categories
                <img src="Expand.png" alt="" onClick={handlecategorie} />
              </span>
              {showcategorie && (
                <div className="flex flex-col">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => showByCategory(category)}
                      className={`m-2 px-4 py-2 ${
                        selectedCategory === category
                          ? "bg-blue-500 text-white"
                          : "bg-gray-200"
                      }`}
                    >
                      {category.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}

              {/* <FetchProducts selectedCategory={selectedCategory} /> */}
              <Handleslider selectedCategory={selectedCategory} />
            </li>

            <li className="font-bold py-5">
              <span className="flex flex-row gap-[210px]">
                {" "}
                Size
                <img src="Expand.png" alt="" onClick={handlesize} />
              </span>
              {showsize && (
                <div>
                  {Clothsize.map((fil, index) => (
                    <div key={index} className="font-normal py-[2px]">
                      <input
                        type="checkbox"
                        name="filter"
                        id={`filter-${index}`}
                      />
                      <label htmlFor={`filter-${index}`}>{fil}</label>
                    </div>
                  ))}
                </div>
              )}
            </li>
          </ul>

          <div className="grid grid-cols-3 grid-rows-2 mt-[-25px]">
        {currentProducts.length === 0 ? (
          <p>Loading...</p>
        ) : (
          currentProducts.map((product) => (
            <ClothComp key={product.id} product={product} />
          ))
        )}
      </div>
        </div>

        <div className="flex gap-[16px] items-center m-auto justify-end mt-4">
        {/* Previous Button */}
        <button onClick={prevPageHandler} disabled={currentPage === 1}>
          <img src="Icon a.png" alt="Previous" className="w-[6px] h-[12px]" />
        </button>

        {/* Page Numbers */}
        {[...Array(totalPages)].map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className={`py-[3px] px-[12px] rounded-md cursor-pointer ${
              currentPage === index + 1 ? "bg-black text-white" : "bg-[#F6F6F6]"
            }`}
          >
            {index + 1}
          </div>
        ))}

        {/* Next Button */}
        <button onClick={nextPageHandler} disabled={currentPage === totalPages}>
          <img src="Icon.png" alt="Next" className="w-[6px] h-[12px]" />
        </button>
      </div>
      </div>
    </div>
  );
}

export default Productpage;
