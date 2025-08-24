import React from 'react';
import '../contact/contact.css';
import Walmart from '../../assets/walmart.png';
import Adobe from '../../assets/adobe.png';
import Microsoft from '../../assets/microsoft.png';
import Facebook from '../../assets/facebook.png';
import FacebookIcon from '../../assets/facebook-icon.png';
import InstagramIcon from '../../assets/instagram.png';
import TwitterIcon from '../../assets/twitter.png';
import YoutubeIcon from '../../assets/youtube.png'

const Contact = () => {
  return (
    <section id="contactMe">
      <div className="myClients">
        <h2 className='clientsDet'>My Clients</h2>
        <span className='clientsDesc'>I have had the oppurtinity to work with diverse group of comapnies. Some of the relatable companies I have worked with include.</span>
        <div className='clientsImages'>
            <img src={Adobe} alt=""  className='clientImage'/>
            <img src={Walmart} alt=""  className='clientImage'/>
            <img src={Microsoft} alt=""  className='clientImage'/>
            <img src={Facebook} alt="" className='clientImage' />
        </div>

      </div>
      <div id="contact">
        <h2 className='contactHead'>Contact Me</h2>
        <span className="contactDesc">Please, fill out the form to discuss only work oppurtinites.</span>
        <form className='contactForm'>
            
            <input type='text' className='name'  placeholder='Please Enter your name.'/>
            <input type='email' className='email'  placeholder='Your Email'/>
            
            <textarea className='msg'  name='message'  placeholder='Your Message'/>
            <button type='submit' value="send" className='submitBtn'>SUBMIT</button>
            <div className="links">
                <img src={FacebookIcon} alt='' className='link'/>
                <img src={TwitterIcon} alt='' className='link'/>
                <img src={YoutubeIcon} alt='' className='link'/>
                <img src={InstagramIcon} alt='' className='link'/>
            </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
