import { motion } from "motion/react"
import about from '../assets/about-profile.jpg'

const ease = [0.22, 1, 0.36, 1]

function About() {
    return (
        <section id="about" className="about section">
            <div className="about-cont">

                <div className="about-img-cont"> 
                    <div className="about-img"> 
                        <img src={about} alt="photo of iza bless" />
                    </div>
                </div>

                <div className="about-all">
                    <div className="about-head">

                        <h2>
                            ABOUT <span className="head-yellow"> ME </span>
                        </h2>

                    </div>

                    <div className="about-desc-cont">
                        <div className="about-desc">
                            <p className="head-desc"> I'm <span className="desc-yellow"> Iza Bless Baridji</span>, a sophomore from 
                            Bachelor of Science in Information Technology
                                    (BSIT) at Cavite State University - Silang Campus. <br />
                            
                            </p>

                            <p className="desc">
                                I mostly create things out of boredom, but I always give my full effort when I'm doing them. <br />
                                Currently, I'm building my skills in web development and designing with HTML, CSS, and React JS. <br />
                            </p>
                        </div>            
                    </div>

                    <div className="personal-cont">
                        <ul className="interests-list">
                                <h4 style={{ color: 'rgba(242, 194, 62)'}}> INTERESTS & HOBBIES </h4>
                            <li> self-indulgent writing </li>
                            <li> reading au/books/e-books </li>
                            <li> watching thai series </li>
                            <li> detective/mystery stuffs </li>
                            <li> creatives </li>
                            <li> journaling </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About