import React from 'react'
import { useAuth } from '../components/AuthProvider'
import { useNavigate } from 'react-router'

export default function Profile() {
  const auth = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    auth.logout()
    navigate('/login')
  }

  return (
    <div className='container'>
      <div className='center-card'>
        <h1>{auth.user ? `Welcome ${auth.user}` : 'Welcome Guest'}</h1>
        <p>Manage your Apex Sports account here.</p>
        <button className='btn btn-dark' onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  )
}
