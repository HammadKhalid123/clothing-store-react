import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import store from "./store";  // Make sure this is the correct path to your store
import Login from "./Components/Login";
import Home from "./Components/Home";
import About from "./Components/About";
import Productpage from "./Components/Productpage";
import ProductDetail from "./Components/ProductDetail";
import Layout from "./Layout";
import FetchProducts from "./FetchProducts";
import Handleslider from "./Fetctdetailproduct"
import Cartpage from "./Components/Cartpage";
import FetchAllProducts from "./FetchAllcategories";
import FetchCategories from "./FetchCategories";
import Payment from "./Components/Payment";
import Signup from "./Components/Signup";
import { Validation } from "./Validation";
import Contact from "./Components/Contact";
function App() {
  // const params=useParams();
  return (
    <Provider store={store}>
      <Validation>
      <FetchAllProducts/>
      <FetchCategories/>
      <Handleslider/>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/Home" element={<Layout><Home /></Layout>} />
          <Route path="/About us" element={<Layout><About /></Layout>} />
          <Route path="/Productpage" element={<Layout><Productpage /></Layout>} />
          <Route path={"/Productdetail/:id"} element={<Layout><ProductDetail /></Layout>} />
          <Route path="/ProductCart" element={<Layout><Cartpage /></Layout>} />
          <Route path="/Payment" element={<Layout><Payment /></Layout>} />
          <Route path="/Contact Us" element={<Layout><Contact /></Layout>} />
        </Routes>
      </BrowserRouter>
      </Validation>
    </Provider>
  );
}

export default App;
