import React from 'react'
import cricketImg from '../assets/cricket.jpg'
import footballImg from '../assets/football.jpg'

export default function Featured() {
  const items = [
    { name: 'Cricket Bat & Ball', price: '$89', image: cricketImg },
    { name: 'Match Football', price: '$35', image: footballImg },
  ]

  return (
    <div>
      <h2 className='section-title'>Featured Products</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          marginTop: '20px',
        }}
      >
        {items.map((item) => (
          <div className='product-card' key={item.name}>
            <img src={item.image} alt={item.name} />
            <div className='product-info'>
              <h3>{item.name}</h3>
              <span className='price'>{item.price}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
