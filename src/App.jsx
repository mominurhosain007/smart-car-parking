import { BrowserRouter, Routes, Route } from "react-router-dom";

// Home Components
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Parking from "./components/Parking/Parking";
import Features from "./components/Features/Features";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

// Authentication
import Login from "./components/Authentication/Login/Login";
import Register from "./components/Authentication/Register/Register";


/* =========================================
   HOME PAGE
========================================= */

function Home() {
  return (
    <div className="app">

      <Navbar />

      <main>
        <Hero />

        <Parking />

        <Features />

        <About />

        <Contact />
      </main>

      <Footer />

    </div>
  );
}


/* =========================================
   APP
========================================= */

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Register */}
        <Route
          path="/register"
          element={<Register />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;