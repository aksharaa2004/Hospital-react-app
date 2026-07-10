import React from 'react'
import NavBar from './NavBar'

const Discharge = () => {
  return (
    <div>
        <NavBar/>
        <div classNameName="container" style={{padding:10,margin:50}}>
        <h1 style={{marginBottom:50}}>Discharge</h1>
        <div className="container">
            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="row g-3">
                        <div className="col col-12 col-sm-12 col-md-012 col-lg-12 col-xl-12 col-xxl-12">
                            <label htmlFor="" className="form-label">Room Number:</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col col-12 col-sm-12 col-md-012 col-lg-12 col-xl-12 col-xxl-12">
                            <button className="btn btn-dark">Discharge</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </div>
    
    

  )
}

export default Discharge