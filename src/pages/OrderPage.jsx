import React from 'react'
import { useNavigate } from 'react-router'

export default function OrderPage() {
  const navigate = useNavigate()

  return (
    <div className='container'>
      <div className='center-card'>
        <h1>Order Confirmed!</h1>
        <p>Thank you for ordering from Apex Sports Store.</p>
        <div className='btn-row'>
          <button className='btn' onClick={() => navigate('/products')}>
            Continue Shopping
          </button>
          <button className='btn btn-dark' onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </div>
    </div>
  )
}
