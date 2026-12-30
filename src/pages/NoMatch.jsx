import React from 'react'
import { Link } from 'react-router'

export default function NoMatch() {
  return (
    <div className='container'>
      <div className='center-card'>
        <h1>404 - Page Not Found</h1>
        <p>Sorry, the page you are looking for does not exist.</p>
        <Link to='/' className='btn'>
          Go Home
        </Link>
      </div>
    </div>
  )
}
