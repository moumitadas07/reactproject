import React from 'react'
import banner from '../assets/contactbanner.jpg'
const Contact = () => {
  return (
    <>
     <div>
        <img src={banner} style={{ width: "100%", height: "400px", objectFit:"cover"}}/>
      </div>
      <section class="contact-section">
          <div class="contact-wrap">
            <div class="contact-form">
                <form>
                  <h2>Get in touch</h2>
                    <div class="form-group">
                        <input type="text" placeholder="Your Name" required class="form_control" />
                    </div>
                    <div class="form-group">
                        <input type="email" placeholder="Your Email" required class="form_control" />
                    </div>
                       <div class="form-group">
                        <input type="phone" placeholder="Your Phone" required class="form_control" />
                    </div>
                    <div class="form-group">
                        <input type="text" placeholder="Your Message" class="form_control" />
                        <span>*Optional</span>
                    </div>
                    <button type="submit" class="primary-btn">
                        <span>Submit</span>
                    </button>
                </form>
            </div>

            <div class="contact-info">
              <ul>
                <li>
                  <h5>Office Address</h5>
                  <p>15335 Morrison St #345<br />Sherman Oaks, CA 91403</p>
                </li>
                <br/>
                <li>
                  <h5>Phone</h5>
                  <p>(833) 762-7627</p>
                </li>
                <li>
                  <h5>Email</h5>
                  <p>pmarenovation@gmail.com</p>
                </li>
              </ul>
            </div>
          </div>
      </section>
    </>
  )
}

export default Contact
