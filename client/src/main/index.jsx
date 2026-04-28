import Header from "../components/header";
import Footer from "../components/footer";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Shop from "../pages/Shop";
import About from "../pages/about";
import Cart from "../pages/cart";
import Checkout from "../pages/checkout";
import Contact from "../pages/contact";
import Login from "../pages/login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";


function Index() {
  return (
    <Router>
      <Header />

      <Routes>
      

        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile/:sessionId" element={<Profile />} />
      </Routes>

      <Footer />
    </Router>
    
  );
}

export default Index;