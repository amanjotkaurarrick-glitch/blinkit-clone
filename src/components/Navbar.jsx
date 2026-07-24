import React from 'react'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className='logo'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDDgnP1nZU06J5CmGWwaHnps7FrgHtyh3eZ13yk-yUI20x2lSR_jaqY9Q&s=10" alt="" />
        </div>
        <div className='location'>
            <h4>Delivery in 10 minutes</h4>
            <p> Ropar, Punjab</p>
        </div>
      <div className='search'>
        
        <input type="text" placeholder='search"milk","bread","curd"...' />
      </div>
      <button className='login'> Login</button>
      <button className='cart'> Cart</button>
    </div>
  )
}

export default Navbar
