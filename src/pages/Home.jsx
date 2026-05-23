import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Categories from '../components/Categories';
import Testimonials from '../components/Testimonials';
import ContactUs from '../components/ContactUs';
import Slider from '../components/Slider';
import ProductList from '../components/ProductList';



const Home = () => {
    return (
        <div>
           <Slider/>
            <Features/>
            <Categories/>
            <ProductList/>
            <Testimonials/>
            <ContactUs/>
        </div>
    );
};

export default Home;