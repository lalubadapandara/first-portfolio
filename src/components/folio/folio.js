import React from 'react'
import './folio.css'
import Portfoilo1 from '../../assets/portfolio-1.png'
import Portfoilo2 from '../../assets/portfolio-2.png'
import Portfoilo3 from '../../assets/portfolio-3.png'
import Portfoilo4 from '../../assets/portfolio-4.png'
import Portfoilo5 from '../../assets/portfolio-5.png'
import Portfoilo6 from '../../assets/portfolio-6.png'

const Folio = () => {
  return (
    <section id="works">
        <h2 className="workstitle">My Portfolio</h2>
        <span className="workDesc">I take pride in ahljsh  vshhljslhl chsljhl 9 al for m a fsmall villade lalu badapandra 9 ma fotm jawahar navofay bisayalah jsjsjcjb </span>
        <div className="worksImgs">
            <img src={Portfoilo1} alt="" className="workImg" />
            <img src={Portfoilo2} alt="" className="workImg" />
            <img src={Portfoilo3} alt="" className="workImg" />
            <img src={Portfoilo4} alt="" className="workImg" />
            <img src={Portfoilo5} alt="" className="workImg" />
            <img src={Portfoilo6} alt="" className="workImg" />

        </div>
        <button className="workBtn">See More</button>
    </section>
    
  )
}

export default Folio
