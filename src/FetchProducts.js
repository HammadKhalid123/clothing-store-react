// import { useEffect } from "react";
// import { fetchProductsByCategory } from "./API";
// import { useDispatch } from "react-redux";
// import { setProducts } from "./lib/Features/Productslice";
// import Handlecategories from "./FetchAllcategories";
// const FetchProducts = ({ selectedCategory = "tops" }) => {
//     const categories = Handlecategories(); // API se categories le raha hai
//     const dispatch = useDispatch();

//     useEffect(() => {
//         if (!categories || categories.length === 0){
//             console.log("Function is return from here");
//             return;
//         };
//         console.log(categories)

//         const fetchalldata = async () => {
//             try {
//                 const allProducts = await Promise.all(
//                     categories.map(async (category) => {
//                         const products = await fetchProductsByCategory(category);
//                         return { category: category.name, products };
//                     })
//                 );

//                 console.log("This is all products", allProducts);
//                 dispatch(setProducts(allProducts.flat()));
//             } catch (error) {
//                 console.error("Error from fetchAlldata", error);
//             }
//         };

//         // const fetchcategoryData = async () => {

//         //    try {
//         //     if(selectedCategory){
//         //     const data = await fetchProductsByCategory(selectedCategory); // Default: tops
//         //     if (data) {
//         //         dispatch(setProducts(data)); // Redux store update karega
//         //     }
//         // }
//         //    } catch (error) {
//         //      console.error("Error fetching category products:", error)
//         //    }

//         // };
//         if (!selectedCategory) {
//             fetchalldata();
//          }

//     }, [selectedCategory, dispatch,categories]); // Jab bhi category change ho, data fetch ho

//      return null// UI render nahi karna, sirf Redux update karna hai
// };

// export default FetchProducts;

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "./lib/Features/Productslice";

const FetchProducts = ({ selectedCategory }) => {
  const dispatch = useDispatch();
  const allProducts = useSelector((state) => state.product.Productlist); // Assuming you store all products in `allProducts`

  useEffect(() => {
    const fetchFilteredProducts = () => {
      if (!selectedCategory) {
        // If no category is selected, show all products
        dispatch(setProducts(allProducts));
      } else {
        // Filter products by category
        const filteredProducts = allProducts.filter(product =>
          product.category === selectedCategory
        );
        dispatch(setProducts(filteredProducts));
      }
    };

    fetchFilteredProducts();
  }, [selectedCategory, allProducts, dispatch]);

  return null;
};

export default FetchProducts;
