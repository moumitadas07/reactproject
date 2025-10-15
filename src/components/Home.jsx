import slideone from '../assets/slider1.jpg'
import slidetwo from '../assets/slider2.jpg'
import slidethree from '../assets/slider3.jpg'
import about from '../assets/about.jpg'
import Carousel from '../slider/Carousel';
import contact_img from '../assets/contact_banner.jpg'
import '../slider/Carousel.css'
import Accordion from './Accordion';
const Home = () => {
  const handleSubmit=()=>{

  }
  const handleChange=()=>{

  }
  return (
    <>
    <div className="home-slider">
      <Carousel>
        <img id="slideone" src={slideone} />
        <img id="slidetwo" src={slidetwo} />
        <img id="slidethree" src={slidethree} />
      </Carousel>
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
    <div className="rows">
       <h2>Accordion</h2>
          <Accordion/>
    </div>
         <div className="rows1">
      <div className="text-content" style={{ backgroundImage: `url(${contact_img})`,  height: '580px', paddingTop:"100px",paddingBottom:"100px"}}>
         
         <form onSubmit={handleSubmit}>
                <h2 style={{fontSize:"40px",textAlign:"center"}}>Get In Touch</h2>
                <input type="text" placeholder="Enter name" onChange={handleChange} name="name"  required/>
                <input type="email" placeholder="Enter email" onChange={handleChange} name="email"  required/><br/><br/>
                <input type="number"  placeholder="Enter phone" onChange={handleChange} name="phone"  required/>
                <textarea name="message" placeholder="Enter message" onChange={handleChange}  /><br/><br/>
                <div>
                    <button type="submit" >Submit</button>
                </div>
            </form>
      </div>
    </div>
    </>
  )
}

export default Home
