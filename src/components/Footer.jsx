import React from 'react'
import logo from "../assets/logo.webp";
const Footer = () => {
  return (
    <div>
      <footer>
      <div style={{ width:"40%" }}>
      <img src={logo} />
      <p>
        Built for teams who move fast and need tools that can keep up. No more bottlenecks—just smooth, real-time updates and intuitive design.
      </p>
      </div>
       <div style={{ paddingLeft: "40px",width:"30%"}}> 
            <a href="#">Blockchain Development</a><br/>
            <a href="#">Cryptocurrency Developement</a><br/>
            <a href="#">Custom Software Developement</a><br/>
            <a href="#">Digital Marketing</a>    
      </div>
        <div style={{ paddingLeft: "40px",width:"30%"}}>
            <a href="#">Blockchain Development</a><br/>
            <a href="#">Cryptocurrency Developement</a><br/>
            <a href="#">Custom Software Developement</a><br/>
            <a href="#">Digital Marketing</a>
      </div>
    </footer>
    </div>
  )
}
export default Footer


