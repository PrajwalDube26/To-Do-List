import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css';  

const Navbar = () => {
  return (
    <nav className="navbar">
        <div className="container-fluid">
            <Link className="navbar-brand" to="/about">Navbar</Link>

            <ul className="navbar-nav">
                <li className="nav-item">
                    <Link className="nav-link active" aria-current="page" to="/addtodo">Add_todo</Link>
                </li>
            </ul>

            <ul className="navbar-nav">
                <li className="nav-item">
                    <Link className="nav-link active" aria-current="page" to="/featchtodo">To-do</Link>
                </li>
            </ul>

            <div className="d-flex" role="search">
                <button className="btn btn-outline-success" type="submit">
                    <Link className="navbar-brand mx-2" to="/signup">Sign Up</Link>
                </button>

                <button className="btn btn-outline-success" type="submit">
                    <Link className="navbar-brand mx-2" to="/login">Login</Link>
                </button>
            </div>
        </div>
    </nav>
  )
}

export default Navbar