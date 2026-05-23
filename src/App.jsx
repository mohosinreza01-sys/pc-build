import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { Toaster } from 'react-hot-toast';

const App = () => {
  return (
    <div>
       <Toaster position="top-right" />
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default App;
