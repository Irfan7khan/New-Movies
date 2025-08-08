import React, { useState } from 'react'
import './Navbar.css' // external CSS file link

const Navbar = ({ onSearch }) => {
  const [myinput, setMyInput] = useState()

  const handelInpur = (e) => {
    setMyInput(e.target.value)
  }

  const catchInput = () => {
    onSearch(myinput)
    setMyInput("")
  }

  return (
    <div className="navbar-container">
      <nav className="navbar">
        <h1 className="logo">Movies_Collection</h1>
        <div className="search">
          <input
            type="text"
            placeholder="Search Movies"
            value={myinput}
            onChange={handelInpur}
            onKeyDown={(e) => e.key === 'Enter' && catchInput()}
          />
          <button onClick={catchInput}><i class="fa-solid fa-magnifying-glass"></i></button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar


