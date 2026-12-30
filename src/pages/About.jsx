import React from 'react'
import { Link } from 'react-router'
import aboutStore from '../assets/about-store.jpg'

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <div className='page-header'>
        <h1>About Us</h1>
        <p>Learn more about Apex Sports Store</p>
      </div>

      {/* Store Story */}
      <section className='section white-bg'>
        <div className='container'>
          <div className='about-box'>
            <img src={aboutStore} alt='Our Sports Store' />

            <div className='about-text'>
              <h2>About Apex Sports Store</h2>
              <p>
                Apex Sports is a friendly sports store built for students,
                beginners, and professional players. We provide good quality
                sports equipment at fair prices.
              </p>
              <p>
                We sell cricket bats, footballs, basketballs, badminton rackets,
                tennis gear, gym equipment, running shoes, and useful sports
                accessories all under one roof.
              </p>
              <p>
                Our goal is simple: help everyone stay active, fit, and enjoy
                playing sports with gear they can trust.
              </p>
              <Link to='/products' className='btn'>
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className='section'>
        <div className='container'>
          <h2 className='section-title'>Why Choose Us?</h2>
          <p className='section-subtitle'>
            What makes our sports store special
          </p>

          <div className='grid-3'>
            <div className='info-box'>
              <h3>8+ Categories</h3>
              <p>All popular indoor, outdoor, and fitness items in one place.</p>
            </div>
            <div className='info-box'>
              <h3>Trusted Quality</h3>
              <p>Every item is checked for comfort, strength, and durability.</p>
            </div>
            <div className='info-box'>
              <h3>Friendly Support</h3>
              <p>Easy shopping experience and helpful guidance for every player.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
