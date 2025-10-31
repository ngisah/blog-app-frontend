import React, { useContext } from 'react'
import Logo from '../img/logo.png'
import { Link } from 'react-router-dom'
import { AuthContext } from "../context/authContext";

const Navbar = () => {
  const { currentUser, logout } = useContext(AuthContext);

  return (
    <div className='navbar'>
        <div className='container'>
            <div className='logo'>
                <Link to="/">
                    <img src={Logo} alt='logo' />
                </Link>
            </div>
            <div className='links'>
                <Link className='link' to="/?cat=art">
                    <h6>ART</h6>
                </Link>
                <Link className='link' to="/?cat=science">
                    <h6>SCIENCE</h6>
                </Link>
                <Link className='link' to="/?cat=technology">
                    <h6>TECHNOLOGY</h6>
                </Link>
                <Link className='link' to="/?cat=film">
                    <h6>FILM</h6>
                </Link>
                <Link className='link' to="/?cat=fashion">
                    <h6>FASHION</h6>
                </Link>
                <Link className='link' to="/?cat=food">
                    <h6>FOOD</h6>
                </Link>
                {currentUser ? (
                    <>
                        <span className='username'>{currentUser.username}</span>
                        <span className='logout' onClick={logout}>Logout</span>
                        <span className='write'>
                            <Link className="link" to="/write">Write</Link>
                        </span>
                    </>
                ) : (
                    <>
                        <Link className="link" to="/login">Login</Link>
                        <Link className="link" to="/register">Register</Link>
                    </>
                )}
            </div>
        </div>
    </div>
  )
}

export default Navbar