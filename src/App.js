import React from 'react'
import { HashRouter, Routes, Route   } from 'react-router-dom';
import Footer from './Components/Footer';
import Header from './Components/Header';
import Project from './Components/Project';
import Blog from './Components/Blog';
import Aboutus from './Components/Aboutus'; 

import Home from './Pages/Home'
import Quotes from './Pages/Quotes';
import About from './Pages/About';
import Service from './Pages/Service';
import Testimonail from './Pages/Testimonial';
import Team from './Pages/Team';
import Contact from './Pages/Contact';

const App = () => {
  return (
      
    <HashRouter>
     <Header />
          <Routes>
             <Route path="/" element={<Home />} /> 
              <Route path="/Quotes" element={<Quotes />} /> 
              <Route path="/About" element={<About />} /> 
              <Route path="/Service" element={<Service />} /> 
              <Route path="/Testimonail" element={<Testimonail />} /> 
              <Route path="/Team" element={<Team />} /> 
              <Route path="/Contact" element={<Contact />} /> 
          </Routes>

      <Blog />
      <Project />
      <Footer />
    </HashRouter>
  )
}

export default App
