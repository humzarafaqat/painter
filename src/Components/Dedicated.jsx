import React from 'react'
import { Link } from 'react-router-dom';

const Dedicated = () => {
  return (
    <div>
            <div className="container-fluid py-5">
        <div className="container py-5">
            <div className="text-center mx-auto mb-5" style={{ maxWidth: '600px' }}>
                <h1 className="display-5">Dedicated Team Members</h1>
                <hr className="w-25 mx-auto text-primary" style={{ opacity: '1' }} />
            </div>
            <div className="row g-3">
                <div className="col-lg-4 col-md-6">
                    <div className="team-item">
                        <img className="img-fluid w-100" src="img/team-1.jpg" alt="Image" />
                        <div className="team-text">
                            <div className="team-social">
                                <Link className="btn btn-lg btn-secondary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-twitter"></i></Link>
                                <Link className="btn btn-lg btn-secondary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-facebook-f"></i></Link>
                                <Link className="btn btn-lg btn-secondary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-linkedin-in"></i></Link>
                            </div>
                            <div className="mt-auto mb-3">
                                <h4 className="mb-1">Full Name</h4>
                                <span className="text-uppercase">Designation</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="team-item">
                        <img className="img-fluid w-100" src="img/team-2.jpg" alt="Image" />
                        <div className="team-text">
                            <div className="team-social">
                                <Link className="btn btn-lg btn-secondary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-twitter"></i></Link>
                                <Link className="btn btn-lg btn-secondary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-facebook-f"></i></Link>
                                <Link className="btn btn-lg btn-secondary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-linkedin-in"></i></Link>
                            </div>
                            <div className="mt-auto mb-3">
                                <h4 className="mb-1">Full Name</h4>
                                <span className="text-uppercase">Designation</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6">
                    <div className="team-item">
                        <img className="img-fluid w-100" src="img/team-3.jpg" alt="Image" />
                        <div className="team-text">
                            <div className="team-social">
                                <Link className="btn btn-lg btn-secondary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-twitter"></i></Link>
                                <Link className="btn btn-lg btn-secondary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-facebook-f"></i></Link>
                                <Link className="btn btn-lg btn-secondary btn-lg-square rounded-circle me-2" to="/#"><i className="fab fa-linkedin-in"></i></Link>
                            </div>
                            <div className="mt-auto mb-3">
                                <h4 className="mb-1">Full Name</h4>
                                <span className="text-uppercase">Designation</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Dedicated
