import React from 'react'
import Header from '../components/header/header'
import PopularDishes from '../components/popularDishes/popularDishes'
import FreshMenu from '../components/freshMenu/freshMenu'
import Events from '../components/events/events'
import Footer from '../components/footer/footer'

const Home = () => {
  return (
    <div>
      <Header />
      <PopularDishes />
      <FreshMenu />
      <Events />
      <Footer />


    </div>
  )
}

export default Home