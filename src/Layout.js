import React from "react";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import { useValidation } from "./Validation";

import { Link } from "react-router-dom";
function Layout({ children }) {
  const { user } = useValidation(); // ✅ Authentication check

  // ✅ Agar user login nahi hai to Login page pe bhej do
  if (!user) {
    return <Link to="/" />;
  }

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

export default Layout;
