// import React from 'react'
// import Login from './Components/Login';
// import Footer from './Components/Footer';
// import Navbar from './Components/Navbar';
// import About from './pages/About';
// import Card  from './pages/Card';
// import Contact from './pages/Contact';
// import Home from './pages/Home';
// import Product from './pages/Products';
// import {Route, Routes } from 'react-router-dom';
// import Registration from './Components/Registration';
// import SliderCart from './Components/SliderCart';


// function App() {
//   return (
//     <>

//     <div className="flex flex-col min-h-screen">
//         <Navbar />
//         <SliderCart/>
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/products" element={<Product />} />
//             <Route path="/card" element={<Card/>} />
//                <Route path="/contact" element={<Contact />} />
//                <Route path="/about" element={<About />} />   
//         <Route path="/register" element={<Registration/>} />
//         <Route path="/login" element={<Login />} />
//           </Routes>
//    <Footer />
   
//          </div> 
    

//     </>
  
//   )
// }

// export default App
// App.jsx
import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import SliderCart from './Components/SliderCart';

import Home from './pages/Home';
import Product from './pages/Products';
import Card from './pages/Card';
import Contact from './pages/Contact';
import About from './pages/About';
import Login from './Components/Login';
import Registration from './Components/Registration';

function App() {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <SliderCart />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Product />} />
          <Route path="/card" element={<Card />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<Registration />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </div>
  );
}

export default App;
