import React, { useState } from 'react'
import { useAuth } from '../components/AuthProvider'
import { useNavigate, Link } from 'react-router'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const auth = useAuth()
  const navigate = useNavigate()

  const handleLogin = (event) => {
    event.preventDefault()
    auth.login(email)
    navigate('/')
  }

  return (
    <div className='form-page'>
      <div className='form-card'>
        <h1>Login</h1>
        <p className='form-subtitle'>Welcome back to Apex Sports!</p>

        <form onSubmit={handleLogin}>
          <div className='form-group'>
            <label>Email</label>
            <input
              type='email'
              placeholder='Enter your email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className='form-group'>
            <label>Password</label>
            <input
              type='password'
              placeholder='Enter your password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type='submit' className='btn btn-full'>
            Login
          </button>
        </form>

        <p className='form-link'>
          New here? <Link to='/signup'>Create an account</Link>
        </p>
      </div>
    </div>
  )
}
