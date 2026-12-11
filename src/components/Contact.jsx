import { FaGithub, FaFacebook, FaInstagram } from "react-icons/fa"
import ScrollAnimation from "../components/ScrollAnimation"

const contactList = [
    { name: 'Github', link: 'https://github.com/archibb' , Icon: FaGithub },
    { name: 'Facebook', link: 'https://www.facebook.com/iza.bless.baridji', Icon: FaFacebook },
    { name: 'Instagram', link: 'https://www.instagram.com/zblss_/' , Icon: FaInstagram}
]

function Contact() {
    
    return (
        <section id="contact" className="contact section">
            <div className="contact-cont">
                <ScrollAnimation direction="up"> 
                <div className="contact-head">
                    <h2>
                        LET'S <span className="head-yellow">CONNECT</span>
                    </h2>
                </div>
                </ScrollAnimation>

                <div className="contact-col">
                    <ul className="contact-grid">
                    {contactList.map(({name, link, Icon}, i) =>(
                        <ScrollAnimation as="li" key={name} direction="left" delay={i * 0.1}>
                            <a className="contact-link" href={link}
                                target="_blank">
                                    
                                <Icon className="contact-icon" />
                                <span className="contact-name">{name}</span>
                            </a>
                        </ScrollAnimation>
                    ))}
                    </ul>
                    
                    <ScrollAnimation direction="up" delay={0.2}> 
                    <div className="contact-email">
                        <h3 className="email-head">
                            Have a project in mind?
                        </h3>

                        <p className="email-desc">
                            Looking for opportunities to discuss ideas or just want to say hi, just
                            hit me up at my email.
                        </p>

                        <a className="email-link" href="mailto:izablessbaridji01@gmail.com"> 
                            Send me a message 
                        </a>
                    </div>
                    </ScrollAnimation>
                </div>
                
                
            </div>
        </section>
    )
}

export default Contact