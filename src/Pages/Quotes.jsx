import React from 'react'
import { Link } from 'react-router-dom';
import Quote from '../Components/Quote';

import Testimonials from '../Components/Testimonials';
import Services from '../Components/Services';


const Quotes = () => {
  return (
    <div>
    <Quote />
    <Services />
    <Testimonials />
    </div>
  )
}

export default Quotes
