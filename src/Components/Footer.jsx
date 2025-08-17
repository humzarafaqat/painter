import React from 'react'
import { Link  } from 'react-router-dom';

const Footer = () => {
  return (
    <div>
       <div className="container-fluid bg-dark bg-footer text-light py-5">
        <div className="container py-5">
            <div className="row g-5">
                <div className="col-lg-3 col-md-6">
                    <h4 className="text-primary">Get In Touch</h4>
                    <hr className="w-25 text-secondary mb-4" style={{ opacity: '1' }} />
                    <p className="mb-4">No dolore ipsum accusam no lorem. Invidunt sed clita kasd clita et et dolor sed dolor</p>
                    <p className="mb-2"><i className="fa fa-map-marker-alt text-primary me-3"></i>123 Street, New York, USA</p>
                    <p className="mb-2"><i className="fa fa-envelope text-primary me-3"></i>info@example.com</p>
                    <p className="mb-0"><i className="fa fa-phone-alt text-primary me-3"></i>+012 345 67890</p>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h4 className="text-primary">Our Services</h4>
                    <hr className="w-25 text-secondary mb-4" style={{ opacity: '1' }} />
                    <div className="d-flex flex-column justify-content-start">
                        <Link className="text-light mb-2" to="/#"><i className="fa fa-angle-right me-2"></i>Regular Painting</Link>
                        <Link className="text-light mb-2" to="/#"><i className="fa fa-angle-right me-2"></i>Wall Painting</Link>
                        <Link className="text-light mb-2" to="/#"><i className="fa fa-angle-right me-2"></i>Floor Coating</Link>
                        <Link className="text-light mb-2" to="/#"><i className="fa fa-angle-right me-2"></i>Graffiti Removal</Link>
                        <Link className="text-light mb-2" to="/#"><i className="fa fa-angle-right me-2"></i>Mildew Removal</Link>
                        <Link className="text-light" to="/#"><i className="fa fa-angle-right me-2"></i>Window Washing</Link>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h4 className="text-primary">Quick Links</h4>
                    <hr className="w-25 text-secondary mb-4" style={{ opacity: '1' }} />
                    <div className="d-flex flex-column justify-content-start">>
                        <Link className="text-light mb-2" to="/#"><i className="fa fa-angle-right me-2"></i>Home</Link>
                        <Link className="text-light mb-2" to="/#"><i className="fa fa-angle-right me-2"></i>About Us</Link>
                        <Link className="text-light mb-2" to="/#"><i className="fa fa-angle-right me-2"></i>Our Services</Link>
                        <Link className="text-light mb-2" to="/#"><i className="fa fa-angle-right me-2"></i>Meet The Team</Link>
                        <Link className="text-light mb-2" to="/#"><i className="fa fa-angle-right me-2"></i>Latest Blog</Link>
                        <Link className="text-light" to="/#"><i className="fa fa-angle-right me-2"></i>Contact Us</Link>
                    </div>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h4 className="text-primary">Newsletter</h4>
                    <hr className="w-25 text-secondary mb-4" style={{ opacity: '1' }} />
                    <form action="">
                        <div className="input-group">
                            <input type="text" className="form-control p-3 border-0" placeholder="Your Email" />
                            <button className="btn btn-primary">Sign Up</button>
                        </div>
                    </form>
                    <h6 className="text-primary mt-4 mb-3">Follow Us</h6>
                    <div className="d-flex">
                        <Link className="btn btn-lg btn-primary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-twitter"></i></Link>
                        <Link className="btn btn-lg btn-primary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-facebook-f"></i></Link>
                        <Link className="btn btn-lg btn-primary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-linkedin-in"></i></Link>
                        <Link className="btn btn-lg btn-primary btn-lg-square rounded-circle" to="/#"><i className="fab fa-instagram"></i></Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div className="container-fluid bg-primary text-dark py-4">
        <div className="container">
            <div className="row g-0">
                <div className="col-md-6 text-center text-md-start">
                    <p className="mb-md-0">Copyright &copy; <Link className="text-dark fw-bold" to="/#">Your Site Name</Link>. All Rights Reserved.</p>
                </div>
                <div className="col-md-6 text-center text-md-end">
                    <p className="mb-0">Designed by <Link className="text-dark fw-bold" href="https://htmlcodex.com">HTML Codex</Link></p>
                </div>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Footer
