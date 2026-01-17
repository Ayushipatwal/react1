import React from "react";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Home from "./page/Home";
import About from "./page/About";
import Product from "./page/Product";
import Men from "./page/MEN";
import Women from "./page/Women";
import Kids from "./page/Kids";
import { Route, Routes } from "react-router-dom";
import Courses from "./page/Courses";
import Coursesdetail from "./page/Coursesdetail";

function App() {
  return (
    <div className="h-screen bg-black text-white">
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/about"
          element={<About />}
        />
        {/*  THAT IS CALLE DYNAMIC ROUTES  */}

        <Route
          path="/courses"
          element={<Courses />}
        />
        <Route
          path="/courses/:id"
          element={<Coursesdetail />}
        />

        {/* USE FOR NESTED ROUTES PRODUCT */}
        <Route
          path="/product"
          element={<Product />}>
          <Route
            path="men"
            element={<Men />}
          />
          <Route
            path="women"
            element={<Women />}
          />
          <Route
            path="Kids"
            element={<Kids />}
          />
          {/*  END HERE */}
        </Route>
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
