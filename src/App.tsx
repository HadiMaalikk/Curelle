import { Routes, Route } from "react-router-dom";
import ScrollTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Hero from "./pages/Hero";
import Products from "./pages/Products.tsx";

const App = () => {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <ScrollTop />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/resume" element={<Products />} />
      </Routes>
    </div>
  );
};

export default App;
