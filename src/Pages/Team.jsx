import React from 'react'
import { Link } from 'react-router-dom';
import Dedicated from '../Components/Dedicated';
import Aboutus from '../Components/Aboutus'

const Team = () => {
  return (
    <div>
         <div class="container-fluid bg-primary py-5 bg-hero" style={{ marginTop: '0px' }}>
        <div class="container py-5">
            <div class="row justify-content-start">
                <div class="col-lg-8 text-center text-lg-start">
                    <h1 class="display-1 text-dark">The Team</h1>
                    <div class="pt-2">
                        <Link to="/#" class="btn btn-secondary rounded-pill py-2 px-4 mx-2">Home</Link>
                        <Link to="/#" class="btn btn-secondary rounded-pill py-2 px-4 mx-2">The Team</Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
      <Dedicated />
      <Aboutus />
    </div>
  )
}

export default Team
