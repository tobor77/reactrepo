import React from "react";
import log from './assets/react.svg';
import {Link} from 'react-router-dom'
export default function()
{
    return(
        <nav className="navbar">
            <Link to="/"  style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="logo">My React Site&nbsp;&nbsp;
            <img src={log} alt="" className="logo"/>
            </div>
            </Link>
            <div className="nav-links">
            <Link to='/'>
                Home
            </Link>
            <Link to='/about'>
                About
            </Link>
            <Link to='/courses'>
                Courses
            </Link>
            <Link to='/contacts'>
                Contacts
            </Link>
            </div>
        </nav>
    )
}