import React from 'react'
import './intro.css'
import {Link} from 'react-scroll'
import bg from '../../assets/lalublue.png'
import btnImg from '../../assets/hireme.png'

const Intro = () => {
  return (
    <section id="intro">
        <div className="introContent">
            <span className="hello">Hello,</span>
            <span className="introText">I'm <span className="introName">Lalu</span><br/>Webstite Designer</span>
            <p className="introPara">I am a new web designer with  no experience in building website. I am carving my skill in web world.</p>
            <Link><button className="btn"><img src={btnImg} className="btnImg" alt="" srcset="" />Hire Me</button></Link>
        </div>
        <img  src={bg} alt="" className="bg" />
    </section>
  )
}

export default Intro
