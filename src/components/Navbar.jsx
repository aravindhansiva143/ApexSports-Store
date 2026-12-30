import React from 'react'
import { NavLink, Link } from 'react-router'
import { useAuth } from './AuthProvider'

export default function Navbar() {
  const auth = useAuth()

  return (
    <nav className='primary-nav'>
      <Link to='/' className='logo'>
        Apex<span>Sports</span>
      </Link>

      <div className='nav-links'>
        <NavLink to='/' end>Home</NavLink>
        <NavLink to='/about'>About</NavLink>
        <NavLink to='/products'>Products</NavLink>
        <NavLink to='/Contact'>Contact</NavLink>
        {!auth.user && <NavLink to='/login'>Login</NavLink>}
        {!auth.user && <NavLink to='/signup'>Signup</NavLink>}
        {auth.user && <NavLink to='/profile'>Profile</NavLink>}
      </div>
    </nav>
  )
}
