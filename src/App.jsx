import { GlobalStyles } from "./styles/GlobalStyles";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Computers from "./pages/Computers";
import Phones from "./pages/Phones";
import Services from "./pages/Services";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <GlobalStyles />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/computers" element={<Computers />} />
        <Route path="/phones" element={<Phones />} />
        <Route path="/services" element={<Services />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;