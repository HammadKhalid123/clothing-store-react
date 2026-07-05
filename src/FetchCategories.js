import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCategories } from "./lib/Features/CategoriesSlice";

const FetchCategories = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products/categories");
        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }
        const data = await response.json();
        
        // Sirf names extract karne ka tareeqa
        const categoryNames = data.map(category => category.name);
        
        dispatch(setCategories(categoryNames)); // Sirf names Redux store mein save karo
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, [dispatch]);

  return null; // Yeh component sirf data fetch karega, UI render nahi karega
};

export default FetchCategories;
