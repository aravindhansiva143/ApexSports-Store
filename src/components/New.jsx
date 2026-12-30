import React from 'react'
import basketballImg from '../assets/basketball.jpg'
import shoesImg from '../assets/shoes.jpg'

export default function New() {
  const items = [
    { name: 'Leather Basketball', price: '$40', image: basketballImg },
    { name: 'Sports Running Shoes', price: '$95', image: shoesImg },
  ]

  return (
    <div>
      <h2 className='section-title'>New Products</h2>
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
