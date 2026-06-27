import React from 'react'
import Navbar from '../components/header/navbar'
import Footer from '../components/footer/footer'
import Dishes from '../components/dishes/dishes'
import Brands from '../components/brands/brands'
import Address from '../components/address/address'

const products = () => {
    return (
        <div>
            <Navbar />
            <Dishes />
            <Brands />
            <Address /> 
            <Footer /> 
        </div>
    )
}

export default products
