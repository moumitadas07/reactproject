import React from 'react'
import about from '../assets/about.jpg'
import banner from "../assets/products.jpg"
const About = () => {
  return (
    <>    
            <div>
                      <img src={banner} style={{ width: "100%", height: "400px", objectFit:"cover"}}/>
                  </div>
          <div className="row" style={{marginRight:'50px',marginTop:'50px'}}>
          <div><img src={about} /></div>
          <div className="text-content">
            <h2 style={{marginTop:'50px'}}>
              Empower your workflow with lightning-fast collaboration.
            </h2>
            <p style={{marginTop:'50px',lineHeight:'1.6'}}>
              Wexford Plains is a quiet town nestled between rolling hills and winding rivers, where mornings begin with mist rising off the fields and evenings end with the soft hum of cicadas. The townsfolk pride themselves on tradition, sharing stories passed down through generations over mugs of strong coffee at the local diner. While the outside world rushes forward, life in Wexford moves at its own steady pace — deliberate, thoughtful, and always rooted in the familiar rhythm of the seasons.
            </p>
          </div>
        </div>
    </>
  )
}

export default About
