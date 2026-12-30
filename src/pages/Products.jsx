import React, { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router'
import cricketImg from '../assets/cricket.jpg'
import footballImg from '../assets/football.jpg'
import basketballImg from '../assets/basketball.jpg'
import shoesImg from '../assets/shoes.jpg'

export default function Products() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const products = [
    {
      name: 'Cricket Bat & Ball',
      category: 'Cricket',
      price: '$89',
      desc: 'Quality willow cricket bat with leather ball and gloves.',
      image: cricketImg,
    },
    {
      name: 'Match Football',
      category: 'Football',
      price: '$35',
      desc: 'Strong stitched size 5 football for turf and grass.',
      image: footballImg,
    },
    {
      name: 'Leather Basketball',
      category: 'Basketball',
      price: '$40',
      desc: 'High grip basketball suitable for indoor and outdoor courts.',
      image: basketballImg,
    },
    {
      name: 'Sports Running Shoes',
      category: 'Shoes',
      price: '$95',
      desc: 'Breathable running shoes with soft cushioned sole.',
      image: shoesImg,
    },
  ]

  const categoryList = ['All', 'Cricket', 'Football', 'Basketball', 'Shoes']

  const filteredProducts = products.filter((item) => {
    const matchCategory =
      selectedCategory === 'All' || item.category === selectedCategory
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <div>
      {/* Page Header */}
      <div className='page-header'>
        <h1>Our Products</h1>
        <p>Cricket, Football, Basketball &amp; Sports Shoes</p>
      </div>

      <section className='section'>
        <div className='container'>
          {/* Search Input */}
          <div className='search-bar'>
            <input
              type='search'
              placeholder='Search products...'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Category Filter Buttons */}
          <div className='filter-buttons'>
            {categoryList.map((cat) => (
              <button
                key={cat}
                className={
                  selectedCategory === cat ? 'filter-btn active' : 'filter-btn'
                }
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Cards */}
          <div className='grid-4'>
            {filteredProducts.map((item) => (
              <div className='product-card' key={item.name}>
                <img src={item.image} alt={item.name} />
                <div className='product-info'>
                  <span className='product-category'>{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.desc}</p>
                  <div className='product-bottom'>
                    <span className='price'>{item.price}</span>
                    <button
                      className='btn btn-dark btn-small'
                      onClick={() => navigate('/order-confirmation')}
                    >
                      Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Nested Routes: Featured / New */}
          <div className='sub-nav'>
            <NavLink to='featured'>Featured</NavLink>
            <NavLink to='new'>New</NavLink>
          </div>

          <div className='sub-section'>
            <Outlet />
          </div>
        </div>
      </section>
    </div>
  )
}
