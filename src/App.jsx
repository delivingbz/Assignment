import { Route, Routes, BrowserRouter, Link } from "react-router-dom";

import Home from "./components/Pages/Home.jsx";
import About from "./components/Pages/About.jsx";
import Contact from "./components/Pages/Contact.jsx";
//import Navbar from "./components/shared/Navbar.jsx";

// import "./App.css";

function App() {
  return (
    <>
      <BrowserRouter>
        {/* <nav>
          <Navbar />
        </nav> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
