
import React from 'react'
import Button from '../../atoms/button/button'
import './Header.css'

const Header = () => {
  return (
       <div className="header_container">
        <div>
            <Button className="log_out_button">Logout</Button>
           
        </div>
    </div>
  )
}

export default Header