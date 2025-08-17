import React from 'react'
import { Link } from 'react-router-dom';


const Contact = () => {
  return (
    <div>
      <div className="container-fluid py-5">
        <div className="container py-5">
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '500px' }}>
                <h1 className="display-5">Please Feel Free To Contact Us</h1>
                <hr className="w-25 mx-auto text-primary" style={{ opacity: '1' }} />
            </div>
            <div className="row g-3 mb-5">
                <div className="col-lg-4 col-md-6 pt-5">
                    <div className="contact-item d-flex flex-column align-items-center justify-content-center text-center pb-5">
                        <div className="contact-icon p-3">
                            <div><i className="fa fa-2x fa-map-marker-alt"></i></div>
                        </div>
                        <h4 className="mt-5">123 Street, New York, USA</h4>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 pt-5">
                    <div className="contact-item d-flex flex-column align-items-center justify-content-center text-center pb-5">
                        <div className="contact-icon p-3">
                            <div><i className="fa fa-2x fa-phone"></i></div>
                        </div>
                        <h4 className="mt-5">+012 345 6789</h4>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 pt-5">
                    <div className="contact-item d-flex flex-column align-items-center justify-content-center text-center pb-5">
                        <div className="contact-icon p-3">
                            <div><i className="fa fa-2x fa-envelope-open"></i></div>
                        </div>
                        <h4 className="mt-5">info@example.com</h4>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-12" style={{  height: '500px' }}>
                    <div className="position-relative h-100">
                        <iframe className="position-relative w-100 h-100"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3001156.4288297426!2d-78.01371936852176!3d42.72876761954724!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4ccc4bf0f123a5a9%3A0xddcfc6c1de189567!2sNew%20York%2C%20USA!5e0!3m2!1sen!2sbd!4v1603794290143!5m2!1sen!2sbd"
                            frameborder="0"  allowfullscreen="" aria-hidden="false"
                            tabindex="0"></iframe>
                    </div>
                </div>
            </div>
            <div className="row justify-content-center position-relative"  style={{  marginTop: '-200px' , zIndex: '1' }}>
                <div className="col-lg-8">
                    <div className="bg-primary p-5 m-5 mb-0">
                        <form>
                            <div className="row g-3">
                                <div className="col-12 col-sm-6">
                                    <input type="text" className="form-control bg-light border-0" placeholder="Your Name" style={{  Height : '55px '}} />
                                </div>
                                <div className="col-12 col-sm-6">
                                    <input type="email" className="form-control bg-light border-0" placeholder="Your Email" style={{  Height : '55px '}} />
                                </div>
                                <div className="col-12">
                                    <input type="text" className="form-control bg-light border-0" placeholder="Subject" style={{  Height : '55px '}} />
                                </div>
                                <div className="col-12">
                                    <textarea className="form-control bg-light border-0" rows="5" placeholder="Message"></textarea>
                                </div>
                                <div className="col-12">
                                    <button className="btn btn-secondary w-100 py-3" type="submit">Send Message</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
        
   
    </div>

    
  )
}

export default Contact
