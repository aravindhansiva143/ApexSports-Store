import React from 'react'
import { useNavigate, Link } from 'react-router'
import heroBanner from '../assets/hero-banner.jpg'
import cricketImg from '../assets/cricket.jpg'
import footballImg from '../assets/football.jpg'
import basketballImg from '../assets/basketball.jpg'
import badmintonImg from '../assets/badminton.jpg'
import tennisImg from '../assets/tennis.jpg'
import gymImg from '../assets/gym.jpg'
import shoesImg from '../assets/shoes.jpg'
import accessoriesImg from '../assets/accessories.jpg'

export default function Home() {
  const navigate = useNavigate()

  const categories = [
    { name: 'Cricket', image: cricketImg },
    { name: 'Football', image: footballImg },
    { name: 'Basketball', image: basketballImg },
    { name: 'Badminton', image: badmintonImg },
    { name: 'Tennis', image: tennisImg },
    { name: 'Gym Equipment', image: gymImg },
    { name: 'Shoes', image: shoesImg },
    { name: 'Sports Accessories', image: accessoriesImg },
  ]

  const featuredProducts = [
    {
      name: 'Cricket Bat',
      category: 'Cricket',
      price: '$89',
      desc: 'Strong willow cricket bat with comfortable grip.',
      image: cricketImg,
    },
    {
      name: 'Match Football',
      category: 'Football',
      price: '$35',
      desc: 'Durable size 5 football for all weather play.',
      image: footballImg,
    },
    {
      name: 'Basketball',
      category: 'Basketball',
      price: '$40',
      desc: 'Good grip leather basketball for indoor and outdoor courts.',
      image: basketballImg,
    },
    {
      name: 'Running Shoes',
      category: 'Shoes',
      price: '$95',
      desc: 'Lightweight and comfortable sports running shoes.',
      image: shoesImg,
    },
  ]

  return (
    <div>
      {/* Hero Banner */}
      <div className='hero'>
        <img src={heroBanner} alt='Sports Banner' />
        <div className='hero-overlay'></div>
        <div className='container'>
          <div className='hero-text'>
            <h1>Play Hard. Gear Up.</h1>
            <p>
              Welcome to Apex Sports! Find quality equipment for cricket,
              football, basketball, badminton, tennis, gym and more.
            </p>
            <button
              className='btn'
              onClick={() => navigate('/products')}
            >
              Shop Now
            </button>
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <section className='section white-bg'>
        <div className='container'>
          <h2 className='section-title'>Welcome to Apex Sports</h2>
          <p className='section-subtitle'>
            Your one-stop shop for reliable and affordable sports gear.
          </p>

          <div className='grid-3'>
            <div className='info-box'>
              <h3>Good Quality</h3>
              <p>Strong and durable sports equipment for daily practice and matches.</p>
            </div>
            <div className='info-box'>
              <h3>Best Prices</h3>
              <p>Affordable pricing across all sports categories and kits.</p>
            </div>
            <div className='info-box'>
              <h3>Fast Delivery</h3>
              <p>Quick and safe delivery right to your doorstep.</p>
            </div>
          </div>
        </div>
      </section>


    </div>
  )
}
