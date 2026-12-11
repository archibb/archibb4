import { Swiper, SwiperSlide } from "swiper/react"
import { motion, useInView } from "motion/react"
import "swiper/css"
import ScrollAnimation from "../components/ScrollAnimation"
import about from '../assets/about-profile.jpg'
import td from '../assets/personal/taxi-driver.jpg'
import dc from '../assets/personal/detective-conan.jpg'
import cm from '../assets/personal/couple-of-mirrors.jpg'
import fe from '../assets/personal/formidable-eyes.jpg'
import creatives from '../assets/personal/creatives.jpg'
import writing from '../assets/personal/writing.jpg'
import gaming from '../assets/personal/gaming.jpg'
import music from '../assets/personal/music.jpg'
import asmr from '../assets/personal/optometry.jpg'


const personal = [
    { label: "Taxi Driver", desc:'Favorite Mystery-Action Drama', img: td},
    { label: "Case Closed", desc:'Favorite Anime', img: dc },
    { label: "Couple of Mirrors", desc:'Favorite Mystery-Action Chinese drama', img: cm},
    { label: "Khom Khlang", desc:'Favorite Thai novel', img: fe},
    { label: "Music", desc:'Chase Atlantic, Cup of Joe, Any Names Okay, The Ivy', img: music},
    { label: "ASMR", desc:'medical asmr, optometry amsr', img: asmr},
    { label: "Creatives", desc:'drawing & DIY crafts', img: creatives},
    { label: "Writing", desc:'self-indulgent fanfic/au writing', img: writing},
    { label: "Gaming", desc:'Minecraft!', img: gaming},
]

function About() {
    
    return (
        <section id="about" className="about section">
            <div className="about-cont">

                <div className="about-img-cont"> 
                    <div className="about-img">

                        <ScrollAnimation direction="up" delay={0.3}> 
                        <div
                            className="about-photo">

                                <img src={about} alt="photo of hero" />
                        </div>
                        </ScrollAnimation>
                    </div>
                </div>

                <div className="about-all">
                    <ScrollAnimation direction="up" delay={0.30}>
                    <div className="about-head">

                        <h2>
                            ABOUT <span className="head-yellow"> ME </span>
                        </h2>

                    </div>
                    </ScrollAnimation>


                    <ScrollAnimation delay={0.30}> 
                    <div className="about-desc-cont">
                        <div className="about-desc">
                            <p className="head-desc"> I'm <span className="desc-yellow"> Iza Bless Baridji</span>, a sophomore from 
                            Bachelor of Science in Information Technology
                                    (BSIT) at Cavite State University - Silang Campus. <br />
                            
                            </p>

                            <p className="desc">
                                I mostly create things out of boredom, but I always give my full effort when I'm doing them. <br />
                                
                                Currently, I'm developing my skills in web development and designing with 
                                <span className="udl"> HTML</span>, <span className="udl">CSS</span>, and <span className="udl">React JS. </span><br />
                            </p>
                        </div>            
                    </div>
                    </ScrollAnimation>


                    <ScrollAnimation delay={0.3}>
                    <div className="personal-cont">
                        <div className="personal-header">

                            <h3 className="personal-head">
                            MY COMFORT SPACE
                            </h3>

                            <span className="more">
                                Swipe for more →
                            </span>
                        </div>

                        <Swiper
                            
                            spaceBetween={12}
                            slidesPerView={2}
                            breakpoints={{
                                480: {
                                    slidesPerView: 3
                                },
                                760: {
                                    slidesPerView: 4
                                },
                                1024: {
                                    slidesPerView: 5
                                }
                            }}

                            allowTouchMove={true}
                            grabCursor={true}

                            className="personal-swiper"
                        >

                        {personal.map(({label, desc, img}) => (
                            <SwiperSlide key={label} className="personal-card">

                                <div className="personal-blur">
                                    <img src={img} alt={label} />
                                
                                    <div className="details">
                                        <span className="personal-label">{label}</span>
                                        <span className="personal-desc">{desc}</span>
                                    </div>
                                </div>
                            </SwiperSlide>
                            ))}
                        </Swiper>

                        <span className="more-mobile">
                            Swipe for more →
                        </span>
                    </div>
                    </ScrollAnimation> 
                </div>       
            </div>
        </section>
    )
}

export default About