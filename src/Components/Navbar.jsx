import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchUser } from '../features/userDetailSlice';

function Navbar() {

    const allusers=useSelector((state)=>state.app.users);

    const dispatch=useDispatch();

    const[searchData,setSearchData]=useState("");
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <h4 className="navbar-brand" >RTK</h4>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <Link  to="/"className="nav-link active" >Create Post</Link>
              </li>

              <li className="nav-item">
                <Link to="/read" className="nav-link" >All Post({allusers.length})
                </Link>
              </li>

              

            </ul>

            <form className="d-flex w-50">
              <input className="form-control me-2" type="search" placeholder="Search"onChange={(e) => dispatch(searchUser(e.target.value))}  />

              
              <button className="btn btn-outline-success">Search</button>

            </form>

          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar