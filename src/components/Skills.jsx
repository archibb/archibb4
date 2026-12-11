import ScrollAnimation from "../components/ScrollAnimation"

const skillSet = [
    "HTML", "CSS", "React", "Git & Github", "UX/UI Design"
]

function Skills() {
    return (
        <section id="skills" className="skills section">
            <div className="skills-cont">
                    <ScrollAnimation direction="up"> 
                    <div className="skills-head">
                        <h2>
                            MY <span className="head-yellow">SKILLS</span>
                        </h2>
                    </div>
                    </ScrollAnimation>

                        <ul className="skills-grid">
                            {skillSet.map((skill, i) =>(
                                <ScrollAnimation as="li" key={skill} delay={i * 0.10}> 
                                <div className="skills-card" key={skill}>
                            {skill}
                        </div>
                        </ScrollAnimation>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Skills