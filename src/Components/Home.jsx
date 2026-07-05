import { auth } from "../Firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Slidercomp from "./Slidercomp";
import ClothComp from "./ClothComp";
import { useSelector } from "react-redux";
import { useState } from "react";


function Home() {
  const categories = ["SALE", "HOT", "NEW ARRIVAL", "DAILY LOVER"];
  const [activeCategory, setActiveCategory] = useState("SALE");
  const [currentIndex, setCurrentIndex] = useState(0);
  const handleCategoryClick = (category, index) => {
    setActiveCategory(category);
    setCurrentIndex(index * 8);
  };
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const Productlist = useSelector((state) => state.products.product);
  console.log("This is Products", Productlist);

  const sliderlist = useSelector((state) => state.Sliderslice.sliderlist);
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        navigate("/"); // Redirect to home page if user is not authenticated
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  //For date

  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0"); 
  const day = String(today.getDate()).padStart(2, "0");
  const year = today.getFullYear();
  return (
    <div>
      <div class="flex flex-col md:flex-row items-center bg-[#EFE8C2] h-screen px-8 md:px-16">
        <div class="flex-1 text-left">
          <h1 class="text-4xl md:text-6xl font-bold text-[#5A5733] p-[15px] py-3">
            <span class="block mb-5">Uncover And</span>
            <span class="block mb-5">Cultivate Your</span>
            <span class="block">Distinctive Style</span>
          </h1>

          <p class="text-lg mt-7 mb-12 font-bold text-black p-[15px]">
            Lorem ipsum dolor sit amet consectetur. <br />
            Faucibus odio gravida amet Tells <br />
            adipiscing donec adipiscing dignissim.
          </p>
          <a href="/Productpage">
            <button class="mt-8 bg-[#5A5733] text-[#EFE8C2] rounded-2xl hover:bg-[#4E5034] px-10 py-5">
              EXPLORE NOW
            </button>
          </a>
        </div>
        <div class="flex-1 relative mt-8 md:mt-0">
          <div class="p-8 relative">
            <img
              src="HomeHeader.jpg"
              alt="Styled Outfit"
              class="rounded-[30px] w-full h-auto"
            />
          </div>
        </div>
      </div>
      <div>
        <div className=" m-5 items-center flex flex-col">
          <h1 className="font-semibold text-[50px] text-[#5A5733]">
            Best Selling
          </h1>
          <p>
            Get in on the trend with our curated selection of best-selling stle
          </p>
        </div>
        <div className="flex flex-col pb-5">
          {sliderlist.length === 0 ? (
            <p>Loading...</p>
          ) : (
            <Slidercomp products={Productlist.slice(8,30)} />
          )}
        </div>
      </div>

      <div className=" mt-10 items-center flex flex-col">
        <h1 className="font-semibold text-[50px] text-[#5A5733]">
          Best Arrival
        </h1>
        <ul className="flex flex-row gap-16 font-medium items-center text-[18px] mt-8">
        {categories.map((category, index) => (
          <li
            key={category}
            onClick={() => handleCategoryClick(category, index)}
            className={`cursor-pointer ${
              activeCategory === category ? "border-b-2 border-green-600" : ""
            }`}
          >
            {category}
          </li>
        ))}
      </ul>
      </div>
      <div className="p-[20px]">
        <div className="grid grid-cols-4 grid-rows-2 gap-4">
          {Productlist &&
            Productlist.slice(currentIndex, currentIndex + 8).map((product) => (
              <ClothComp key={product.id} product={product} />
            ))}
        </div>
      </div>
      <div className="bg-[#f5f2d0] flex justify-center items-center py-10 mt-10">
        <div className="flex flex-col md:flex-row items-center gap-20">
          <div className="relative">
            <img
              src="img10.webp"
              alt="Woman Fashion"
              className="rounded-lg w-[600px]"
            />
          </div>

          <div className=" pl-[200px]">
            <h2 className="text-[60px] text-gray-800">Exclusive Offer</h2>
            <p className="text-gray-600 mt-2 leading-9 font-semibold">
              Unlock the unlimited style upgrade with our exclusive offer.{" "}
              <br /> Enjoy savings of up to 40% off on your latest New Arrivals.
            </p>

            <div className="flex space-x-4 mt-5">
              <div className="bg-white px-5 pb-3  rounded-lg text-center shadow-md">
                <span className="text-[30px] font-bold text-green-700">
                  {month}
                </span>
                <p className="text-gray-500 text-xl">Month</p>
              </div>
              <div className="bg-white px-5  rounded-lg text-center shadow-md">
                <span className="text-[30px] font-bold text-green-700">
                  {day}
                </span>
                <p className="text-gray-500 text-xl">Day</p>
              </div>
              <div className="bg-white px-5  rounded-lg text-center shadow-md">
                <span className="text-[30px] font-bold text-green-700">
                  {year}
                </span>
                <p className="text-gray-500 text-xl">Year</p>
              </div>
            </div>

            <a href="/productPage">
              <button className="mt-5 bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800">
                SHOP NOW
              </button>
            </a>
          </div>
        </div>
      </div>

      <div>
        <div className=" m-20 items-center flex flex-col">
          <h1 className="font-semibold text-[50px] text-[#5A5733]">
            Cool & Trendy Clothes For You
          </h1>
          <p>
            Get in on the trend with our curated selection of best-selling stle
          </p>
        </div>

        <div className=" flex flex-row justify-center gap-5">
          <div>
            <img
              src="img4.jpg"
              alt=""
              className="h-[450px] w-[350px] object-cover"
            />
            <div className=" flex flex-col items-center gap-4 font-semibold">
              <h1 className="mt-4 text-[30px] text-[#5A5733]">Accessories </h1>
              <p>
                Lorem ipsum dolor sit amet <br /> consectetur. Mi enim a
                curabitur odio <br /> risus donec quis donec vel.
              </p>
            </div>
          </div>
          <div>
            <img
              src="img6.jpg"
              alt=""
              className="h-[450px] w-[350px] object-cover"
            />
            <div className=" flex flex-col items-center gap-4 font-semibold">
              <h1 className="mt-4 text-[30px] text-[#5A5733]">Accessories </h1>
              <p>
                Lorem ipsum dolor sit amet <br /> consectetur. Mi enim a
                curabitur odio <br /> risus donec quis donec vel.
              </p>
            </div>
          </div>
          <div>
            <img
              src="img7.jpg"
              alt=""
              className="h-[450px] w-[350px] object-cover"
            />
            <div className=" flex flex-col items-center gap-4 font-semibold">
              <h1 className="mt-4 text-[30px] text-[#5A5733]">Accessories </h1>
              <p>
                Lorem ipsum dolor sit amet <br /> consectetur. Mi enim a
                curabitur odio <br /> risus donec quis donec vel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
