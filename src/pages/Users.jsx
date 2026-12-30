import React from 'react'
import { Outlet } from 'react-router'

export default function Users() {
  return (
    <div className='container'>
      <div className='center-card'>
        <h1>Users Page</h1>
        <Outlet />
      </div>
    </div>
  )
}
