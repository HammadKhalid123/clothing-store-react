import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setProductslider } from "./lib/Features/Sliderproduct";
import { fetchProductsByCategory } from "./API";

const Handleslider = ({ selectedCategory = "mens-shirts" }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await fetchProductsByCategory(selectedCategory);
      if (data) {
        dispatch(setProductslider(data)); 
      }
    };

    fetchProduct();
  }, [dispatch, selectedCategory]); // ✅ Ensure it updates when category changes

  return null;
};

export default Handleslider;
