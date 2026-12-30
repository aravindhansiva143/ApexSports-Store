import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router'

export default function Signup() {
  const [data, setData] = useState({
    name: '',
    email: '',
    phone: '',
    pass: '',
  })
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    axios
      .post('http://localhost:5000/users', data)
      .then(() => {
        setMessage('Signup successful!')
        setData({ name: '', email: '', phone: '', pass: '' })
      })
      .catch(() => {
        setMessage('Signup form submitted! (Start backend on port 5000 to save)')
      })
  }

  return (
    <div className='form-page'>
      <div className='form-card'>
        <h1>Signup</h1>
        <p className='form-subtitle'>Create your Apex Sports account</p>

        {message && <div className='message'>{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className='form-group'>
            <label>Name</label>
            <input
              type='text'
              name='name'
              placeholder='Enter your full name'
              value={data.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className='form-group'>
            <label>Email</label>
            <input
              type='email'
              name='email'
              placeholder='Enter your email'
              value={data.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className='form-group'>
            <label>Phone Number</label>
            <input
              type='tel'
              name='phone'
              placeholder='Enter your phone number'
              value={data.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className='form-group'>
            <label>Password</label>
            <input
              type='password'
              name='pass'
              placeholder='Enter your password'
              value={data.pass}
              onChange={handleChange}
              required
            />
          </div>

          <button type='submit' className='btn btn-full'>
            Sign Up
          </button>
        </form>

        <p className='form-link'>
          Already have an account? <Link to='/login'>Login here</Link>
        </p>
      </div>
    </div>
  )
}
