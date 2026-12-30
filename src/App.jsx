import React from 'react'
import './components/Styles.css'
import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import NoMatch from './pages/NoMatch'
import OrderPage from './pages/OrderPage'
import Products from './pages/Products'
import Featured from './components/Featured'
import New from './components/New'
import Users from './pages/Users'
import UserDetails from './components/UserDetails'
import Signup from './pages/Signup'
import Login from './pages/Login'
import AuthProvider from './components/AuthProvider'
import Profile from './pages/Profile'

export default function App() {
  return (
    <AuthProvider>
      <div className='app'>
        <Navbar />
        <main className='page-content'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/order-confirmation' element={<OrderPage />} />
            <Route path='/products' element={<Products />}>
              <Route index element={<Featured />} />
              <Route path='featured' element={<Featured />} />
              <Route path='new' element={<New />} />
            </Route>
            <Route path='/users' element={<Users />}>
              <Route path=':userId' element={<UserDetails />} />
            </Route>
            <Route path='/signup' element={<Signup />} />
            <Route path='/login' element={<Login />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='*' element={<NoMatch />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  )
}
