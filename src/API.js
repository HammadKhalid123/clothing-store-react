import { useState } from "react";

export const fetchProductsByCategory = async (category) => {
  try {
    const response = await fetch(`https://dummyjson.com/products/category/${category}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch products for category: ${category}`);
    }
    const data = await response.json();
    return data.products; // Sirf products array return karega
  } catch (error) {
    console.error(error);
    return [];
  }
};
// useState([])
let categories = []; // Global variable to store categories

// // Pehle async function run karke data store karega
// export const loadCategories = async () => {
//     try {
//         const response = await fetch("https://dummyjson.com/products/categories");
//         if (!response.ok) {
//             throw new Error("Failed to fetch categories");
//         }
//         const data = await response.json();
//         console.log("Data",data)
//         categories = data.map((cate) => cate.name); // Categories ko store kar lo
//         console.log("My Categories",categories) 
//     } catch (error) {
//         console.error("Error fetching categories:", error);
//     }
//     return categories
// };
export const fetchCategories = () => {
    return categories;
};