import React from 'react'
import { Link  } from 'react-router-dom';

const Header = () => {
  return (
    <div>

    <div className="container-fluid bg-primary d-none d-lg-block">
        <div className="container">
            <div className="row">
                <div className="col-md-6 text-center text-lg-start mb-2 mb-lg-0">
                    <div className="d-inline-flex align-items-center">
                        <Link className="text-dark py-2 pe-3 border-end border-white" ><i className="bi bi-telephone text-secondary me-2"></i>+012 345 6789</Link>
                        <Link className="text-dark py-2 px-3" ><i className="bi bi-envelope text-secondary me-2"></i>info@example.com</Link>
                    </div>
                </div>
                <div className="col-md-6 text-center text-lg-end">
                    <div className="d-inline-flex align-items-center">
                        <Link className="text-body py-2 px-3 border-end border-white" >
                            <i className="fab fa-facebook-f text-secondary"></i>
                        </Link>
                        <Link className="text-body py-2 px-3 border-end border-white" >
                            <i className="fab fa-twitter text-secondary"></i>
                        </Link>
                        <Link className="text-body py-2 px-3 border-end border-white" >
                            <i className="fab fa-linkedin-in text-secondary"></i>
                        </Link>
                        <Link className="text-body py-2 px-3 border-end border-white" >
                            <i className="fab fa-instagram text-secondary"></i>
                        </Link>
                        <Link className="text-body py-2 ps-3" >
                            <i className="fab fa-youtube text-secondary"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <nav className="navbar navbar-expand-lg bg-dark navbar-dark shadow-sm px-5 py-3 py-lg-0">
        <Link to="/" className="navbar-brand p-0">
            <h1 className="m-0 text-uppercase text-primary"><i className="fa fa-paint-roller text-secondary me-3"></i>Painter</h1>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
            <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto py-0 pe-4 border-end border-5 border-primary">
                <Link to="/" className="nav-item nav-link active">Home</Link>
                <Link to="/About" className="nav-item nav-link">About</Link>
                <Link to="/Service" className="nav-item nav-link">Service</Link>
                <Link to="/Team" className="nav-item nav-link">Team</Link>
                <Link to="/Testimonail" className="nav-item nav-link">Testimonials</Link>
                <Link to="/Contact" className="nav-item nav-link">Contact</Link>
            </div>
            <div className="d-none d-lg-flex align-items-center ps-4">
                <i className="fa fa-2x fa-mobile-alt text-secondary me-3"></i>
                <div>
                    <h5 className="text-primary mb-1"><small>Call Now</small></h5>
                    <h6 className="text-light m-0">+012 345 6789</h6>
                </div>
            </div>
        </div>
    </nav>

    </div>
  )
}

export default Header
