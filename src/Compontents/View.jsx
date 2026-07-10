import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'

const View = () => {
    const[data,changedata]=useState([])

    const fetchdata = () => {
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/hospital-data.json").then(
            (response) =>{
                changedata(response.data)
            }
        ).catch()
    }

    useEffect(
        () =>{fetchdata()},[]
    )
  return (
    <div>
        <NavBar/>
        <div classNameName="container" style={{padding:10,margin:50}}>
        <h1 style={{marginBottom:50}}>View</h1>
        <div className="container">
            <div className="row">
                <div className="col-col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="row g-3">
                        {data.map(
                            (value,index) =>
                            {
                                return(
                                     <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                            <div className="card">
                                <div className="card-body">
                                <h5 className="card-title">{value.patientId}</h5>
                                        <p className="card-text">{value.name}</p>
                                        <p className="card-text">{value.age}</p>
                                        <p className="card-text">{value.gender}</p>
                                        <p className="card-text">{value.bloodGroup}</p>
                                        <p className="card-text">{value.doctor}</p>
                                        <p className="card-text">{value.disease}</p>
                                        <p className="card-text">{value.roomNo}</p>
                                        <p className="card-text">{value.admissionDate}</p>
                                        <p className="card-text">{value.mobile}</p>

                                        {/* <a href="#" className="btn btn-primary">
                                        Add
                                        </a> */}
                                </div>
                                </div>
                                </div>
                                )
                            }
                        )}
                        </div>
                    </div>
                </div>
            </div>
            </div>
        </div>

  )
}

export default View