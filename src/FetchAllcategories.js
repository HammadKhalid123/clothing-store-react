import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { setProducts } from "./lib/Features/Productslice"; // Import your Redux action

const FetchAllProducts = () => {
  const dispatch = useDispatch(); // Redux dispatch function

  // useEffect inside the fetchProducts function
  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        console.log("This is a running aa",data.products);
        dispatch(setProducts(data.products)); // Dispatch the products to the Redux store
      
      } catch (error) {
        console.error("Catch is running:", error);
      }
    };
    getProducts(); // Fetch products when the component mounts
  }, [dispatch]); // Only rerun this effect if dispatch changes (it rarely does)
};

export default FetchAllProducts;
