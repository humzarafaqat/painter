import React from 'react'
import { Link } from 'react-router-dom';

const Blog = () => {
  return (



    <div className="container-fluid py-5">
        <div className="container py-5">
             <div class="text-center mx-auto mb-5" style={{ maxWidth: '600px' }}>
                <h1 class="display-5">Latest Articles From Painting Blog</h1>
                <hr class="w-25 mx-auto text-primary" style={{ opacity: '1' }} />
            </div>
            <div className="row g-3" >
                <div className="col-xl-4">
                   <div className="blog-item bg-primary">
                        <img className="img-fluid w-100" src="img/blog-3.jpg" alt="Image" />
                        <div className="d-flex align-items-center">
                            <div className="bg-secondary mt-n4 d-flex flex-column flex-shrink-0 justify-content-center text-center me-4" style={{ width: '60px', height: '100px' }} >
                                <i className="fa fa-calendar-alt text-primary mb-2"></i>
                                <p className="m-0 text-white">Jan 01</p>
                                <small className="text-white">2045</small>
                            </div>
                            <Link className="h4 m-0 text-truncate me-4" hto="/#">Dolor clita vero elitr sea stet dolor justo  diam</Link>
                        </div>
                        <div className="d-flex justify-content-between border-top border-secondary p-4">
                            <div className="d-flex align-items-center">
                                <img className="rounded-circle me-2" src="img/user.jpg" width="30" height="30" alt="Image" />
                                <small className="text-uppercase">John Doe</small>
                            </div>
                            <div className="d-flex align-items-center">
                                <small className="ms-3"><i className="fa fa-eye text-secondary me-2"></i>12345</small>
                                <small className="ms-3"><i className="fa fa-comment text-secondary me-2"></i>123</small>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-4">
                    <div className="blog-item bg-primary">
                        <img className="img-fluid w-100" src="img/blog-3.jpg" alt="Image" />
                        <div className="d-flex align-items-center">
                            <div className="bg-secondary mt-n4 d-flex flex-column flex-shrink-0 justify-content-center text-center me-4" style={{ width: '60px', height: '100px' }} >
                                <i className="fa fa-calendar-alt text-primary mb-2"></i>
                                <p className="m-0 text-white">Jan 01</p>
                                <small className="text-white">2045</small>
                            </div>
                            <Link className="h4 m-0 text-truncate me-4" hto="/#">Dolor clita vero elitr sea stet dolor justo  diam</Link>
                        </div>
                        <div className="d-flex justify-content-between border-top border-secondary p-4">
                            <div className="d-flex align-items-center">
                                <img className="rounded-circle me-2" src="img/user.jpg" width="30" height="30" alt="Image" />
                                <small className="text-uppercase">John Doe</small>
                            </div>
                            <div className="d-flex align-items-center">
                                <small className="ms-3"><i className="fa fa-eye text-secondary me-2"></i>12345</small>
                                <small className="ms-3"><i className="fa fa-comment text-secondary me-2"></i>123</small>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-xl-4">
                    <div className="blog-item bg-primary">
                        <img className="img-fluid w-100" src="img/blog-3.jpg" alt="Image" />
                        <div className="d-flex align-items-center">
                            <div className="bg-secondary mt-n4 d-flex flex-column flex-shrink-0 justify-content-center text-center me-4" style={{ width: '60px', height: '100px' }} >
                                <i className="fa fa-calendar-alt text-primary mb-2"></i>
                                <p className="m-0 text-white">Jan 01</p>
                                <small className="text-white">2045</small>
                            </div>
                            <Link className="h4 m-0 text-truncate me-4" hto="/#">Dolor clita vero elitr sea stet dolor justo  diam</Link>
                        </div>
                        <div className="d-flex justify-content-between border-top border-secondary p-4">
                            <div className="d-flex align-items-center">
                                <img className="rounded-circle me-2" src="img/user.jpg" width="30" height="30" alt="Image" />
                                <small className="text-uppercase">John Doe</small>
                            </div>
                            <div className="d-flex align-items-center">
                                <small className="ms-3"><i className="fa fa-eye text-secondary me-2"></i>12345</small>
                                <small className="ms-3"><i className="fa fa-comment text-secondary me-2"></i>123</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>


  )
}

export default Blog
