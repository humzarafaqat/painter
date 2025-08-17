import React from 'react'
import { Link } from 'react-router-dom';

const Services = () => {
  return (
    <div>
      <div className="container-fluid py-5">
        <div className="container py-5">
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '600px' }}>
                <h1 className="display-5">Professional Painting Services</h1>
                <hr className="w-25 mx-auto text-primary" style={{ opacity: '1' }} />
            </div>
            <div className="row gy-4 gx-3">
                <div className="col-lg-4 col-md-6 pt-5">
                    <div className="service-item d-flex flex-column align-items-center justify-content-center text-center p-5 pt-0">
                        <div className="service-icon p-3">
                            <div><i className="fa fa-2x fa-paint-brush"></i></div>
                        </div>
                        <h3 className="mt-5">Regular Painting</h3>
                        <Link className="btn shadow-none text-secondary" to="/#">View Detail<i className="bi bi-arrow-right ms-1"></i></Link>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 pt-5">
                    <div className="service-item d-flex flex-column align-items-center justify-content-center text-center p-5 pt-0">
                        <div className="service-icon p-3">
                            <div><i className="fa fa-2x fa-paint-roller"></i></div>
                        </div>
                        <h3 className="mt-5">Wall Painting</h3>
                        <Link className="btn shadow-none text-secondary" to="/#">View Detail<i className="bi bi-arrow-right ms-1"></i></Link>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 pt-5">
                    <div className="service-item d-flex flex-column align-items-center justify-content-center text-center p-5 pt-0">
                        <div className="service-icon p-3">
                            <div><i className="fa fa-2x fa-brush"></i></div>
                        </div>
                        <h3 className="mt-5">Floor Coating</h3>
                        <Link className="btn shadow-none text-secondary" to="/#">View Detail<i className="bi bi-arrow-right ms-1"></i></Link>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 pt-5">
                    <div className="service-item d-flex flex-column align-items-center justify-content-center text-center p-5 pt-0">
                        <div className="service-icon p-3">
                            <div><i className="fa fa-2x fa-eraser"></i></div>
                        </div>
                        <h3 className="mt-5">Graffiti Removal</h3>
                        <Link className="btn shadow-none text-secondary" to="/#">View Detail<i className="bi bi-arrow-right ms-1"></i></Link>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 pt-5">
                    <div className="service-item d-flex flex-column align-items-center justify-content-center text-center p-5 pt-0">
                        <div className="service-icon p-3">
                            <div><i className="fa fa-2x fa-spray-can"></i></div>
                        </div>
                        <h3 className="mt-5">Mildew Removal</h3>
                        <Link className="btn shadow-none text-secondary" to="/#">View Detail<i className="bi bi-arrow-right ms-1"></i></Link>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 pt-5">
                    <div className="service-item d-flex flex-column align-items-center justify-content-center text-center p-5 pt-0">
                        <div className="service-icon p-3">
                            <div><i className="fa fa-2x fa-city"></i></div>
                        </div>
                        <h3 className="mt-5">Window Washing</h3>
                        <Link className="btn shadow-none text-secondary" to="/#">View Detail<i className="bi bi-arrow-right ms-1"></i></Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Services
