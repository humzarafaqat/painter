import React from 'react'
import { Link } from 'react-router-dom';
import Aboutus from '../Components/Aboutus';
import Services from '../Components/Services';
import Quote from '../Components/Quote';
import Dedicated from '../Components/Dedicated';
import Testimonials from '../Components/Testimonials';

const Home = () => {
  return (
    <div>
          <div className="container-fluid bg-primary py-5 bg-hero" >
        <div className="container py-5">
            <div className="row justify-content-start">
                <div className="col-lg-8 text-center text-lg-start">
                    <h1 className="display-1 text-dark">We Bring Your Home To Lively Colors</h1>
                    <p className="fs-4 text-dark mb-4">Nonumy diam dolores est ipsum diam amet lorem clita clita sit eirmod duo clita dolore dolor ut diam diam justo sed est</p>
                    <div className="pt-2">
                        <Link to="/Quotes" className="btn btn-secondary rounded-pill py-md-3 px-md-5 mx-2">Get A Quote</Link>
                        <Link to="/#" className="btn btn-outline-secondary rounded-pill py-md-3 px-md-5 mx-2">Contact Us</Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
     <Aboutus />
       <Services />
       <Quote />
       <Dedicated />
      <Testimonials />
    </div>
    
  )
}

export default Home
