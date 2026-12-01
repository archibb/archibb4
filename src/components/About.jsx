import { motion } from "motion/react"
import about from '../assets/about-profile.jpg'
import td from '../assets/personal/taxi-driver.jpg'
import dc from '../assets/personal/detective-conan.jpg'
import cm from '../assets/personal/couple-of-mirrors.jpg'
import fe from '../assets/personal/formidable-eyes.jpg'
import creatives from '../assets/personal/creatives.jpg'
import writing from '../assets/personal/writing.jpg'
import gaming from '../assets/personal/gaming.jpg'

const ease = [0.22, 1, 0.36, 1]

const personal = [
    { label: "K-Drama", img: [td]},
    { label: "Anime", img: [dc] },
    { label: "C-Drama", img: [cm]},
    { label: "Novel", img: [fe]},
    { label: "Creatives", img: [creatives]},
    { label: "Self-indulgent writing", img: [writing]},
    { label: "Gaming", img: [gaming]}
]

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
                        <h3 className="personal-head">
                            FAVORITE / INTEREST / HOBBIES
                        </h3>
                        <ul className="personal-grid">
                        {personal.map(({label, img}) => (
                            <li key={label} className="personal-card"> 
                                <img src={img} alt={label} />
                                <span className="personal-label">{label}</span>
                            </li>
                            ))}
                        </ul>
                    </div>

                               
                </div>
            </div>
        </section>
    )
}

export default About