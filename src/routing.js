import React from 'react'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Ronaldo } from './ronaldo'
import { Messi } from './messi'
import { Neymar } from './neymar'
import { SimpleLogin } from './login';
import './routing.css';

export const Routing = () => {
  return (
    <div>
      <div className='navbar'>
      <BrowserRouter>
      <nav style={{textAlign:'center'}}>
        <Link to="/ronaldo" className='nav-btn'> Ronaldo </Link>
        <Link to="/messi" className='nav-btn' > Messi </Link>
        <Link to="/neymar" className='nav-btn' > Neymar </Link>
        <Link to="/login" className='nav-btn login'> Login </Link>
      </nav>
      <Routes>
        <Route path='/ronaldo' element={<Ronaldo/>}/>
        <Route path='/messi' element={<Messi/>}/>
        <Route path='/neymar' element={<Neymar/>}/>
                <Route path='/login' element={<SimpleLogin/>}/>

      </Routes>
      </BrowserRouter>
    </div>
    </div>
  )
}

