import React from 'react'
import './skill.css'
import UIDesign from '../../assets/ui-design.png'
import webDesign from '../../assets/website-design.png'
import AppDesign from '../../assets/app-design.png'

const Skill = () => {
  return (
    <section className="skills">
        <span className="skillTitle">
            What I do?
        </span>
        <span className="skillDesc">
            I am a passionate Web Developer and Video Editior. I design and build responsive, user-friendly websites and also craft enganging video content that tells compelling stories. Whether it's front-end development or post-production editing, I bring creativity and precision to every project I work on.

        </span>
        <div className="skillBars">
            <div className="skillBar">
                <img src={UIDesign} alt="" className="skillBarImg" />
                <div className="skillBarText">
                    <h2>UI/UX</h2>
                    <p>I design intuitive and visually appealing user interfaces that enhance user experience.</p>
                </div>
            </div>
            <div className="skillBar">
                <img src={webDesign} alt="" className="skillBarImg" />
                <div className="skillBarText">
                    <h2>Web Dev</h2>
                    <p>I build reposnice and dynamic websites using MERN technology.</p>
                </div>
            </div>
            <div className="skillBar">
                <img src={AppDesign} alt="" className="skillBarImg" />
                <div className="skillBarText">
                    <h2>Video Editing</h2>
                    <p>From cuts and transition to color grading and sound design, I bring ideas to life through imapceful visuals.</p>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Skill
